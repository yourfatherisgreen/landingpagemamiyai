"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { FilterChips } from "@/components/ui/FilterChips";
import { Reveal } from "@/components/ui/Reveal";
import {
  type AchievementCategory,
  achievementsData,
} from "@/data/achievements";

export function AchievementsDirectorySection() {
  const [activeCategory, setActiveCategory] =
    useState<AchievementCategory>("Semua");
  const { directory, categories } = achievementsData;

  const counts = useMemo(() => {
    const map: Partial<Record<AchievementCategory, number>> = {
      Semua: directory.items.length,
    };
    for (const item of directory.items) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, [directory.items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "Semua") return directory.items;
    return directory.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, directory.items]);

  return (
    <section className="border-t border-[var(--rule)] bg-paper-alt py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h2 className="ts-title text-[clamp(1.75rem,3.2vw,2.75rem)] text-ink">
                {directory.headline}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.68] text-ink-muted sm:text-base">
                {directory.subheadline}
              </p>
            </div>

            <FilterChips
              options={categories}
              activeOption={activeCategory}
              onChange={setActiveCategory}
              ariaLabel="Filter kategori prestasi siswa"
              counts={counts}
            />
          </div>
        </Reveal>

        {filteredItems.length === 0 ? (
          <div
            key={`empty-${activeCategory}`}
            className="wp-fade-in mt-10 rounded-xl border border-[var(--rule)] bg-white p-8 text-center"
          >
            <p className="text-sm font-semibold text-ink">
              Belum ada catatan prestasi pada kategori {activeCategory}.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("Semua")}
              className="ts-button ts-button-forest mt-4"
            >
              <span>Tampilkan Semua Kategori</span>
            </button>
          </div>
        ) : (
          <div
            key={activeCategory}
            className="wp-fade-in mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="wp-card flex flex-col overflow-hidden rounded-xl border border-[var(--rule)] bg-white"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-paper-alt">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="wp-card-img object-cover object-top"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold text-forest">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug tracking-[-0.01em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-[1.68] text-ink-muted">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--rule)] pt-3.5 text-xs text-ink-muted">
                    <span>{item.level}</span>
                    <span className="font-semibold text-ink">{item.year}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
