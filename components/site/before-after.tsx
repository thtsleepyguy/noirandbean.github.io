"use client";

import { useCallback, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const clamp = (value: number) => Math.max(2, Math.min(98, value));

export function BeforeAfter() {
  const [position, setPosition] = useState(52);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clamp(percent));
  }, []);

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    draggingRef.current = true;
    updateFromClientX(event.clientX);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    updateFromClientX(event.clientX);
  }

  function endDrag(event: ReactPointerEvent<HTMLDivElement>) {
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <figure>
      <div
        ref={frameRef}
        className="relative aspect-[16/10] touch-pan-y select-none overflow-hidden rounded-sm border border-gold-ink/25 bg-navy-deep"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={() => {
          draggingRef.current = false;
        }}
      >
        <Image
          src="/images/smile.webp"
          alt="Illustrative after view: a close portrait of a smiling man, licensed stock photography."
          fill
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src="/images/smile.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="demo-before object-cover"
          />
        </div>

        <span className="absolute left-4 top-4 z-20 rounded-sm bg-navy-deep/90 px-2.5 py-1 text-xs leading-none text-gold">
          Demo
        </span>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{ transform: `translateX(${position}%)` }}
        >
          <div className="h-full w-px bg-gold" />
          <div className="absolute left-0 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-ink/40 bg-gold text-navy-deep shadow-[var(--shadow-soft)]">
            <ChevronLeft className="size-4" aria-hidden="true" />
            <ChevronRight className="size-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <span className="w-16 text-sm text-ink-soft">Before</span>
        <input
          type="range"
          min={2}
          max={98}
          value={Math.round(position)}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Comparison position"
          aria-valuetext={`${Math.round(position)} percent before`}
          className="compare-range flex-1"
        />
        <span className="w-16 text-right text-sm text-ink-soft">After</span>
      </div>

      <figcaption className="mt-4 max-w-[70ch] text-xs leading-[1.6] text-ink-soft">
        Drag the image or use the slider. Demo only: the same licensed
        photograph with a tonal treatment, not a patient result.
      </figcaption>
    </figure>
  );
}
