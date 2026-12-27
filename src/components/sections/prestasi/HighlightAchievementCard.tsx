import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { achievementsData } from "@/data/achievements";

export function HighlightAchievementCard() {
  const { highlight } = achievementsData;

  return (
    <section
      id={highlight.id}
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <article className="overflow-hidden rounded-xl border border-amber-border bg-amber-soft p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg border border-amber-border/80 bg-white">
                  <Image
                    src={highlight.imageSrc}
                    alt={highlight.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <span className="inline-flex rounded-full bg-amber-accent px-3.5 py-1 text-xs font-bold uppercase tracking-[0.05em] text-slate-ink">
                  {highlight.badge}
                </span>
                <h2 className="mt-4 font-serif text-[clamp(1.5rem,3vw,2.125rem)] font-bold leading-snug tracking-[-0.02em] text-slate-ink">
                  {highlight.title}
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-slate-body">
                  {highlight.body}
                </p>
                <p className="mt-4 rounded-lg border border-amber-border/80 bg-white/80 px-4 py-2.5 text-xs font-medium text-slate-body">
                  {highlight.note}
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
