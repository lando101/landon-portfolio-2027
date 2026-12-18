"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Recheck access when the browser restores a previously visited page. */
export function ProjectAccessRefresh() {
  const router = useRouter();

  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) router.refresh();
    };

    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [router]);

  return null;
}
