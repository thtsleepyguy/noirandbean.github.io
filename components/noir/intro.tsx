"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const WORD = "NOIR & BEAN";

export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const skipButton = useRef<HTMLButtonElement>(null);
  const finished = useRef(false);
  const finishRef = useRef<(() => void) | null>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const off =
        document.documentElement.dataset.intro === "off" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (off) {
        el.style.display = "none";
        document.documentElement.classList.remove("intro-lock");
        return;
      }

      try {
        window.sessionStorage.setItem("noir-intro", "1");
      } catch {
        // Private browsing may refuse storage. The intro still finishes.
      }

      document.documentElement.classList.add("intro-lock");

      const drawables = el.querySelectorAll<SVGGeometryElement>("[data-draw]");
      drawables.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const letters = el.querySelectorAll<HTMLElement>("[data-intro-letter]");
      gsap.set(letters, { yPercent: 118, opacity: 0 });
      gsap.set("[data-intro-tagline]", { opacity: 0, y: 12 });
      gsap.set("[data-intro-ring]", {
        scale: 0.62,
        opacity: 0,
        transformOrigin: "50% 50%",
      });

      const reveal = () => {
        window.dispatchEvent(new CustomEvent("noir:reveal"));
      };

      const complete = () => {
        if (finished.current) return;
        finished.current = true;
        document.documentElement.classList.remove("intro-lock");
        gsap.set(el, { display: "none" });
        window.dispatchEvent(new CustomEvent("noir:reveal"));
      };

      const skip = () => {
        if (finished.current) return;
        finished.current = true;
        timeline.progress(1).kill();
        document.documentElement.classList.remove("intro-lock");
        el.style.display = "none";
        reveal();
        document.getElementById("main")?.focus({ preventScroll: true });
      };

      finishRef.current = skip;

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: complete,
      });

      timeline
        .to(
          drawables,
          {
            strokeDashoffset: 0,
            duration: 1.05,
            stagger: 0.1,
            ease: "power2.inOut",
          },
          0,
        )
        .to(
          "[data-intro-ring]",
          {
            scale: 1.16,
            opacity: 0.38,
            duration: 1.5,
            ease: "power2.out",
          },
          0.12,
        )
        .to(
          letters,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.034,
          },
          0.5,
        )
        .to(
          "[data-intro-tagline]",
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
          },
          "-=0.28",
        )
        .to({}, { duration: 0.42 })
        .add(reveal, ">-0.1")
        .to(
          "[data-intro-content]",
          {
            opacity: 0,
            y: -14,
            duration: 0.32,
            ease: "power2.in",
          },
          "<",
        )
        .to(
          "[data-curtain]",
          {
            scaleY: 0,
            duration: 0.78,
            stagger: 0.055,
            ease: "power3.inOut",
            transformOrigin: "top center",
          },
          "<0.08",
        )
        .to(
          "[data-intro-skip]",
          { opacity: 0, duration: 0.2, ease: "power2.in" },
          "<",
        );

      return () => {
        timeline.kill();
        document.documentElement.classList.remove("intro-lock");
      };
    },
    { scope: root },
  );

  return (
    <div
      id="noir-intro"
      ref={root}
      className="fixed inset-0 z-[110]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 flex overflow-hidden"
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            data-curtain=""
            className="h-full flex-1 origin-top bg-espresso"
          />
        ))}
      </div>

      <div
        data-intro-content=""
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <p className="sr-only">
          NOIR &amp; BEAN. Slow Mornings. Exceptional Coffee.
        </p>

        <svg
          aria-hidden="true"
          viewBox="0 0 128 128"
          className="h-28 w-28 text-caramel md:h-32 md:w-32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        >
          <circle
            data-intro-ring=""
            cx="64"
            cy="64"
            r="55"
            className="opacity-0"
          />
          <ellipse
            data-draw=""
            cx="64"
            cy="64"
            rx="25"
            ry="34"
            transform="rotate(-28 64 64)"
          />
          <path
            data-draw=""
            d="M49 42c15 9 15 24 0 33 15 9 15 24 0 33"
          />
        </svg>

        <div
          aria-hidden="true"
          className="mt-7 overflow-hidden pb-[0.14em]"
        >
          <p className="flex justify-center whitespace-nowrap font-heading text-[clamp(2rem,7.4vw,4.6rem)] leading-none tracking-[-0.045em] text-cream">
            {WORD.split("").map((character, index) => (
              <span
                key={`${character}-${index}`}
                data-intro-letter=""
                className={
                  character === "&"
                    ? "inline-block text-caramel"
                    : "inline-block"
                }
              >
                {character === " " ? "\u00A0" : character}
              </span>
            ))}
          </p>
        </div>

        <p
          data-intro-tagline=""
          aria-hidden="true"
          className="mt-3 text-[0.8125rem] tracking-[0.01em] text-cream/65"
        >
          Slow Mornings. Exceptional Coffee.
        </p>
      </div>

      <button
        ref={skipButton}
        data-intro-skip=""
        type="button"
        onClick={() => finishRef.current?.()}
        className="absolute bottom-5 right-5 z-20 inline-flex min-h-11 items-center border-b border-cream/35 px-1 text-[0.8125rem] text-cream/75 transition-colors duration-200 hover:border-cream hover:text-cream md:bottom-8 md:right-8"
      >
        Skip intro
      </button>
    </div>
  );
}
