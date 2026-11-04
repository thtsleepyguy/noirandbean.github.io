"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { menuCategories } from "@/lib/noir";
import { Reveal } from "@/components/noir/reveal";
import { Rule } from "@/components/noir/rule";

export function Menu() {
  const [activeId, setActiveId] = useState(menuCategories[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduce = useReducedMotion();
  const active =
    menuCategories.find((category) => category.id === activeId) ??
    menuCategories[0];
  const activeIndex = menuCategories.findIndex(
    (category) => category.id === active.id,
  );

  const select = (id: string) => {
    setActiveId(id);
  };

  const onKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let next = index;

    if (event.key === "ArrowRight") next = (index + 1) % menuCategories.length;
    if (event.key === "ArrowLeft")
      next = (index - 1 + menuCategories.length) % menuCategories.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = menuCategories.length - 1;

    if (next !== index) {
      event.preventDefault();
      setActiveId(menuCategories[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  const panelTransition = reduce
    ? { duration: 0 }
    : { duration: 0.32, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <section
      id="menu"
      aria-labelledby="menu-title"
      className="section-y overflow-clip bg-paper text-espresso"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <h2
                id="menu-title"
                className="display text-[clamp(2.75rem,5.6vw,5.75rem)]"
              >
                The menu,
                <br />
                kept short.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[34ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
              A small list, changed when the coffee changes. Everything is made
              to order, including the pastries we bake each morning.
            </p>
          </Reveal>
        </div>

        <Rule className="mt-12 lg:mt-16" />

        <div className="mt-2 overflow-x-auto no-scrollbar">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex min-w-max gap-7"
          >
            {menuCategories.map((category, index) => {
              const selected = category.id === active.id;
              return (
                <button
                  key={category.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={`tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${category.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(category.id)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`relative inline-flex min-h-14 items-center whitespace-nowrap border-b text-[0.9375rem] transition-colors duration-200 ${
                    selected
                      ? "border-transparent text-espresso"
                      : "border-transparent text-ink-soft hover:text-espresso"
                  }`}
                >
                  {category.label}
                  {selected && (
                    <motion.span
                      layoutId="menu-tab-underline"
                      className="absolute inset-x-0 bottom-[-1px] h-0.5 bg-caramel-deep"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
                      }
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-0 grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-14">
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={active.id}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={panelTransition}
                className="relative aspect-[4/5] w-full overflow-hidden bg-roasted"
              >
                <Image
                  src={active.image.src}
                  alt={active.image.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover"
                />
              </motion.figure>
            </AnimatePresence>
            <Reveal delay={0.08}>
              <p className="mt-4 flex flex-wrap items-baseline justify-between gap-2 text-[0.75rem] leading-[1.5] text-ink-soft">
                <span>{active.note}</span>
                <span>Sample photo</span>
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                id={`panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${active.id}`}
                tabIndex={0}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={panelTransition}
                className="outline-none"
              >
                <ul>
                  {active.items.map((item) => (
                    <li
                      key={item.name}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 border-b border-line py-5 first:pt-0"
                    >
                      <div>
                        <h3 className="font-sans text-[1.0625rem] leading-[1.35] font-medium">
                          {item.name}
                        </h3>
                        <p className="mt-1.5 max-w-[40ch] text-[0.875rem] leading-[1.55] text-ink-soft">
                          {item.description}
                        </p>
                      </div>
                      <p className="text-[0.9375rem] tabular-nums text-espresso">
                        <span className="sr-only">Sample price </span>
                        <span aria-hidden="true">$</span>
                        {item.price}
                      </p>
                    </li>
                  ))}
                </ul>

                <p className="demo-note mt-5 max-w-[48ch]">
                  Sample menu. Prices are illustrative, not an offer. No
                  ordering or payment is available on this demo.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {active.label}, category {activeIndex + 1} of{" "}
          {menuCategories.length}.
        </p>
      </div>
    </section>
  );
}
