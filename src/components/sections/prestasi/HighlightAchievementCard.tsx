import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { achievementsData } from "@/data/achievements";

export function HighlightAchievementCard() {
  const { highlight } = achievementsData;

  return (
    <section
      id={highlight.id}
      className="scroll-mt-24 bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <article className="overflow-hidden rounded-xl border border-gold-rule bg-gold-wash p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-lg border border-gold-rule bg-white lg:mx-0">
                  <Image
                    src={highlight.imageSrc}
                    alt={highlight.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 36vw"
                    className="object-contain object-center"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-forest">
                  {highlight.badge}
                </p>
                <h2 className="ts-title mt-3 text-[clamp(1.65rem,3vw,2.5rem)] text-ink">
                  {highlight.title}
                </h2>
                <p className="mt-4 text-base leading-[1.72] text-ink-muted">
                  {highlight.body}
                </p>
                <p className="mt-5 rounded-lg border border-gold-rule bg-white/80 px-4 py-2.5 text-xs font-medium text-ink-muted">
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
