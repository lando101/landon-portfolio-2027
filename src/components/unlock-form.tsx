"use client";

import { ArrowRightIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import CodeSlots, { type CodeSlotsStatus } from "./react-bits/CodeSlots";
import styles from "@/app/unlock/unlock.module.css";

export function UnlockForm({ next }: { next: string }) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<CodeSlotsStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const redirectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (redirectTimer.current !== null) clearTimeout(redirectTimer.current);
  }, []);

  function handleCodeChange(value: string) {
    setCode(value);
    if (status === "error") setStatus("idle");
    if (value) setError(null);
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{6}$/.test(code) || pending || status === "success") return;
    setPending(true);
    setError(null);
    const body = new FormData(event.currentTarget);
    body.set("password", code);
    try {
      const response = await fetch("/api/unlock", {
        method: "POST",
        body,
        headers: { accept: "application/json" },
      });
      const data = await response.json();
      if (data.ok) {
        setStatus("success");
        const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 650;
        redirectTimer.current = setTimeout(() => window.location.replace(data.next), delay);
        return;
      }
      setError(data.error ?? "Something went wrong. Try again.");
      setStatus("error");
      setPending(false);
    } catch {
      setError("Could not reach the server. Try again.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <input type="hidden" name="next" value={next} />
      <div className={styles.slots}>
        <span className={styles.fieldLabel}>Passcode</span>
        <CodeSlots
          ariaLabel="Six-digit passcode"
          length={6}
          value={code}
          onChange={handleCodeChange}
          status={status}
          disabled={pending && status !== "success"}
          mask
          accentColor="#1e7a55"
          inkColor="#27272a"
          slotColor="#ffffff"
          digitColor="#27272a"
          dangerColor="#b91c1c"
          slotSize={46}
          gap={6}
          radius={10}
          className="font-jetbrains"
        />
      </div>
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={code.length !== 6 || pending || status === "success"}
        className={styles.unlockButton}
      >
        {status === "success" ? "Access granted" : pending ? "Unlocking…" : "Unlock case study"}
        <ArrowRightIcon size={20} weight="bold" aria-hidden />
      </button>
    </form>
  );
}
