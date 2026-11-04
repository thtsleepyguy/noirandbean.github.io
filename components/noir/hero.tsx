"use client";

import { assetPath } from "@/lib/asset-path";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/noir/magnetic";
import { site } from "@/lib/noir";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const image = el.querySelector<HTMLElement>("[data-hero-image]");
        const lines = gsap.utils.toArray<HTMLElement>(
          "[data-hero-line]",
          el,
        );
        const copy = el.querySelector<HTMLElement>("[data-hero-copy]");
        const cta = el.querySelector<HTMLElement>("[data-hero-cta]");
        const meta = el.querySelector<HTMLElement>("[data-hero-meta]");
        const wordmark = el.querySelector<HTMLElement>("[data-hero-wordmark]");

        if (!image || !copy || !cta || !meta || !wordmark) return;

        gsap.set(lines, { yPercent: 118 });
        gsap.set([copy, cta, meta], { opacity: 0, y: 18 });
        gsap.set(wordmark, { opacity: 0, y: 26 });
        gsap.set(image, { scale: 1.14 });

        const timeline = gsap.timeline({
          paused: true,
          defaults: { ease: "power3.out" },
        });

        timeline
          .to(
            image,
            { scale: 1.06, duration: 1.9, ease: "power2.out" },
            0,
          )
          .to(
            lines,
            { yPercent: 0, duration: 1.05, stagger: 0.11 },
            0.05,
          )
          .to(copy, { opacity: 1, y: 0, duration: 0.8 }, 0.5)
          .to(cta, { opacity: 1, y: 0, duration: 0.75 }, 0.62)
          .to(meta, { opacity: 1, y: 0, duration: 0.75 }, 0.72)
          .to(wordmark, { opacity: 1, y: 0, duration: 1.05 }, 0.7);

        let played = false;
        const play = () => {
          if (played) return;
          played = true;
          timeline.play(0);
        };

        const revealsWithoutIntro =
          document.documentElement.dataset.intro === "off";
        const fallback = window.setTimeout(play, 4600);

        if (revealsWithoutIntro) {
          play();
        } else {
          window.addEventListener("noir:reveal", play, { once: true });
        }

        return () => {
          window.clearTimeout(fallback);
          window.removeEventListener("noir:reveal", play);
          timeline.kill();
        };
      });

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const image = el.querySelector<HTMLElement>("[data-hero-image]");
          if (!image) return;

          const xTo = gsap.quickTo(image, "x", {
            duration: 1.1,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(image, "y", {
            duration: 1.1,
            ease: "power3.out",
          });

          const move = (event: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            xTo((event.clientX / rect.width - 0.5) * 18);
            yTo((event.clientY / rect.height - 0.5) * 12);
          };

          const leave = () => {
            xTo(0);
            yTo(0);
          };

          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);

          return () => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
            gsap.set(image, { x: 0, y: 0 });
          };
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      data-surface="dark"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-clip bg-espresso text-cream"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div data-hero-image="" className="absolute inset-0">
          <Image
            src={assetPath("/images/noir/hero.jpg")}
            alt="A light-filled café interior with long wooden tables and people at work"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[50%_44%]"
          />
        </div>
        <div className="hero-scrim absolute inset-0" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="shell relative z-10 flex flex-1 flex-col pb-[var(--gutter)] pt-28 md:pt-36">
        <div className="max-w-[48rem]">
          <h1
            id="hero-title"
            className="display text-[clamp(2.375rem,6.2vw,6.25rem)]"
          >
            <span className="mask-line">
              <span data-hero-line="" className="block">
                Coffee, Worth
              </span>
            </span>
            <span className="mask-line">
              <span
                data-hero-line=""
                className="block md:pl-[8vw]"
              >
                Slowing Down For.
              </span>
            </span>
          </h1>

          <p
            data-hero-copy=""
            className="mt-6 max-w-[34ch] text-[1.0625rem] leading-[1.65] text-cream/85 md:text-[1.125rem]"
          >
            Thoughtfully sourced. Carefully roasted. Beautifully brewed.
          </p>

          <div
            data-hero-cta=""
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <Magnetic className="inline-flex">
              <a href="#menu" className="btn-solid">
                Explore Our Menu
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Magnetic>
            <a href="#story" className="link-arrow text-cream">
              Our Story
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-auto pt-16">
          <div className="mb-4 flex items-end justify-between gap-6">
            <p
              data-hero-meta=""
              className="max-w-[26ch] text-[0.8125rem] leading-[1.55] text-cream/65"
            >
              {site.tagline}
              <span className="mt-1 block text-cream/65">
                Specialty coffee and a room to stay in.
              </span>
            </p>
            <a
              href="#manifesto"
              className="group flex min-h-11 shrink-0 items-center gap-3 text-[0.8125rem] text-cream/65 transition-colors duration-200 hover:text-cream"
              aria-label="Scroll to the first section"
            >
              <span>Scroll</span>
              <span className="flex size-9 items-center justify-center border border-cream/25 transition-colors duration-200 group-hover:border-cream/60">
                <ArrowDown
                  className="scroll-cue-dot size-4 text-caramel"
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>

          <p
            data-hero-wordmark=""
            aria-hidden="true"
            className="monument text-cream"
          >
            NOIR <span className="text-caramel">&amp;</span> BEAN
          </p>
        </div>
      </div>
    </section>
  );
}
