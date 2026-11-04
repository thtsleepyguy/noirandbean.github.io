import { ArrowUp, ArrowUpRight } from "lucide-react";
import { navItems, photographyCredit, site } from "@/lib/noir";
import { Rule } from "@/components/noir/rule";

export function SiteFooter() {
  return (
    <footer
      data-surface="dark"
      className="flex flex-col bg-roasted text-cream"
    >
      <div className="shell flex flex-col pt-14 lg:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="max-w-[24ch] font-heading text-[clamp(1.75rem,2.4vw,2.35rem)] leading-[1.05] tracking-[-0.03em]">
              A seat, a cup,
              <br />
              and no hurry.
            </p>
            <a
              href="#contact"
              className="link-arrow mt-6 text-cream"
            >
              Say hello
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-6">
            <h2 className="font-sans text-[0.8125rem] font-medium text-cream/65">
              Explore
            </h2>
            <ul className="mt-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-9 items-center text-[0.9375rem] text-cream/75 transition-colors duration-200 hover:text-caramel"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2 lg:col-start-9">
            <h2 className="font-sans text-[0.8125rem] font-medium text-cream/65">
              Find us
            </h2>
            <ul className="mt-4 flex flex-col gap-2 text-[0.8125rem] leading-[1.55] text-cream/70">
              <li>{site.location}</li>
              <li>Opening hours to be confirmed</li>
              <li>{site.email}</li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-2 lg:col-start-11">
            <h2 className="font-sans text-[0.8125rem] font-medium text-cream/65">
              Elsewhere
            </h2>
            <ul className="mt-4 flex flex-col gap-1 text-[0.8125rem] leading-[1.55] text-cream/70">
              <li>Instagram (placeholder)</li>
              <li>Journal (placeholder)</li>
            </ul>
          </div>
        </div>

        <Rule className="mt-14 bg-cream/15" />

        <div className="flex items-end justify-between gap-6 pb-6 pt-10">
          <p className="max-w-[32ch] text-[0.8125rem] leading-[1.55] text-cream/70">
            {site.tagline}
          </p>
          <a
            href="#top"
            aria-label="Back to the top"
            className="inline-flex min-h-11 items-center gap-2 text-[0.8125rem] text-cream/75 transition-colors duration-200 hover:text-caramel"
          >
            Back to top
            <span className="flex size-10 items-center justify-center border border-cream/20">
              <ArrowUp className="size-4" aria-hidden="true" />
            </span>
          </a>
        </div>

        <p aria-hidden="true" className="monument pb-4 text-cream">
          NOIR <span className="text-caramel">&amp;</span> BEAN
        </p>

        <div className="flex flex-col gap-2 border-t border-cream/15 py-5 text-[0.75rem] leading-[1.55] text-cream/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 NOIR &amp; BEAN. Fictional demo brand. Address, hours,
            and contact details are placeholders.
          </p>
          <p>
            <a
              href={photographyCredit.href}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-cream/25 underline-offset-4 transition-colors duration-200 hover:text-cream"
            >
              {photographyCredit.label}
            </a>
            . Licensed stock, not the café&apos;s own.
          </p>
        </div>
      </div>
    </footer>
  );
}
