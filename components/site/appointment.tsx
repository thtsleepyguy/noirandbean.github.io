import { AppointmentForm } from "@/components/site/appointment-form";
import { processSteps } from "@/lib/site";

export function Appointment() {
  return (
    <section
      id="appointment"
      aria-labelledby="appointment-title"
      data-surface="dark"
      className="bg-navy py-20 text-ivory md:py-28 lg:py-32"
    >
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2
            id="appointment-title"
            className="display text-[clamp(2.75rem,4.8vw,4.5rem)] text-ivory"
          >
            Request
            <br />a visit.
          </h2>
          <p className="mt-6 max-w-[44ch] text-[1.0625rem] leading-[1.7] text-ivory/70">
            Tell the studio what you need. A consultation is the first step for
            every service, and it is where the plan begins.
          </p>

          <ol className="mt-10 border-t border-line-dark/50">
            {processSteps.map((step) => (
              <li
                key={step.number}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-b border-line-dark/50 py-5"
              >
                <span className="font-heading text-lg leading-none text-gold">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-xl leading-[1.2] text-ivory">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.65] text-ivory/65">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7">
          <AppointmentForm />
        </div>
      </div>
    </section>
  );
}
