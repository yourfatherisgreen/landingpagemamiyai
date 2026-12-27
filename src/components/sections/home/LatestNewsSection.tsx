import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { homeData } from "@/data/home";
import { siteConfig } from "@/data/site";

export function LatestNewsSection() {
  const { news } = homeData;

  return (
    <section
      id="kabar"
      className="scroll-mt-24 border-t border-slate-border bg-surface-muted py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-serif text-[clamp(1.5rem,3vw,2.125rem)] font-bold tracking-[-0.02em] text-slate-ink">
                {news.headline}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-body sm:text-base">
                {news.subheadline}
              </p>
            </div>

            <a
              href={siteConfig.contact.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg border border-slate-border bg-white px-4 py-2 text-sm font-semibold text-slate-ink transition-colors duration-150 hover:border-emerald-primary hover:text-emerald-primary"
            >
              {news.instagramCtaLabel}
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {news.items.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 90} className="h-full">
              <article className="wp-card group flex h-full flex-col overflow-hidden rounded-xl border border-slate-border bg-white hover:border-emerald-primary/50">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="wp-card-img object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold text-emerald-primary">
                    {item.category}{" "}
                    <span className="font-normal text-slate-body">
                      &middot; {item.date}
                    </span>
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-slate-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-body">
                    {item.summary}
                  </p>
                  <div className="mt-4 pt-2">
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-emerald-primary underline-offset-4 hover:text-emerald-deep hover:underline"
                    >
                      <span>{item.linkLabel}</span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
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
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
