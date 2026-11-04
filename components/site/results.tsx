import { BeforeAfter } from "@/components/site/before-after";

export function Results() {
  return (
    <section
      id="results"
      aria-labelledby="results-title"
      className="bg-sand py-20 md:py-28 lg:py-32"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              id="results-title"
              className="display text-[clamp(2.75rem,4.8vw,4.5rem)] text-navy"
            >
              Detail,
              <br />
              up close.
            </h2>
            <p className="mt-6 max-w-[44ch] text-[1.0625rem] leading-[1.7] text-ink-soft">
              A comparison view is how a case would be walked through: the same
              angle, the same light, the difference in the details. This one is a
              demo of the interface, not a record of treatment.
            </p>
            <div className="mt-8 border-t border-gold-ink/30 pt-5">
              <p className="text-sm font-medium text-navy">Demo content</p>
              <p className="mt-2 max-w-[44ch] text-sm leading-[1.65] text-ink-soft">
                Both sides use the same licensed studio photograph with a tonal
                treatment. No patient images or clinical outcomes are shown.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <BeforeAfter />
          </div>
        </div>
      </div>
    </section>
  );
}
