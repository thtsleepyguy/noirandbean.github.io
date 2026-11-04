import Image from "next/image";
import { clinicians } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Clinicians() {
  return (
    <section
      id="clinicians"
      aria-labelledby="clinicians-title"
      className="bg-paper py-20 md:py-28 lg:py-32"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="clinicians-title"
              className="display text-[clamp(2.75rem,4.8vw,4.5rem)] text-navy"
            >
              The people
              <br />
              you meet
            </h2>
          </div>
          <div className="lg:col-span-5">
            <div className="border border-gold-ink/30 bg-sand/55 p-4">
              <p className="text-sm font-medium text-navy">Sample profiles</p>
              <p className="mt-1.5 max-w-[48ch] text-sm leading-[1.6] text-ink-soft">
                Names, portraits, and focus areas are placeholder content for
                layout review. They do not describe real SmileCraft clinicians.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {clinicians.map((clinician) => (
            <article key={clinician.name} className={cn(clinician.offset)}>
              <div
                className={cn(
                  "relative overflow-hidden rounded-sm bg-sand",
                  clinician.aspect,
                )}
              >
                <Image
                  src={clinician.image}
                  alt={clinician.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <h3 className="text-[1.5rem] leading-[1.15] text-navy">
                  {clinician.name}
                </h3>
                <span className="mt-1 shrink-0 rounded-sm border border-line px-1.5 py-0.5 text-[0.6875rem] leading-none text-ink-soft">
                  Sample
                </span>
              </div>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">
                {clinician.focus}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
