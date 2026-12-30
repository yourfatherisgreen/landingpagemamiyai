import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

export function ReusableSpmbBanner() {
  const { reusableBanner, waves } = siteConfig.spmb;

  return (
    <section className="border-t border-[var(--rule)] bg-paper py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-gold-rule bg-gold-wash p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-forest">
                {waves[0].label} ({waves[0].period})
              </p>
              <h2 className="ts-title mt-2 text-[clamp(1.5rem,2.6vw,2.25rem)] text-ink">
                {reusableBanner.headline}
              </h2>
              <p className="mt-3 max-w-[56ch] text-sm leading-[1.68] text-ink-muted sm:text-base">
                {reusableBanner.body} {waves[0].promo}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href={reusableBanner.ctaHref}
                className="ts-button ts-button-forest"
              >
                <span>{reusableBanner.ctaLabel}</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
