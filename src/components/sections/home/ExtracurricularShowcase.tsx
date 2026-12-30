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

  const activeItem =
    items.find((item) => item.slug === activeSlug) ?? items[0];

  return (
    <section className="border-t border-[var(--rule)] bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2 className="ts-title text-[clamp(1.85rem,3.4vw,3rem)] text-ink">
                {showcase.headline}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="max-w-[52ch] text-base leading-[1.68] text-ink-muted">
                {showcase.body}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Interactive Switcher + Orientation-Aware Editorial Stage */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left selector list (4 cols) */}
          <div className="flex flex-col gap-2 lg:col-span-4" role="tablist" aria-label="Pilih ekstrakurikuler SMAS Mamiyai">
            {items.map((item) => {
              const isSelected = item.slug === activeItem.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSlug(item.slug)}
                  className={`flex min-h-[56px] w-full items-center justify-between rounded-lg border px-5 py-3.5 text-left transition-colors duration-150 ${
                    isSelected
                      ? "border-forest bg-forest text-ivory"
                      : "border-[var(--rule)] bg-white text-ink hover:border-forest/50"
                  }`}
                >
                  <div>
                    <span className="block text-base font-semibold">
                      {item.name}
                    </span>
                    <span
                      className={`mt-0.5 block text-xs ${
                        isSelected ? "text-mint" : "text-ink-muted"
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? "text-gold" : "text-ink-muted"
                    }`}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7.5 5l5 5-5 5"
                    />
                  </svg>
                </button>
              );
            })}

            <div className="pt-4">
              <Link
                href={showcase.ctaHref}
                className="ts-button ts-button-forest w-full sm:w-auto"
              >
                <span>{showcase.ctaLabel}</span>
              </Link>
            </div>
          </div>

          {/* Right Orientation-Aware Visual Stage (8 cols) */}
          <div
            key={activeItem.slug}
            role="tabpanel"
            className="wp-fade-in rounded-xl border border-[var(--rule)] bg-white p-5 sm:p-7 lg:col-span-8"
          >
            {activeItem.orientation === "portrait" &&
            activeItem.secondaryImageSrc ? (
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-paper-alt">
                  <Image
                    src={activeItem.imageSrc}
                    alt={activeItem.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 46vw, 28vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-paper-alt">
                  <Image
                    src={activeItem.secondaryImageSrc}
                    alt={`Dokumentasi latihan ${activeItem.name} SMAS Mamiyai`}
                    fill
                    sizes="(max-width: 1024px) 46vw, 28vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            ) : (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-paper-alt">
                <Image
                  src={activeItem.imageSrc}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center"
                />
              </div>
            )}

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[var(--rule)] pt-5 sm:flex-row sm:items-end">
              <div className="max-w-lg">
                <h3 className="text-xl font-semibold tracking-[-0.015em] text-ink">
                  {activeItem.name}
                </h3>
                <p className="mt-2 text-sm leading-[1.68] text-ink-muted">
                  {activeItem.description}
                </p>
              </div>

              <Link
                href={`/ekstrakurikuler#${activeItem.slug}`}
                className="group inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
              >
                <span>Detail {activeItem.name}</span>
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
          </div>
        </div>
      </div>
    </section>
  );
}
