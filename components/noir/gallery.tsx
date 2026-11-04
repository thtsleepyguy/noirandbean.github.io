"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { galleryFrames } from "@/lib/noir";
import { Reveal } from "@/components/noir/reveal";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const widthClasses = [
  "w-[58vw] sm:w-[38vw] lg:w-[20vw]",
  "w-[58vw] sm:w-[38vw] lg:w-[20vw]",
  "w-[58vw] sm:w-[38vw] lg:w-[17vw]",
  "w-[58vw] sm:w-[38vw] lg:w-[20vw]",
  "w-[78vw] sm:w-[52vw] lg:w-[28vw]",
  "w-[58vw] sm:w-[38vw] lg:w-[20vw]",
  "w-[58vw] sm:w-[38vw] lg:w-[17vw]",
];

const aspectClasses = [
  "aspect-[4/5]",
  "aspect-[4/5]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-[3/2]",
  "aspect-[4/5]",
  "aspect-square",
];

const offsetClasses = [
  "lg:mt-0",
  "lg:mt-12",
  "lg:mt-4",
  "lg:mt-16",
  "lg:mt-0",
  "lg:mt-20",
  "lg:mt-6",
];

export function Gallery() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const frames = gsap.utils.toArray<HTMLElement>(
            "[data-frame]",
            el,
          );
          const images = gsap.utils.toArray<HTMLElement>(
            "[data-frame-image]",
            el,
          );

          gsap.set(frames, { y: 38, opacity: 0 });

          const entrance = ScrollTrigger.create({
            trigger: el,
            start: "top 78%",
            once: true,
            onEnter: () => {
              gsap.to(frames, {
                y: 0,
                opacity: 1,
                duration: 0.95,
                stagger: 0.075,
                ease: "power3.out",
              });
            },
          });

          const drift = gsap.fromTo(
            images,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            },
          );

          return () => {
            entrance.kill();
            drift.scrollTrigger?.kill();
            drift.kill();
            gsap.set(frames, { clearProps: "transform,opacity" });
            gsap.set(images, { clearProps: "transform" });
          };
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="gallery"
      ref={root}
      aria-labelledby="gallery-title"
      className="section-y overflow-clip bg-cream text-espresso"
    >
      <div className="shell flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <h2
            id="gallery-title"
            className="display max-w-[16ch] text-[clamp(2.5rem,5vw,5rem)]"
          >
            The room, between services.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-[27ch] text-[0.8125rem] leading-[1.6] text-ink-soft">
            Seven frames from the room, the counter, and the morning bake.
            Swipe or scroll sideways to move through them.
          </p>
        </Reveal>
      </div>

      <div
        className="gallery-track mt-12 overflow-x-auto pb-2 lg:mt-20"
        tabIndex={0}
        role="region"
        aria-label="Photographs of the café. Scroll sideways to see more."
      >
        <div className="flex min-w-max items-center gap-[5vw] px-[var(--gutter)] lg:gap-[3vw]">
          {galleryFrames.map((frame, index) => (
            <figure
              key={frame.src + index}
              data-frame=""
              tabIndex={0}
              className={cn(
                "gallery-frame group relative shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel-deep",
                widthClasses[index],
                offsetClasses[index],
              )}
            >
              <div
                className={cn(
                  "gallery-media relative overflow-hidden bg-roasted transition-transform duration-300 ease-out",
                  "group-hover:scale-[1.025] group-focus-within:scale-[1.025]",
                  aspectClasses[index],
                )}
              >
                <div
                  data-frame-image=""
                  className="absolute inset-x-0 -top-[5%] h-[110%]"
                >
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    fill
                    sizes="(min-width: 1024px) 28vw, 78vw"
                    className="object-cover"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-espresso/0 transition-colors duration-300 group-hover:bg-espresso/15 group-focus-within:bg-espresso/15"
                />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-1 bg-espresso/90 px-3 py-2.5 text-[0.6875rem] leading-[1.4] text-cream opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {frame.caption}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>

      <div className="shell mt-5 flex flex-wrap items-baseline justify-between gap-2 text-[0.75rem] leading-[1.5] text-ink-soft">
        <p>Photography via Unsplash. Licensed stock, not the café&apos;s own.</p>
        <p>Hover, focus, or touch a frame for the caption.</p>
      </div>
    </section>
  );
}
