import { ArrowRight, MapPin } from "lucide-react";
import { Reveal } from "@/components/noir/reveal";
import { site, visitDetails } from "@/lib/noir";

export function Visit() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-title"
      className="section-y overflow-clip bg-sage text-espresso"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal>
              <h2
                id="visit-title"
                className="display text-[clamp(2.75rem,5.4vw,5.5rem)]"
              >
                Come by for
                <br />
                the slow hours.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-[42ch] text-[1rem] leading-[1.7] text-espresso">
                The address, hours, and telephone are still to be confirmed.
                Everything in this panel is a visible placeholder until the real
                details arrive, so the directions link stays off.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <dl className="mt-10 border-t border-espresso/20">
                {visitDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex flex-col gap-1 border-b border-espresso/20 py-3.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-6"
                  >
                    <dt className="text-[0.8125rem] text-espresso">
                      {detail.label}
                    </dt>
                    <dd className="text-[0.9375rem] leading-[1.5] text-espresso sm:text-right">
                      {detail.value}
                      {detail.pending && (
                        <span className="ml-2 whitespace-nowrap border border-espresso/45 px-1.5 py-0.5 align-middle text-[0.6875rem] leading-none text-espresso">
                          Placeholder
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <span className="inline-flex min-h-11 items-center gap-2 text-[0.8125rem] text-espresso">
                  <MapPin className="size-4" aria-hidden="true" />
                  Directions link appears once the address is confirmed
                </span>
                <a href="#contact" className="link-arrow text-espresso">
                  Ask a question
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal
            delay={0.1}
            className="lg:col-span-5 lg:col-start-8 lg:pt-10"
          >
            <div className="relative border border-espresso/20 bg-cream p-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-espresso/10">
                <svg
                  viewBox="0 0 520 390"
                  className="h-full w-full text-line"
                  aria-hidden="true"
                >
                  <rect width="520" height="390" fill="var(--cream)" />
                  <g stroke="currentColor" strokeWidth="1" fill="none">
                    <path d="M0 92h520M0 196h520M0 304h520" />
                    <path d="M74 0v390M196 0v390M334 0v390M446 0v390" />
                    <path
                      d="M0 258c112-34 198-26 280 14s168 44 240 12"
                      strokeWidth="7"
                      opacity="0.55"
                    />
                    <path
                      d="M140 0c34 92 26 174-14 246s-48 104-34 144"
                      strokeWidth="7"
                      opacity="0.55"
                    />
                    <path d="M196 0L334 390M446 0L334 390" opacity="0.4" />
                  </g>
                  <g>
                    <circle
                      cx="286"
                      cy="198"
                      r="34"
                      fill="var(--caramel)"
                      opacity="0.24"
                    />
                    <circle
                      cx="286"
                      cy="198"
                      r="9"
                      fill="var(--caramel-deep)"
                    />
                  </g>
                </svg>
                <p className="absolute bottom-3 left-3 bg-cream/90 px-2 py-1 text-[0.625rem] leading-none text-ink-soft">
                  Map placeholder
                </p>
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <p className="text-[0.8125rem] text-ink-soft">Find us</p>
                  <p className="mt-1 text-[0.9375rem] text-espresso">
                    {site.location}
                  </p>
                </div>
                <span className="inline-flex size-11 shrink-0 items-center justify-center border border-espresso/25 text-caramel-deep">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-[40ch] text-[0.75rem] leading-[1.55] text-espresso">
              Illustrative map panel, not a real location. Replace it with a
              verified address and map embed before launch.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
