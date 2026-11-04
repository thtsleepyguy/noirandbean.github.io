import { assetPath } from "@/lib/asset-path";
import Image from "next/image";
import { Reveal } from "@/components/noir/reveal";
import { ImageReveal } from "@/components/noir/image-reveal";
import { ParallaxImage } from "@/components/noir/parallax-image";
import { Rule } from "@/components/noir/rule";

const record = [
  { label: "Story", value: "Demo copy" },
  { label: "Room", value: "Placeholder" },
  { label: "Location", value: "To be confirmed" },
  { label: "Photography", value: "Licensed stock" },
];

export function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="section-y overflow-clip bg-cream text-espresso"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <h2
                id="story-title"
                className="display text-[clamp(2.75rem,5.8vw,6rem)]"
              >
                More Than Coffee.
                <br />
                <span className="text-caramel-deep">A Ritual.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-3 lg:col-start-10">
            <p className="max-w-[28ch] text-[0.8125rem] leading-[1.6] text-ink-soft">
              Fictional demo story. The café, its history, and the details
              below are illustrative placeholders, not verified facts.
            </p>
          </Reveal>
        </div>

        <Rule className="mt-12 lg:mt-16" />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <ImageReveal className="relative aspect-[4/5] w-full">
              <Image
                src={assetPath("/images/noir/story-pour.jpg")}
                alt="A barista's hand pouring milk into a cup of espresso on a wooden counter"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </ImageReveal>
            <Reveal delay={0.12}>
              <p className="mt-4 max-w-[30ch] text-[0.75rem] leading-[1.55] text-ink-soft">
                The pour, photographed for atmosphere. Licensed stock image.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-20">
            <Reveal>
              <p className="max-w-[34ch] text-[clamp(1.35rem,2vw,1.7rem)] leading-[1.45] tracking-[-0.015em]">
                NOIR &amp; BEAN began with a small roaster, two tables, and a
                stubborn belief that a coffee shop should feel like a room you
                can exhale in.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-[52ch] text-[1rem] leading-[1.75] text-ink-soft">
                We keep the menu short so the coffee can be the long part. The
                same hands open the room each morning, grind the first dose, and
                put the chairs back where they belong. The rest is yours: a
                table, a cup, and an hour that does not need filling.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 max-w-[52ch] text-[1rem] leading-[1.75] text-ink-soft">
                No queues designed to move you along. No music loud enough to
                leave. Just coffee we are proud of, and a room that gets better
                the longer you stay.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-7 text-[0.8125rem]">
                {record.map((item) => (
                  <div key={item.label}>
                    <dt className="text-ink-soft">{item.label}</dt>
                    <dd className="mt-1 text-espresso">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 lg:mt-28">
          <ParallaxImage className="aspect-[16/10] w-full lg:aspect-[21/9]">
            <Image
              src={assetPath("/images/noir/story-room.jpg")}
              alt="A round café table with a French press, cups, and a small plant beside a rain-washed greenhouse window"
              fill
              sizes="(min-width: 1680px) 1600px, 100vw"
              className="object-cover"
            />
          </ParallaxImage>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 text-[0.75rem] leading-[1.5] text-ink-soft">
            <p>The window table, on a day that asked for a second cup.</p>
            <p>Licensed stock photography.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
