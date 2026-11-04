import { assetPath } from "@/lib/asset-path";
import Image from "next/image";
import { Reveal } from "@/components/noir/reveal";
import { ImageReveal } from "@/components/noir/image-reveal";

export function Manifesto() {
  return (
    <section
      id="manifesto"
      aria-labelledby="manifesto-title"
      className="section-y overflow-clip bg-cream text-espresso"
    >
      <div className="shell">
        <h2 id="manifesto-title" className="sr-only">
          An introduction to NOIR &amp; BEAN
        </h2>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-start-7 lg:col-span-6">
            <Reveal>
              <p className="max-w-[30ch] text-[clamp(1.5rem,2.5vw,2.125rem)] leading-[1.28] tracking-[-0.02em] [text-indent:2.6em] lg:max-w-none">
                We wanted a room that asks nothing of you. Somewhere the coffee
                is worth the walk, the music stays low, and the morning can take
                its time. So we built one: a short menu, a long table, and a
                seat that stays yours for as long as you need it.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:mt-24">
            <ImageReveal className="relative aspect-square w-full max-w-[22rem] sm:max-w-[26rem] md:aspect-[16/10] md:max-w-none lg:aspect-square lg:max-w-none">
              <Image
                src={assetPath("/images/noir/intro-table.jpg")}
                alt="A latte with a fine leaf of milk foam, photographed from above on dark wood"
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 92vw, 80vw"
                className="object-cover"
              />
            </ImageReveal>
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-[22ch] text-[0.8125rem] leading-[1.6] text-ink-soft">
                The house latte, photographed on a slow morning. Licensed stock
                image, not a photograph of a real NOIR &amp; BEAN.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
