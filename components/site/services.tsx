import { services } from "@/lib/site";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-ivory py-20 md:py-28 lg:py-32"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2
              id="services-title"
              className="display text-[clamp(2.75rem,4.8vw,4.5rem)] text-navy"
            >
              The work
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-[52ch] text-[1.0625rem] leading-[1.7] text-ink-soft">
              General and cosmetic dentistry, held to the same standard of
              attention. Every plan begins with a consultation and a clear view
              of what is possible.
            </p>
          </div>
        </div>

        <ol className="mt-12 border-t border-line">
          {services.map((service) => (
            <li
              key={service.number}
              className="grid gap-3 border-b border-line py-7 md:grid-cols-[4rem_minmax(0,0.9fr)_minmax(0,1.3fr)] md:gap-8 md:py-9"
            >
              <span className="font-heading text-lg leading-none text-gold-ink">
                {service.number}
              </span>
              <h3 className="text-[1.6rem] leading-[1.15] text-navy">
                {service.title}
              </h3>
              <p className="max-w-[58ch] text-[0.975rem] leading-[1.7] text-ink-soft">
                {service.summary}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[48ch] text-sm leading-relaxed text-ink-soft">
            Not sure where to start? A consultation is the place to ask.
          </p>
          <a href="#appointment" className="link-quiet text-navy">
            Request an appointment
          </a>
        </div>
      </div>
    </section>
  );
}
