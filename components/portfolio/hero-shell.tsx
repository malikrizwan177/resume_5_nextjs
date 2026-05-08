"use client";

import { useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

export function HeroShell({ children }: { children: ReactNode }) {
  const frameRef = useRef<number | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;

    const element = event.currentTarget;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      element.style.setProperty("--hero-x", `${x}%`);
      element.style.setProperty("--hero-y", `${y}%`);
    });
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;

    event.currentTarget.style.setProperty("--hero-x", "72%");
    event.currentTarget.style.setProperty("--hero-y", "42%");
  };

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="hero-backdrop relative overflow-hidden bg-primary-dark px-8 py-20 lg:px-32"
      style={{ "--hero-x": "72%", "--hero-y": "42%" } as CSSProperties}
    >
      {children}
    </section>
  );
}
