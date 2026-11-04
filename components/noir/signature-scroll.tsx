"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    kicker: "Sourcing",
    title: "It starts long before the cup.",
    body: "We buy coffee from growers we can name, and roast it to keep the character of the farm. The lot changes; the standard does not.",
    background: "var(--espresso)",
    ink: "var(--cream)",
    accent: "var(--caramel)",
  },
  {
    kicker: "Roast",
    title: "Small batches. Long conversations.",
    body: "Small batches, rested until the sweetness arrives. A light hand, so the cup tastes like where it grew, not like the roaster.",
    background: "var(--cream)",
    ink: "var(--espresso)",
    accent: "var(--caramel-deep)",
  },
  {
    kicker: "Brew",
    title: "Slow is a method.",
    body: "We weigh, time, and taste every brew. The result is clarity, a little weight, and a morning that takes its time.",
    background: "var(--caramel)",
    ink: "var(--espresso)",
    accent: "var(--roasted)",
  },
];

export function SignatureScroll() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const panels = gsap.utils.toArray<HTMLElement>(
            "[data-panel]",
            el,
          );
          const progress = el.querySelector<HTMLElement>("[data-progress]");
          const cup = el.querySelector<SVGElement>("[data-cup]");
          const drawables = gsap.utils.toArray<SVGGeometryElement>(
            "[data-cup-draw]",
            el,
          );

          if (panels.length < 2 || !progress || !cup) return;

          el.setAttribute("data-immersive", "true");
          el.setAttribute("data-tone", "dark");

          const setTone = (light: boolean) => {
            el.setAttribute("data-tone", light ? "light" : "dark");
            gsap.set(cup, {
              color: light ? "var(--espresso)" : "var(--caramel)",
            });
          };

          setTone(false);

          drawables.forEach((path) => {
            const length = path.getTotalLength();
            gsap.set(path, {
              strokeDasharray: length,
              strokeDashoffset: length,
            });
          });

          gsap.set(panels, {
            yPercent: (index) => (index === 0 ? 0 : 100),
          });
          gsap.set(progress, { scaleX: 0, transformOrigin: "left center" });

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: () => `+=${window.innerHeight * 3}`,
              scrub: 0.8,
              invalidateOnRefresh: true,
              onUpdate: (self) => setTone(self.progress > 0.3),
            },
          });

          timeline
            .to(
              drawables,
              {
                strokeDashoffset: 0,
                duration: 1.1,
                stagger: 0.07,
                ease: "power2.inOut",
              },
              0,
            )
            .to(
              panels[1],
              { yPercent: 0, duration: 0.45, ease: "power2.inOut" },
              0.7,
            )
            .to(
              panels[2],
              { yPercent: 0, duration: 0.45, ease: "power2.inOut" },
              1.7,
            )
            .to(progress, { scaleX: 1, duration: 3, ease: "none" }, 0);

          return () => {
            el.removeAttribute("data-immersive");
            el.removeAttribute("data-tone");
            timeline.scrollTrigger?.kill();
            timeline.kill();
            gsap.set(panels, { clearProps: "transform" });
            gsap.set(progress, { clearProps: "transform" });
            gsap.set(cup, { clearProps: "color" });
            gsap.set(drawables, {
              clearProps: "strokeDasharray,strokeDashoffset",
            });
          };
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="ritual"
      ref={root}
      aria-labelledby="ritual-title"
      className="signature"
    >
      <div className="signature-stage" data-stage="">
        <div className="signature-visual" aria-hidden="true">
          <svg
            data-cup=""
            viewBox="0 0 260 330"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              data-cup-draw=""
              d="M54 116h130v64c0 54-29 88-65 88s-65-34-65-88z"
            />
            <path
              data-cup-draw=""
              d="M184 138h16c24 0 37 17 37 39s-13 39-37 39h-16"
            />
            <ellipse data-cup-draw="" cx="119" cy="116" rx="65" ry="13" />
            <path
              data-cup-draw=""
              d="M84 74c-10-15 8-21 0-36"
              opacity="0.8"
            />
            <path
              data-cup-draw=""
              d="M119 68c-10-15 8-21 0-36"
              opacity="0.8"
            />
            <path
              data-cup-draw=""
              d="M154 74c-10-15 8-21 0-36"
              opacity="0.8"
            />
            <ellipse
              data-cup-draw=""
              cx="119"
              cy="208"
              rx="18"
              ry="27"
              transform="rotate(-28 119 208)"
            />
            <path
              data-cup-draw=""
              d="M106 188c12 9 12 23 0 32"
              opacity="0.8"
            />
            <path
              data-cup-draw=""
              d="M42 296h154"
              opacity="0.55"
            />
          </svg>
        </div>

        <div className="signature-panels">
          {chapters.map((chapter, index) => (
            <article
              key={chapter.kicker}
              data-panel=""
              className="signature-panel"
              style={
                {
                  "--panel-bg": chapter.background,
                  "--panel-ink": chapter.ink,
                  "--panel-accent": chapter.accent,
                } as CSSProperties
              }
            >
              <div className="shell">
                <div className="signature-panel-copy">
                  <p className="signature-kicker">{chapter.kicker}</p>
                  <h2
                    id={index === 0 ? "ritual-title" : undefined}
                    className="signature-title"
                  >
                    {chapter.title}
                  </h2>
                  <p className="signature-body">{chapter.body}</p>
                  {index === 0 && (
                    <p className="mt-8 text-[0.6875rem] leading-[1.5] text-cream/70">
                      Demo editorial copy. Sourcing and roast details are
                      illustrative, not verified business facts.
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div
          data-progress=""
          className="signature-progress"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
