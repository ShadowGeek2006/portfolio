"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Exact viewport edge light-bleed (.landing-circle1 / .landing-circle2)
 * and glowing mix-blend-mode: difference cursor (.cursor-main) reverse-engineered
 * from red1-for-hek.vercel.app.
 */
export function Red1CursorAndGlow() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || reduced) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let visible = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        curX = mouseX;
        curY = mouseY;
        cursor.classList.add("is-visible");
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest("a, button, [role='button'], input, textarea, select"));
      cursor.classList.toggle("is-hover", interactive);
    };

    const onDown = () => cursor.classList.add("is-down");
    const onUp = () => cursor.classList.remove("is-down");
    const onLeave = () => {
      visible = false;
      cursor.classList.remove("is-visible");
    };

    const tick = () => {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      cursor.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced]);

  return (
    <>
      {/* Rotating dual-tone screen light bleed (exact red1-for-hek technique) */}
      <div className="landing-circle1" aria-hidden="true" />
      <div className="landing-circle2" aria-hidden="true" />

      {/* Custom glowing mix-blend-mode: difference cursor */}
      {!reduced ? <div ref={cursorRef} className="cursor-main" aria-hidden="true" /> : null}
    </>
  );
}
