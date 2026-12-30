import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { homeData } from "@/data/home";

export function AboutAndQuoteSection() {
  const { about } = homeData;

  return (
    <section
      id="tentang"
      className="scroll-mt-24 bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Piece-3 asymmetric editorial opening: narrative + quote on left, TRUE portrait entrance on right */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <h2 className="ts-title text-[clamp(1.85rem,3.5vw,3rem)] text-ink">
              {about.headline}
            </h2>

            <p className="mt-6 max-w-[58ch] text-base leading-[1.72] text-ink-muted">
              {about.body}
            </p>

            <blockquote className="mt-8 border-l-2 border-forest pl-6">
              <p className="text-lg font-normal leading-[1.6] tracking-[-0.01em] text-ink sm:text-xl">
                &ldquo;{about.quote}&rdquo;
              </p>
              <footer className="mt-4">
                <p className="text-sm font-semibold text-ink">
                  {about.principalName}
                </p>
                <p className="text-xs text-ink-muted">{about.principalTitle}</p>
              </footer>
            </blockquote>

            <div className="mt-7">
              <Link
                href={about.staffLinkHref}
                className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-forest underline-offset-4 hover:underline"
              >
                <span>{about.staffLinkLabel}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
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
          </Reveal>

          {/* True portrait framing for hero-sekolah.jpeg (570 x 1012) */}
          <Reveal delayMs={110} className="lg:col-span-5">
            <figure className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-[var(--rule)] bg-paper-alt">
                <Image
                  src="/images/hero-sekolah.jpeg"
                  alt="Pintu gerbang dan gedung depan SMAS Mamiyai Al Ittihadiyah di Jl. Bromo No. 25, Medan Area"
                  fill
                  sizes="(max-width: 1024px) 90vw, 34vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-ink-muted">
                Gerbang utama Perguruan Mamiyai, Jl. Bromo No. 25, Kec. Medan Area.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Wide documentary anchor spanning 10 of 12 columns */}
        <Reveal delayMs={120}>
          <figure className="mt-14 lg:mt-16 lg:w-10/12">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg border border-[var(--rule)] bg-paper-alt">
              <Image
                src="/images/kegiatan-bersama-1.jpeg"
                alt="Kebersamaan siswa dan guru SMAS Mamiyai Al Ittihadiyah di lingkungan sekolah"
                fill
                sizes="(max-width: 1024px) 100vw, 80vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 text-xs text-ink-muted">
              Foto bersama siswa siswi dan para guru di halaman SMAS Mamiyai Al Ittihadiyah
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
