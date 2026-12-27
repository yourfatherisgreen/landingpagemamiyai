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
    <section className="border-t border-slate-border bg-surface-muted py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-serif text-[clamp(1.5rem,3vw,2.125rem)] font-bold tracking-[-0.02em] text-slate-ink">
                Daftar Ekstrakurikuler Inti
              </h2>
              <p className="mt-2 text-sm text-slate-body sm:text-base">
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
            className="wp-fade-in mt-10 rounded-xl border border-slate-border bg-white p-8 text-center"
          >
            <p className="text-sm font-semibold text-slate-ink">
              Belum ada kegiatan pada kategori {activeCategory}.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("Semua")}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-primary px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-deep"
            >
              Tampilkan Semua Ekstrakurikuler
            </button>
          </div>
        ) : (
          <div
            key={activeCategory}
            className="wp-fade-in mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {filteredItems.map((item) => (
              <article
                key={item.slug}
                id={item.slug}
                className="wp-card scroll-mt-24 flex flex-col overflow-hidden rounded-xl border border-slate-border bg-white hover:border-emerald-primary/50"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="wp-card-img object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-flex w-fit rounded-full bg-emerald-soft px-3 py-1 text-xs font-semibold text-emerald-primary">
                    {item.category}
                  </span>

                  <h3 className="mt-3 font-serif text-xl font-bold text-slate-ink">
                    {item.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-[1.7] text-slate-body">
                    {item.description}
                  </p>

                  <dl className="mt-5 grid grid-cols-1 gap-2 border-t border-slate-border pt-4 text-xs text-slate-body sm:grid-cols-2">
                    <div>
                      <dt className="font-semibold text-slate-ink">Jadwal</dt>
                      <dd className="mt-0.5">{item.schedule}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-ink">Pembina</dt>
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
