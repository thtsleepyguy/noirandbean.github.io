import type { CSSProperties } from "react";
import Image from "next/image";
import { site, services } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-surface="dark"
      className="relative overflow-hidden bg-navy-deep text-ivory lg:flex lg:min-h-[calc(100svh-5.25rem)] lg:flex-col"
    >
      <div className="shell grid gap-12 pb-12 pt-12 lg:flex-1 lg:grid-cols-12 lg:gap-10 lg:pb-14 lg:pt-16">
        <div className="flex flex-col lg:col-span-7">
          <h1
            id="hero-title"
            className="display rise text-[clamp(3.25rem,7vw,6rem)]"
            style={{ "--delay": 0 } as CSSProperties}
          >
            Dentistry,
            <br />
            unhurried.
          </h1>

          <p
            className="rise mt-7 max-w-[46ch] text-[1.0625rem] leading-[1.7] text-ivory/75 sm:text-lg"
            style={{ "--delay": 1 } as CSSProperties}
          >
            {site.description}
          </p>

          <div
            className="rise mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6"
            style={{ "--delay": 2 } as CSSProperties}
          >
            <a href="#appointment" className="btn-primary w-full sm:w-auto">
              Request an appointment
            </a>
            <p className="text-sm text-ivory/55">
              Appointments are arranged by request.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-4 text-xs text-ivory/55 lg:mt-auto lg:pt-14">
            <span>{site.location}</span>
            <span aria-hidden="true" className="h-3 w-px bg-line-dark/60" />
            <span>Private dental studio</span>
          </div>
        </div>

        <figure className="relative lg:col-span-5">
          <div className="relative isolate">
            <span
              aria-hidden="true"
              className="arch absolute -left-3 top-4 -z-10 hidden h-full w-full border border-gold/25 lg:block"
            />
            <div className="arch portrait-in relative h-[clamp(23rem,52svh,31rem)] overflow-hidden border border-gold/40">
              <Image
                src="/images/hero.webp"
                alt="Black and white portrait of a woman smiling, licensed stock photography used for the SmileCraft layout."
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_28%]"
              />
            </div>
          </div>
          <figcaption className="mt-4 text-xs leading-relaxed text-ivory/55 lg:mt-8">
            Licensed stock portrait by Alexander Krivitskiy, via Pexels. Not a
            SmileCraft patient.
          </figcaption>
        </figure>
      </div>

      <div className="hidden border-t border-line-dark/40 md:block">
        <div className="shell">
          <ul
            aria-label="Areas of care"
            className="flex flex-wrap items-center gap-x-6 gap-y-1 py-4 text-sm text-ivory/60"
          >
            {services.map((service) => (
              <li key={service.title}>
                <a
                  href="#services"
                  className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-gold"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
