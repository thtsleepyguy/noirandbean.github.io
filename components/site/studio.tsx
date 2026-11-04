import Image from "next/image";
import { principles } from "@/lib/site";

export function Studio() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-title"
      data-surface="dark"
      className="border-t border-gold/20 bg-navy py-20 text-ivory md:py-28 lg:py-36"
    >
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-14">
        <figure className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-line-dark/40">
            <Image
              src="/images/clinic.webp"
              alt="An empty dental treatment room with a chair, cabinetry, and soft daylight, licensed stock photography."
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-xs leading-relaxed text-ivory/50">
            Treatment room photographed by Pavel Danilyuk, via Pexels. Licensed
            stock photography.
          </figcaption>
        </figure>

        <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
          <h2
            id="studio-title"
            className="display text-[clamp(2.75rem,4.8vw,4.5rem)] text-ivory"
          >
            Care, without
            <br />
            the rush.
          </h2>
          <p className="mt-6 max-w-[54ch] text-[1.0625rem] leading-[1.75] text-ivory/70">
            SmileCraft is a private dental studio. The dentistry is the reason
            you come; the calm is why it does not feel like an errand. Rooms are
            kept quiet, plans are explained plainly, and nobody is hurried
            toward a decision.
          </p>

          <dl className="mt-10 border-t border-line-dark/50">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="grid gap-2 border-b border-line-dark/50 py-5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="font-heading text-xl text-gold">
                  {principle.title}
                </dt>
                <dd className="text-sm leading-[1.65] text-ivory/65">
                  {principle.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
