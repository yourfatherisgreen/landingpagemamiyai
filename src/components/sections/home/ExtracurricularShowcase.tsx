"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { extracurricularData } from "@/data/extracurriculars";
import { homeData } from "@/data/home";

export function ExtracurricularShowcase() {
  const { showcase } = homeData;
  const items = extracurricularData.items;
  const [activeSlug, setActiveSlug] = useState<string>(items[0].slug);

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Kartu Pengantar Emerald */}
            <div className="flex flex-col justify-between rounded-xl bg-emerald-primary p-7 text-white sm:p-8 lg:col-span-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-amber-light">
                  {showcase.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-2xl font-bold leading-snug tracking-[-0.015em] text-white sm:text-[28px]">
                  {showcase.headline}
                </h2>
                <p className="mt-4 text-sm leading-[1.7] text-emerald-mint">
                  {showcase.body}
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href={showcase.ctaHref}
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-emerald-border/80 bg-emerald-deep/70 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-deep"
                >
                  <span>{showcase.ctaLabel}</span>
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

            {/* Split Photo-Strip Interaktif (Desktop) & Grid Rapi (Mobile/Tablet) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 lg:flex lg:h-[420px] lg:gap-3">
              {items.map((item) => {
                const isActive = item.slug === activeSlug;

                return (
                  <div
                    key={item.slug}
                    className={`group relative overflow-hidden rounded-xl border border-slate-border bg-slate-ink transition-[flex-grow] duration-300 ease-out lg:h-full ${
                      isActive ? "lg:flex-[2.4]" : "lg:flex-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:h-full">
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 50vw, 35vw"
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-slate-ink/90 via-slate-ink/35 to-transparent"
                      />

                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-amber-light">
                          {item.category}
                        </p>
                        <h3 className="mt-1 font-serif text-lg font-bold text-white">
                          {item.name}
                        </h3>

                        <div
                          className={`mt-2 ${
                            isActive ? "block" : "block lg:hidden"
                          }`}
                        >
                          <p className="line-clamp-2 text-xs leading-relaxed text-slate-200">
                            {item.description}
                          </p>
                          <Link
                            href={`/ekstrakurikuler#${item.slug}`}
                            className="mt-3 inline-flex min-h-[36px] items-center text-xs font-semibold text-amber-light underline-offset-4 hover:underline"
                          >
                            Lihat detail {item.name}
                          </Link>
                        </div>

                        {!isActive ? (
                          <button
                            type="button"
                            onClick={() => setActiveSlug(item.slug)}
                            className="mt-2 hidden min-h-[36px] items-center text-xs font-semibold text-emerald-mint underline-offset-4 hover:text-white hover:underline lg:inline-flex"
                          >
                            Perluas panel
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
