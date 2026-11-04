"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type MagneticProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
};

export function Magnetic({
  children,
  strength = 9,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const target = el?.parentElement;
      if (!el || !target) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const xTo = gsap.quickTo(el, "x", {
            duration: 0.45,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(el, "y", {
            duration: 0.45,
            ease: "power3.out",
          });

          const move = (event: PointerEvent) => {
            const rect = target.getBoundingClientRect();
            const dx =
              (event.clientX - (rect.left + rect.width / 2)) / rect.width;
            const dy =
              (event.clientY - (rect.top + rect.height / 2)) / rect.height;
            xTo(dx * strength * 2);
            yTo(dy * strength * 2);
          };

          const leave = () => {
            xTo(0);
            yTo(0);
          };

          target.addEventListener("pointermove", move);
          target.addEventListener("pointerleave", leave);

          return () => {
            target.removeEventListener("pointermove", move);
            target.removeEventListener("pointerleave", leave);
            gsap.set(el, { x: 0, y: 0 });
          };
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}
