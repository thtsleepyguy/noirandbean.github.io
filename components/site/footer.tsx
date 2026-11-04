import { navItems, photoCredits, site } from "@/lib/site";
import { Wordmark } from "@/components/site/wordmark";

export function SiteFooter() {
  return (
    <footer data-surface="dark" className="bg-navy-deep text-ivory">
      <div className="shell pb-8 pt-16 md:pt-20">
        <div className="grid gap-8 border-b border-line-dark/40 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="display text-[clamp(2.5rem,5.4vw,5rem)] text-ivory">
              Begin with a conversation.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <a href="#appointment" className="btn-primary w-full sm:w-auto">
              Request an appointment
            </a>
          </div>
        </div>

        <div className="grid gap-8 py-10 md:grid-cols-2">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-ivory/65">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center transition-colors duration-200 hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#appointment"
                  className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-gold"
                >
                  Appointments
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:text-right">
            <Wordmark className="md:ml-auto md:flex-row-reverse" />
            <p className="mt-4 text-sm text-ivory/55">{site.location}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-6 border-t border-line-dark/40 pt-6">
          <a
            href="#top"
            className="inline-flex min-h-11 items-center text-sm text-ivory/65 transition-colors duration-200 hover:text-gold"
          >
            Back to top
          </a>
          <p className="text-sm text-ivory/55">
            &copy; 2026 SmileCraft Dental Studio
          </p>
        </div>

        <p
          aria-hidden="true"
          className="display mt-12 text-[clamp(3.75rem,13vw,11rem)] leading-[0.82] text-ivory/90"
        >
          SmileCraft
        </p>

        <div className="mt-8 border-t border-line-dark/40 pt-6">
          <p className="max-w-[80ch] text-xs leading-[1.7] text-ivory/60">
            Photography via Pexels. Licensed stock imagery, not SmileCraft
            patients.
          </p>
          <ul className="mt-1 flex flex-wrap gap-x-5 text-xs leading-[1.7] text-ivory/65">
            {photoCredits.map((credit) => (
              <li key={credit.href}>
                <a
                  href={credit.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center underline decoration-line-dark underline-offset-2 transition-colors duration-200 hover:text-gold"
                >
                  {credit.author}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2 max-w-[80ch] text-xs leading-[1.7] text-ivory/60">
            Sample profiles, pending contact details, and the comparison demo
            are labeled where they appear.
          </p>
        </div>
      </div>
    </footer>
  );
}
