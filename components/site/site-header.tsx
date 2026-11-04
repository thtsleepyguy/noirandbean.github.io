"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { navItems, site } from "@/lib/site";
import { Wordmark } from "@/components/site/wordmark";

export function SiteHeader() {
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { scrollYProgress } = useScroll();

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
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (menuOpen) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      data-surface="dark"
      className="sticky top-0 z-50 border-b border-line-dark/40 bg-navy-deep/95 backdrop-blur-md"
    >
      <div className="shell flex h-[5.25rem] items-center justify-between gap-6">
        <a
          href="#top"
          className="min-h-11 shrink-0 rounded-sm"
          aria-label={`${site.name}, back to the top`}
        >
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="nav-link"
              data-active={active === item.id}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#appointment"
            className="btn-primary hidden h-11 min-h-11 px-4 text-sm sm:inline-flex"
          >
            Request a visit
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-sm border border-line-dark/50 text-ivory transition-colors duration-200 hover:border-gold hover:text-gold lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <motion.span
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 bottom-0 block h-px origin-left bg-gold motion-reduce:hidden"
      />

      <dialog
        ref={dialogRef}
        id="site-menu"
        className="menu-dialog"
        data-surface="dark"
        aria-labelledby="site-menu-title"
        onClose={() => setMenuOpen(false)}
        onCancel={() => setMenuOpen(false)}
      >
        <div className="flex min-h-dvh flex-col">
          <div className="shell flex h-[5.25rem] items-center justify-between">
            <a
              href="#top"
              onClick={() => setMenuOpen(false)}
              aria-label={`${site.name}, back to the top`}
            >
              <Wordmark />
            </a>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-sm border border-line-dark/50 text-ivory transition-colors duration-200 hover:border-gold hover:text-gold"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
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
                {navItems.map((item, index) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={
                      index === 0
                        ? "flex min-h-14 items-center border-y border-line-dark/40 py-4 font-heading text-[2rem] leading-none text-ivory transition-colors duration-200 hover:text-gold"
                        : "flex min-h-14 items-center border-b border-line-dark/40 py-4 font-heading text-[2rem] leading-none text-ivory transition-colors duration-200 hover:text-gold"
                    }
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <a
                href="#appointment"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-8 w-full"
              >
                Request an appointment
              </a>
            </div>

            <div className="mt-12 border-t border-line-dark/40 pt-5 text-sm text-ivory/60">
              <p>{site.location}</p>
              <p className="mt-1">Private dental studio</p>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
