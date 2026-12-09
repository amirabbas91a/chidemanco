"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * کارت شیشه‌ای با افکت نور دنبال‌کننده ماوس (Liquid Glass spotlight)
 */
export function GlassCard({
  children,
  className,
  strong = false,
  spotlight = true,
  tilt = false,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
  spotlight?: boolean;
  tilt?: boolean;
  as?: "div" | "article" | "section" | "li";
}) {
  const ref = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);

  function handleMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el || rafRef.current !== null) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (tilt) {
        const rx = ((y / rect.height) - 0.5) * -5;
        const ry = ((x / rect.width) - 0.5) * 5;
        el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    });
  }

  function handleLeave() {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = ref.current;
    if (!el) return;
    el.style.removeProperty("--mx");
    el.style.removeProperty("--my");
    if (tilt) el.style.transform = "";
  }

  return (
    <Tag
      // @ts-expect-error — ref روی تگ داینامیک
      ref={ref}
      onMouseMove={spotlight || tilt ? handleMove : undefined}
      onMouseLeave={spotlight || tilt ? handleLeave : undefined}
      className={cn(
        "group/glass relative isolate overflow-hidden rounded-3xl transition-colors duration-300",
        strong ? "glass-strong" : "glass",
        "glow-border",
        className
      )}
    >
      {spotlight && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/glass:opacity-100"
          style={{
            background:
              "radial-gradient(340px circle at var(--mx, 50%) var(--my, 0%), rgba(224,170,67,0.16), transparent 65%)",
          }}
        />
      )}
      {children}
    </Tag>
  );
}
