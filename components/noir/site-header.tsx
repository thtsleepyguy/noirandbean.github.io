"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, site } from "@/lib/noir";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-44% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();

    document.documentElement.classList.toggle("menu-open", open);

    return () => {
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <header
      data-surface="dark"
      data-scrolled={scrolled}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled
          ? "border-cream/10 bg-espresso/94 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="shell flex h-[4.75rem] items-center justify-between gap-5">
        <a
          href="#top"
          aria-label={`${site.name}, back to the top`}
          className="inline-flex min-h-11 shrink-0 items-center"
        >
          <span className="wordmark-small text-cream">
            NOIR <span className="text-caramel">&amp;</span> BEAN
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              data-active={active === item.id}
              aria-current={active === item.id ? "location" : undefined}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#visit"
            className="btn-ghost hidden h-11 min-h-11 px-4 text-sm sm:inline-flex"
          >
            Visit us
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
            className="inline-flex size-11 items-center justify-center border border-cream/30 text-cream transition-colors duration-200 hover:border-cream lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="site-menu"
        className="nav-dialog"
        data-surface="dark"
        aria-labelledby="site-menu-title"
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <div className="flex min-h-svh flex-col">
          <div className="shell flex h-[4.75rem] items-center justify-between">
            <a
              href="#top"
              onClick={() => setOpen(false)}
              aria-label={`${site.name}, back to the top`}
              className="inline-flex min-h-11 items-center"
            >
              <span className="wordmark-small text-cream">
                NOIR <span className="text-caramel">&amp;</span> BEAN
              </span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex size-11 items-center justify-center border border-cream/30 text-cream transition-colors duration-200 hover:border-cream"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="shell flex flex-1 flex-col justify-between pb-8 pt-10">
            <div>
              <h2 id="site-menu-title" className="sr-only">
                Site navigation
              </h2>
              <nav aria-label="Mobile" className="flex flex-col">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-16 items-center border-b border-cream/15 py-3 font-heading text-[clamp(2rem,9vw,3rem)] leading-none tracking-[-0.03em] text-cream transition-colors duration-200 hover:text-caramel"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="mt-12 border-t border-cream/15 pt-5 text-sm leading-relaxed text-cream/65">
              <p>{site.tagline}</p>
              <p className="mt-2">{site.location}</p>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
