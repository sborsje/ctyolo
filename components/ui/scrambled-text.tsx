"use client";

import { useRef, useState, useEffect } from "react";

const CHARS =
  "!@#$%^&*▓▒░█▌▐0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ[]{}|<>?/";

function randomChar(chars: string) {
  return chars[Math.floor(Math.random() * chars.length)];
}

const SCRAMBLE_DURATION_MS = 180;
const AMBIENT_GLITCH_CHANCE = 0.004;
const CASCADE_CHANCE = 0.4;

export function ScrambledText({
  children,
  className,
  scrambleChars = CHARS,
  radius = 120,
}: {
  children: string;
  className?: string;
  scrambleChars?: string;
  radius?: number;
}) {
  const text = String(children);
  const chars = text.split("");
  const containerRef = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(text);
  const mouseRef = useRef<{ x: number; y: number } | null>(null);
  const enterAtRef = useRef<Map<number, number>>(new Map());

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mouseRef.current = null;
      enterAtRef.current.clear();
    };

    document.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    let rafId: number;

    const tick = () => {
      const rect = container.getBoundingClientRect();
      const mouse = mouseRef.current;
      const now = performance.now();

      const inRadius = new Set<number>();

      if (mouse) {
        for (let i = 0; i < chars.length; i++) {
          if (chars[i] === " ") continue;
          const charWidth = rect.width / chars.length;
          const charX = rect.left + (i + 0.5) * charWidth;
          const charY = rect.top + rect.height / 2;
          const dist = Math.sqrt(
            (mouse.x - charX) ** 2 + (mouse.y - charY) ** 2
          );
          if (dist <= radius) inRadius.add(i);
        }
      }

      for (let i = 0; i < chars.length; i++) {
        if (inRadius.has(i)) continue;
        enterAtRef.current.delete(i);
      }

      const newChars = chars.map((char, i) => {
        if (char === " ") return " ";

        const charWidth = rect.width / chars.length;
        const charX = rect.left + (i + 0.5) * charWidth;
        const charY = rect.top + rect.height / 2;

        const inRadiusI =
          mouse &&
          Math.sqrt(
            (mouse.x - charX) ** 2 + (mouse.y - charY) ** 2
          ) <= radius;

        const neighborScrambling =
          mouse &&
          (inRadius.has(i - 1) || inRadius.has(i + 1)) &&
          Math.random() < CASCADE_CHANCE;

        const ambientGlitch = Math.random() < AMBIENT_GLITCH_CHANCE;

        if (ambientGlitch || neighborScrambling) {
          return randomChar(scrambleChars);
        }

        if (!inRadiusI) return char;

        const enterAt = enterAtRef.current.get(i) ?? now;
        enterAtRef.current.set(i, enterAt);
        const elapsed = now - enterAt;

        if (elapsed >= SCRAMBLE_DURATION_MS) return char;

        return randomChar(scrambleChars);
      });

      setDisplay(newChars.join(""));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [text, radius, scrambleChars]);

  return (
    <span ref={containerRef} className={`inline-block cursor-default ${className ?? ""}`}>
      {display}
    </span>
  );
}
