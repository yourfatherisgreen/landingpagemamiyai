"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { FilterChips } from "@/components/ui/FilterChips";
import { Reveal } from "@/components/ui/Reveal";
import {
  type EkskulCategory,
  extracurricularData,
} from "@/data/extracurriculars";

export function EkskulDirectorySection() {
  const [activeCategory, setActiveCategory] = useState<EkskulCategory>("Semua");

  const counts = useMemo(() => {
    const map: Partial<Record<EkskulCategory, number>> = {
      Semua: extracurricularData.items.length,
    };
    for (const item of extracurricularData.items) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === "Semua") return extracurricularData.items;
    return extracurricularData.items.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section className="border-t border-[var(--rule)] bg-paper-alt py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="ts-title text-[clamp(1.75rem,3.2vw,2.75rem)] text-ink">
                Daftar Ekstrakurikuler Inti
              </h2>
              <p className="mt-2.5 text-sm text-ink-muted sm:text-base">
                Pilih kategori untuk melihat detail latihan, jadwal, dan pembina tiap kegiatan.
              </p>
            </div>

            <FilterChips
              options={extracurricularData.categories}
              activeOption={activeCategory}
              onChange={setActiveCategory}
              ariaLabel="Filter kategori ekstrakurikuler"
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
              Belum ada kegiatan pada kategori {activeCategory}.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("Semua")}
              className="ts-button ts-button-forest mt-4"
            >
              <span>Tampilkan Semua Ekstrakurikuler</span>
            </button>
          </div>
        ) : (
          <div
            key={activeCategory}
            className="wp-fade-in mt-10 grid grid-cols-1 gap-7 md:grid-cols-2"
          >
            {filteredItems.map((item) => (
              <article
                key={item.slug}
                id={item.slug}
                className="wp-card scroll-mt-24 flex flex-col overflow-hidden rounded-xl border border-[var(--rule)] bg-white"
              >
                {item.orientation === "portrait" && item.secondaryImageSrc ? (
                  <div className="grid aspect-[3/2] w-full grid-cols-2 gap-1 overflow-hidden bg-paper-alt">
                    <div className="relative h-full w-full overflow-hidden bg-paper-alt">
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 48vw, 24vw"
                        className="wp-card-img object-cover object-top"
                      />
                    </div>
                    <div className="relative h-full w-full overflow-hidden bg-paper-alt">
                      <Image
                        src={item.secondaryImageSrc}
                        alt={`Dokumentasi ${item.name} SMAS Mamiyai`}
                        fill
                        sizes="(max-width: 768px) 48vw, 24vw"
                        className="wp-card-img object-cover object-top"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-paper-alt">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="wp-card-img object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-xs font-semibold text-forest">
                    {item.category}
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.015em] text-ink">
                    {item.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-[1.7] text-ink-muted">
                    {item.description}
                  </p>

                  <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[var(--rule)] pt-4 text-xs text-ink-muted sm:grid-cols-2">
                    <div>
                      <dt className="font-semibold text-ink">Jadwal</dt>
                      <dd className="mt-0.5">{item.schedule}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-ink">Pembina</dt>
                      <dd className="mt-0.5">{item.coach}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
