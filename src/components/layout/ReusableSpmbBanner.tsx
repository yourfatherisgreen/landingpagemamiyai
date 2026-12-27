import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

export function ReusableSpmbBanner() {
  const { reusableBanner, waves } = siteConfig.spmb;

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-amber-border bg-amber-soft p-6 sm:p-8 lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl">
              <h2 className="font-serif text-xl font-bold leading-snug tracking-[-0.015em] text-slate-ink sm:text-2xl">
                {reusableBanner.headline}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-body sm:text-base">
                {reusableBanner.body}
              </p>
              <p className="mt-2 text-xs font-semibold text-emerald-primary sm:text-sm">
                {waves[0].label} ({waves[0].period}): {waves[0].promo}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href={reusableBanner.ctaHref}
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-emerald-primary px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-deep"
              >
                <span>{reusableBanner.ctaLabel}</span>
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
        </Reveal>
      </div>
    </section>
  );
}
