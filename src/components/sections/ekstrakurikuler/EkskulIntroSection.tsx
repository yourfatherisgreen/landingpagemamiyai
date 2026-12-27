import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { extracurricularData } from "@/data/extracurriculars";

export function EkskulIntroSection() {
  const { intro } = extracurricularData;

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-[clamp(1.5rem,3vw,2.125rem)] font-bold leading-tight tracking-[-0.02em] text-slate-ink">
                {intro.headline}
              </h2>
              <p className="mt-4 max-w-[65ch] text-base leading-[1.75] text-slate-body">
                {intro.body}
              </p>

              <div className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-[0.05em] text-emerald-primary">
                  3 Manfaat Utama
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {intro.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-body"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-primary"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-border bg-surface-muted">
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
