'use client';

// React Bits Heatwave, adapted for OGL.
// https://reactbits.dev/c/backgrounds/heatwave
import { Color, Mesh, Program, Renderer, Triangle, Vec2, Vec3 } from 'ogl';
import { useEffect, useRef } from 'react';

const introSeconds = 2;
const visibilityThreshold = 0.1;

const vertex = `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const fragment = `
precision highp float;
varying vec2 vUv;
uniform float uAspect;
uniform float uTime;
uniform float uIntro;
uniform vec3 uCursor;
uniform vec2 uDrag;
uniform vec3 uColors[3];

void main() {
  vec2 aspect = vec2(uAspect, 1.0);
  vec2 p = (vUv - vec2(0.5, 0.08)) * aspect;
  vec2 delta = (vUv - uCursor.xy) * aspect;
  float distanceSq = dot(delta, delta);
  float warmth = uCursor.z * exp(-distanceSq / 0.035);
  p -= delta * warmth * 0.1 + uDrag * exp(-distanceSq / 0.07);
  p.x *= 0.68;
  float r = length(p);
  float angle = abs(atan(p.x, p.y));
  float rise = pow(max(r, 0.0001), 0.65) * 6.5;
  float phase = fract(rise / 1.22 - uTime * 0.15);
  float sp = phase < 0.6 ? 0.5 * phase / 0.6 : 0.5 + 0.5 * (phase - 0.6) / 0.4;
  float fan = exp(-pow(angle / 0.92, 2.4));
  float wave = pow(max(0.0, sin(3.14159265 * sp)), 1.6 + 2.6 * (1.0 - fan));
  float amp = 0.55 + 0.10 * smoothstep(0.14, 0.28, r)
                   + 0.10 * smoothstep(0.28, 0.43, r)
                   + 0.13 * smoothstep(0.43, 0.63, r)
                   + 0.12 * smoothstep(0.63, 0.85, r);
  float core = smoothstep(0.02, 0.12, r);
  float heat = amp * core * fan * mix(wave, 1.0, 0.3 * smoothstep(0.45, 0.85, r));
  heat += 0.025 * exp(-pow(angle / 1.35, 2.0)) * smoothstep(0.03, 0.3, r);
  heat += warmth * (heat * 0.65 + 0.12);

  float front = -0.6 + uIntro * 10.6;
  heat *= 1.0 - smoothstep(front - 1.1, front, rise);
  float band = (rise - front + 0.45) / 0.4;
  heat += (1.0 - uIntro) * exp(-band * band) * fan * core * mix(0.3, 1.0, wave) * 0.5;

  float x = clamp(heat, 0.0, 1.0) * 3.0;
  vec3 color = mix(uColors[0], uColors[1], smoothstep(1.0, 2.0, x));
  color = mix(color, uColors[2], smoothstep(2.0, 3.0, x));
  gl_FragColor = vec4(color, smoothstep(0.0, 1.0, x));
}`;

type HeatwaveProps = {
  className?: string;
  colors: [string, string, string];
  speed?: number;
  intro?: boolean;
  mouseInteraction?: boolean;
};

export default function Heatwave({ className, colors, speed = 1, intro = true, mouseInteraction = false }: HeatwaveProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas?.parentElement) return;
    const section = canvas.parentElement;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const options = { alpha: true, depth: false, antialias: false, premultipliedAlpha: false };
    if (!canvas.getContext('webgl2', options)) return;

    const renderer = new Renderer({ canvas, ...options });
    const { gl } = renderer;
    const geometry = new Triangle(gl);
    const uniforms = {
      uAspect: { value: 1 },
      uTime: { value: 0 },
      uIntro: { value: intro ? 0 : 1 },
      uCursor: { value: new Vec3(0.5, 0.5, 0) },
      uDrag: { value: new Vec2() },
      uColors: { value: colors.map(color => new Color(color)) },
    };
    const program = new Program(gl, { vertex, fragment, uniforms, depthTest: false });
    const mesh = new Mesh(gl, { geometry, program });
    let frame = 0;
    let last = 0;
    let visible = false;
    let elapsed = 0;
    const pointer = new Vec2(0.5, 0.5);
    const cursor = uniforms.uCursor.value;
    const drag = uniforms.uDrag.value;
    let hovering = false;

    // Listen on the card so the decorative canvas never intercepts links.
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || motion.matches) return;
      const rect = canvas.getBoundingClientRect();
      pointer.set((event.clientX - rect.left) / rect.width, 1 - (event.clientY - rect.top) / rect.height);
      if (!hovering && cursor.z < 0.05) cursor.set(pointer.x, pointer.y, 0);
      hovering = true;
    };

    function leave() {
      hovering = false;
    }

    function draw(now: number) {
      frame = requestAnimationFrame(draw);
      if (!hovering && now - last < 1000 / 30) return;
      // Only time spent in view advances the entrance and the ambient waves.
      const dt = last ? (now - last) / 1000 : 0;
      elapsed += dt;
      last = now;
      if (mouseInteraction) {
        const follow = 1 - Math.exp(-dt / 0.06);
        const dx = (pointer.x - cursor.x) * follow;
        const dy = (pointer.y - cursor.y) * follow;
        cursor.x += dx;
        cursor.y += dy;
        cursor.z += (Number(hovering) - cursor.z) * (1 - Math.exp(-dt / (hovering ? 0.3 : 0.55)));
        drag.multiply(Math.exp(-dt / 0.22));
        drag.x += dx * uniforms.uAspect.value * 0.7;
        drag.y += dy * 0.7;
        const limit = 0.035 * cursor.z;
        if (drag.len() > limit) drag.normalize().multiply(limit);
      }
      uniforms.uTime.value = elapsed * speed;
      if (intro) uniforms.uIntro.value = 1 - (1 - Math.min(elapsed / introSeconds, 1)) ** 2;
      renderer.render({ scene: mesh });
    }

    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(draw);
      else {
        hovering = false;
        cursor.z = 0;
        drag.set(0, 0);
      }
    }

    const resize = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = section;
      renderer.setSize(clientWidth, clientHeight);
      uniforms.uAspect.value = clientWidth / Math.max(clientHeight, 1);
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= visibilityThreshold;
      sync();
    }, { threshold: visibilityThreshold });
    resize.observe(section);
    intersection.observe(section);
    if (mouseInteraction) {
      section.addEventListener('pointermove', move);
      section.addEventListener('pointerleave', leave);
      section.addEventListener('pointercancel', leave);
    }
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      section.removeEventListener('pointermove', move);
      section.removeEventListener('pointerleave', leave);
      section.removeEventListener('pointercancel', leave);
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      geometry.remove();
      program.remove();
    };
  }, [colors, speed, intro, mouseInteraction]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
