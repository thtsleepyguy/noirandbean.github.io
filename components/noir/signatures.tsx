"use client";

import { useRef } from "react";
import type { KeyboardEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { signatureDrinks } from "@/lib/noir";

gsap.registerPlugin(ScrollTrigger);

export function Signatures() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = el.querySelector<HTMLElement>("[data-drinks-track]");
          const progress = el.querySelector<HTMLElement>(
            "[data-drinks-progress]",
          );
          if (!track) return;

          el.setAttribute("data-horizontal", "true");

          const distance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth);

          const tween = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: () => `+=${Math.max(distance(), 1)}`,
              scrub: 0.65,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (!progress) return;
                progress.style.transform = `scaleX(${self.progress})`;
              },
            },
          });

          return () => {
            el.removeAttribute("data-horizontal");
            tween.scrollTrigger?.kill();
            tween.kill();
            gsap.set(track, { clearProps: "transform" });
            if (progress) progress.style.transform = "scaleX(0)";
          };
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  const nudge = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (!window.matchMedia("(max-width: 1023px)").matches) return;
    event.preventDefault();
    event.currentTarget.scrollBy({
      left: event.key === "ArrowRight" ? 320 : -320,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      id="signatures"
      ref={root}
      data-surface="dark"
      aria-labelledby="signatures-title"
      className="signatures relative overflow-clip bg-espresso text-cream"
    >
      <div className="shell flex flex-wrap items-end justify-between gap-5 pb-10 lg:pb-12">
        <div>
          <h2
            id="signatures-title"
            className="display max-w-[18ch] text-[clamp(2.5rem,4.8vw,5rem)]"
          >
            Three ways to stay a while.
          </h2>
        </div>
        <p className="hidden max-w-[24ch] text-[0.8125rem] leading-[1.55] text-cream/70 md:block">
          Scroll to move through the house pours. On a phone, swipe.
        </p>
      </div>

      <div
        data-drinks-track=""
        className="drinks-track"
        tabIndex={0}
        role="group"
        aria-label="Signature drinks. Scroll sideways on a small screen, or continue scrolling the page on a desktop."
        onKeyDown={nudge}
      >
        {signatureDrinks.map((drink) => (
          <article key={drink.id} className="drink-card">
            <div className="drink-media relative aspect-[4/5] w-full overflow-hidden bg-roasted">
              <Image
                src={drink.image.src}
                alt={drink.image.alt}
                fill
                sizes="(min-width: 1024px) 38vw, 82vw"
                className="object-cover"
              />
            </div>
            <div className="drink-copy">
              <p className="text-[0.8125rem] leading-[1.4] text-caramel">
                {drink.label}
              </p>
              <h3 className="mt-3 font-heading text-[clamp(2rem,3.2vw,3.5rem)] leading-[0.98] tracking-[-0.03em]">
                {drink.name}
              </h3>
              <p className="mt-4 max-w-[36ch] text-[0.9375rem] leading-[1.65] text-cream/75">
                {drink.description}
              </p>
              <p className="mt-6 max-w-[30ch] border-t border-cream/20 pt-4 text-[0.75rem] leading-[1.6] text-cream/70">
                {drink.notes}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="shell mt-10 flex items-center justify-between gap-6 lg:mt-12">
        <p className="text-[0.75rem] leading-[1.5] text-cream/65">
          Signature drinks, sample menu.
        </p>
        <div className="flex items-center gap-4">
          <span className="hidden text-[0.6875rem] text-cream/65 lg:block">
            Scroll
          </span>
          <ArrowRight
            className="size-4 text-caramel"
            aria-hidden="true"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[var(--gutter)] bottom-0 z-10 hidden h-px origin-left bg-caramel/40 lg:block"
      >
        <div
          data-drinks-progress=""
          className="h-full origin-left bg-caramel"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </section>
  );
}
