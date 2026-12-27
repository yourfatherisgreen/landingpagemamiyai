import Image from "next/image";
import Link from "next/link";
import { homeData } from "@/data/home";

export function HeroSection() {
  const { hero } = homeData;

  return (
    <section className="relative overflow-hidden bg-emerald-deep text-white">
      <div className="absolute inset-0">
        <Image
          src={hero.imageSrc}
          alt={hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#064e3bfa] via-[#065f46e6] to-[#064e3b59]"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pb-32 lg:pt-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-amber-light">
            {hero.motto.replaceAll(", ", "  •  ")}
          </p>

          <h1 className="mt-4 font-serif text-[clamp(2rem,4.2vw,3rem)] font-bold leading-[1.2] tracking-[-0.02em] text-white">
            {hero.headline}
          </h1>

          <p className="mt-5 max-w-[60ch] text-base leading-[1.7] text-emerald-mint">
            {hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={hero.primaryCta.href}
              className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-amber-accent px-6 py-3 text-sm font-semibold text-slate-ink transition-colors duration-150 hover:bg-amber-hover sm:text-[15px]"
            >
              <span>{hero.primaryCta.label}</span>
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
            <Link
              href={hero.secondaryCta.href}
              className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-emerald-mint/80 bg-emerald-deep/75 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-deep sm:text-[15px]"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>

          <p className="mt-6 inline-flex items-center rounded-full border border-emerald-border/70 bg-emerald-deep/90 px-4 py-1.5 text-xs font-semibold text-emerald-mint">
            {hero.badge}
          </p>
        </div>
      </div>
    </section>
  );
}
