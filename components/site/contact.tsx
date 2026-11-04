import { contactDetails } from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-ivory py-20 md:py-28 lg:py-32"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2
              id="contact-title"
              className="display text-[clamp(2.75rem,4.8vw,4.5rem)] text-navy"
            >
              The studio is
              <br />
              in California.
            </h2>
            <p className="mt-6 max-w-[52ch] text-[1.0625rem] leading-[1.7] text-ink-soft">
              Address, telephone, and email are still being confirmed for this
              build. The details opposite are clearly marked placeholders, not
              live contact routes.
            </p>
            <a href="#appointment" className="btn-primary mt-8">
              Request an appointment
            </a>
          </div>

          <dl className="border-t border-line lg:col-span-5">
            {contactDetails.map((detail) => (
              <div
                key={detail.label}
                className="flex items-baseline justify-between gap-6 border-b border-line py-4"
              >
                <dt className="text-sm text-ink-soft">{detail.label}</dt>
                <dd className="text-right text-sm text-navy">
                  {detail.value}
                  {detail.pending && (
                    <span className="ml-2 rounded-sm border border-line px-1.5 py-0.5 text-[0.6875rem] leading-none text-ink-soft">
                      Placeholder
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-8 max-w-[70ch] border-l-2 border-gold-ink pl-4 text-sm leading-[1.65] text-ink-soft">
          Sample contact content. Only the state is confirmed. Replace the
          pending fields once the studio supplies its real address, telephone,
          email, and opening hours.
        </p>
      </div>
    </section>
  );
}
