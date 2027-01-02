import Image from "next/image";
import Link from "next/link";
import { homeData } from "@/data/home";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  const { hero } = homeData;

  return (
    <section className="relative overflow-hidden bg-forest text-ivory">
      {/* Full-bleed background image keeping natural colors on the right and fading cleanly into #0A3629 on the left */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero_banner.png"
          alt={hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-right opacity-90"
        />
        <div
          aria-hidden="true"
          className=" md:block absolute inset-0 bg-gradient-to-r from-[#0A3629] from-25% via-[#0A3629]/88 via-52% to-[#0A3629]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A3629]/80 to-transparent"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pb-32 lg:pt-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-gold">
            {hero.motto.replaceAll(", ", "  ·  ")}
          </p>

          <h1 className="ts-title mt-4 text-[clamp(2rem,4vw,3.35rem)] text-ivory">
            {hero.headline}
          </h1>

          <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.7] text-mint sm:text-base">
            {hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href={hero.primaryCta.href} className="ts-button">
              <span>{hero.primaryCta.label}</span>
            </Link>

            <Link
              href={hero.secondaryCta.href}
              className="group inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-white/25 bg-forest-deep/45 px-5 py-2.5 text-sm font-medium text-ivory transition-colors duration-150 hover:border-gold hover:text-gold"
            >
              <span>{hero.secondaryCta.label}</span>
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

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/15 pt-4 text-xs text-mint">
            <span>{hero.badge}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="font-medium text-ivory">
              {siteConfig.accreditation}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
