"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { FilterChips } from "@/components/ui/FilterChips";
import { Reveal } from "@/components/ui/Reveal";
import { type ModalVideoItem, VideoModal } from "@/components/ui/VideoModal";
import {
  type AchievementCategory,
  type AchievementItem,
  achievementsData,
} from "@/data/achievements";

const VIDEO_EXT_PATTERN = /\.(mp4|webm|mov|m4v|ogg)(?:$|\?)/i;

interface MediaEntry {
  kind: "image" | "video";
  src: string;
}

function isVideoSrc(src: string): boolean {
  return VIDEO_EXT_PATTERN.test(src);
}

function getAchievementMedia(item: AchievementItem): MediaEntry[] {
  const rawSources: string[] = [];

  if (item.videos && item.videos.length > 0) {
    rawSources.push(...item.videos);
  } else if (item.videoSrc) {
    rawSources.push(item.videoSrc);
  }

  if (item.images && item.images.length > 0) {
    rawSources.push(...item.images);
  } else if (item.imageSrc) {
    rawSources.push(item.imageSrc);
  }

  const seen = new Set<string>();
  const entries: MediaEntry[] = [];
  for (const src of rawSources) {
    if (!src || seen.has(src)) continue;
    seen.add(src);
    entries.push({
      kind: isVideoSrc(src) ? "video" : "image",
      src,
    });
  }

  return entries;
}

function getPosterForAchievement(
  item: AchievementItem,
  media: readonly MediaEntry[]
): string | undefined {
  if (item.imageSrc && !isVideoSrc(item.imageSrc)) {
    return item.imageSrc;
  }
  return media.find((entry) => entry.kind === "image")?.src;
}

function AchievementCardMedia({
  item,
  onOpenVideoModal,
}: {
  item: AchievementItem;
  onOpenVideoModal: (videos: ModalVideoItem[], startIndex: number) => void;
}) {
  const media = getAchievementMedia(item);
  const [mediaIndex, setMediaIndex] = useState(0);
  const hasMultiple = media.length > 1;
  const active = media[mediaIndex] ?? {
    kind: "image" as const,
    src: item.imageSrc,
  };
  const posterSrc =
    getPosterForAchievement(item, media) ?? "/images/hero-sekolah.jpeg";
  const videoEntries = media.filter((entry) => entry.kind === "video");

  const openModalForVideo = (videoSrc: string) => {
    const modalItems: ModalVideoItem[] = videoEntries.map((entry) => ({
      src: entry.src,
      posterSrc,
      title: item.title,
      subtitle: `${item.category} · ${item.level} (${item.year})`,
      caption: item.description,
    }));
    const startIdx = Math.max(
      0,
      videoEntries.findIndex((entry) => entry.src === videoSrc)
    );
    onOpenVideoModal(modalItems, startIdx);
  };

  const goPrev = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setMediaIndex((prev) => (prev - 1 + media.length) % media.length);
  };

  const goNext = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setMediaIndex((prev) => (prev + 1) % media.length);
  };

  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden bg-paper-alt">
      {active.kind === "video" ? (
        <div className="relative h-full w-full bg-forest-deep">
          {/* Zero-byte video facade: render lightweight poster image on card; mount <video controls> only inside VideoModal on click */}
          <Image
            src={posterSrc}
            alt={
              hasMultiple
                ? `Pratinjau video ${item.title} (${mediaIndex + 1}/${media.length})`
                : `Pratinjau video ${item.title}`
            }
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="wp-card-img object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-forest-deep/30"
          />

          <span className="pointer-events-none absolute top-3 left-3 rounded-md bg-forest-deep/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-ivory">
            Video
          </span>

          <button
            type="button"
            aria-label={`Putar video prestasi: ${item.title}`}
            onClick={(e) => {
              e.stopPropagation();
              openModalForVideo(active.src);
            }}
            className="absolute top-1/2 left-1/2 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ivory/90 bg-forest/90 text-ivory shadow-md transition-colors duration-150 hover:border-gold hover:bg-gold hover:text-ink"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="ml-0.5 h-6 w-6"
            >
              <path d="M8 5.14v14l11-7-11-7z" />
            </svg>
          </button>
        </div>
      ) : (
        <Image
          src={active.src}
          alt={
            hasMultiple
              ? `${item.imageAlt} (${mediaIndex + 1}/${media.length})`
              : item.imageAlt
          }
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="wp-card-img object-cover object-top"
        />
      )}

      {hasMultiple ? (
        <>
          <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-ink/75 px-2.5 py-1 text-[11px] font-semibold text-ivory backdrop-blur-xs">
            {mediaIndex + 1} / {media.length}
          </span>

          <button
            type="button"
            aria-label={`Media sebelumnya untuk ${item.title}`}
            onClick={goPrev}
            className="absolute top-1/2 left-2.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-xs transition-colors hover:bg-forest hover:text-ivory"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12.5 15l-5-5 5-5"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label={`Media berikutnya untuk ${item.title}`}
            onClick={goNext}
            className="absolute top-1/2 right-2.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-xs transition-colors hover:bg-forest hover:text-ivory"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7.5 5l5 5-5 5"
              />
            </svg>
          </button>

          {active.kind === "image" ? (
            <div className="absolute right-0 bottom-2.5 left-0 flex items-center justify-center gap-1.5">
              {media.map((entry, idx) => {
                const isCurrent = idx === mediaIndex;
                return (
                  <button
                    key={`${entry.src}-${idx}`}
                    type="button"
                    aria-label={`Lihat ${entry.kind === "video" ? "video" : "foto"} ${idx + 1} dari ${media.length}`}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={(e) => {
                      e.stopPropagation();
                      setMediaIndex(idx);
                    }}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      isCurrent
                        ? "w-5 bg-white shadow-xs"
                        : "w-2 bg-white/60 hover:bg-white/90"
                    }`}
                  />
                );
              })}
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

export function AchievementsDirectorySection() {
  const [activeCategory, setActiveCategory] =
    useState<AchievementCategory>("Semua");
  const [modalVideos, setModalVideos] = useState<ModalVideoItem[]>([]);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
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

  const handleOpenVideoModal = (
    videos: ModalVideoItem[],
    startIndex: number
  ) => {
    setModalVideos(videos);
    setModalIndex(startIndex);
  };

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
                <AchievementCardMedia
                  item={item}
                  onOpenVideoModal={handleOpenVideoModal}
                />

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

      <VideoModal
        videos={modalVideos}
        activeIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onNavigate={setModalIndex}
      />
    </section>
  );
}
