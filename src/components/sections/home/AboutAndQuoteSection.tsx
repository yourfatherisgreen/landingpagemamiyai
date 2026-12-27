import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { homeData } from "@/data/home";

export function AboutAndQuoteSection() {
  const { about } = homeData;

  return (
    <section
      id="tentang"
      className="scroll-mt-24 bg-surface-muted py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Blok Editorial Sambutan Kepala Sekolah */}
        <Reveal>
          <div className="overflow-hidden rounded-xl bg-emerald-deep text-white">
            <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-amber-light">
                  {about.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-tight tracking-[-0.02em] text-white">
                  {about.headline}
                </h2>

                <blockquote className="mt-6 border-l-2 border-amber-border pl-5 text-base leading-[1.75] text-emerald-mint">
                  &ldquo;{about.quote}&rdquo;
                </blockquote>

                <div className="mt-5">
                  <p className="text-sm font-bold text-white">
                    {about.principalName}
                  </p>
                  <p className="text-xs text-emerald-mint">
                    {about.principalTitle}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href={about.staffLinkHref}
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-emerald-border/70 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-primary"
                  >
                    <span>{about.staffLinkLabel}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 10h11m0 0l-4-4m4 4l-4 4"
                      />
                    </svg>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-emerald-primary/60 bg-emerald-primary">
                  <Image
                    src={about.imageSrc}
                    alt={about.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2.5 text-xs text-emerald-mint">
                  Suasana belajar dan pembinaan siswa di Jl. Bromo No. 25, Medan.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 3 Kolom: Keseharian Sekolah, 4 Nilai Dasar, Visi & Misi Resmi */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Reveal delayMs={0} className="h-full">
            <article className="h-full rounded-xl border border-slate-border bg-white p-6 sm:p-7">
              <h3 className="font-serif text-lg font-bold text-slate-ink">
                Lingkungan Belajar Tertib & Kekeluargaan
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-slate-body">
                {about.body}
              </p>
            </article>
          </Reveal>

          <Reveal delayMs={90} className="h-full">
            <article className="h-full rounded-xl border border-slate-border bg-white p-6 sm:p-7">
              <h3 className="font-serif text-lg font-bold text-slate-ink">
                4 Nilai Dasar Sekolah
              </h3>
              <ul className="mt-4 space-y-3">
                {about.coreValues.map((value) => (
                  <li
                    key={value.title}
                    className="text-sm leading-relaxed text-slate-body"
                  >
                    <span className="font-semibold text-slate-ink">
                      {value.title}:
                    </span>{" "}
                    {value.description}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delayMs={180} className="h-full">
            <article className="h-full rounded-xl border border-emerald-border bg-emerald-soft p-6 sm:p-7">
              <h3 className="font-serif text-lg font-bold text-emerald-deep">
                Visi & Misi Resmi Sekolah
              </h3>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-slate-ink">
                &ldquo;{about.vision}&rdquo;
              </p>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-body">
                {about.missions.map((mission) => (
                  <li key={mission}>{mission}</li>
                ))}
              </ol>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
