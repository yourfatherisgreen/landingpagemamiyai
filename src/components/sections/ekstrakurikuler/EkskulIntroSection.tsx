import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { extracurricularData } from "@/data/extracurriculars";

export function EkskulIntroSection() {
  const { intro } = extracurricularData;

  return (
    <section className="bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h2 className="ts-title text-[clamp(1.75rem,3.2vw,2.75rem)] text-ink">
                {intro.headline}
              </h2>
              <p className="mt-5 max-w-[58ch] text-base leading-[1.72] text-ink-muted">
                {intro.body}
              </p>

              <ul className="mt-7 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                {intro.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="py-3.5 text-sm leading-[1.65] text-ink"
                  >
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--rule)] bg-paper-alt">
                <Image
                  src={intro.imageSrc}
                  alt={intro.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
