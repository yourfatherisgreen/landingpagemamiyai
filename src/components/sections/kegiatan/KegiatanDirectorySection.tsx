"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FilterChips } from "@/components/ui/FilterChips";
import {
  ImageLightbox,
  type LightboxImage,
} from "@/components/ui/ImageLightbox";
import { Reveal } from "@/components/ui/Reveal";
import { type ModalVideoItem, VideoModal } from "@/components/ui/VideoModal";
import { type NewsItem, homeData } from "@/data/home";
import { siteConfig } from "@/data/site";

const VIDEO_EXT_PATTERN = /\.(mp4|webm|mov|m4v|ogg)(?:$|\?)/i;

interface MediaEntry {
  kind: "image" | "video";
  src: string;
}

function isVideoSrc(src: string): boolean {
  return VIDEO_EXT_PATTERN.test(src);
}

function getItemMedia(item: NewsItem): MediaEntry[] {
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

function getPosterForItem(
  item: NewsItem,
  media: readonly MediaEntry[]
): string {
  if (item.imageSrc && !isVideoSrc(item.imageSrc)) {
    return item.imageSrc;
  }
  return (
    media.find((entry) => entry.kind === "image")?.src ??
    "/images/hero-sekolah.jpeg"
  );
}

function KegiatanCardMedia({
  item,
  onOpenVideoModal,
  onOpenPhotoLightbox,
}: {
  item: NewsItem;
  onOpenVideoModal: (videos: ModalVideoItem[], startIndex: number) => void;
  onOpenPhotoLightbox: (images: LightboxImage[], startIndex: number) => void;
}) {
  const media = getItemMedia(item);
  const [mediaIndex, setMediaIndex] = useState(0);
  const hasMultiple = media.length > 1;
  const active = media[mediaIndex] ?? {
    kind: "image" as const,
    src: item.imageSrc,
  };
  const posterSrc = getPosterForItem(item, media);

  const videoEntries = media.filter((entry) => entry.kind === "video");
  const photoEntries = media.filter((entry) => entry.kind === "image");

  const openModalForVideo = (videoSrc: string) => {
    const modalItems: ModalVideoItem[] = videoEntries.map((entry) => ({
      src: entry.src,
      posterSrc,
      title: item.title,
      subtitle: `${item.category} · ${item.date}`,
      caption: item.summary,
    }));
    const startIdx = Math.max(
      0,
      videoEntries.findIndex((entry) => entry.src === videoSrc)
    );
    onOpenVideoModal(modalItems, startIdx);
  };

  const openLightboxForPhoto = (photoSrc: string) => {
    const lightboxItems: LightboxImage[] = photoEntries.map((entry, idx) => ({
      id: `${item.id}-photo-${idx}`,
      imageSrc: entry.src,
      imageAlt:
        photoEntries.length > 1
          ? `${item.imageAlt} (${idx + 1}/${photoEntries.length})`
          : item.imageAlt,
      caption: `${item.title} (${item.date}) · ${item.summary}`,
    }));
    const startIdx = Math.max(
      0,
      photoEntries.findIndex((entry) => entry.src === photoSrc)
    );
    onOpenPhotoLightbox(lightboxItems, startIdx);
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
          {/* Zero-byte video facade: lightweight lazy poster on card; <video controls> mounts only inside VideoModal */}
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
            className="wp-card-img object-cover"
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
            aria-label={`Putar video: ${item.title}`}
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
        <button
          type="button"
          onClick={() => openLightboxForPhoto(active.src)}
          aria-label={`Perbesar foto: ${item.title}`}
          className="relative block h-full w-full text-left"
        >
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
            className="wp-card-img object-cover"
          />
        </button>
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
        </>
      ) : null}
    </div>
  );
}

export function KegiatanDirectorySection() {
  const items = homeData.news.items;
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [query, setQuery] = useState("");
  const [modalVideos, setModalVideos] = useState<ModalVideoItem[]>([]);
  const [modalVideoIndex, setModalVideoIndex] = useState<number | null>(null);
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { categories, counts } = useMemo(() => {
    const countMap: Record<string, number> = { Semua: items.length };
    const uniqueCats: string[] = [];
    for (const item of items) {
      if (!(item.category in countMap)) {
        uniqueCats.push(item.category);
      }
      countMap[item.category] = (countMap[item.category] ?? 0) + 1;
    }
    return {
      categories: ["Semua", ...uniqueCats] as readonly string[],
      counts: countMap,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        activeCategory === "Semua" || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!trimmed) return true;
      return (
        item.title.toLowerCase().includes(trimmed) ||
        item.summary.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed) ||
        item.date.toLowerCase().includes(trimmed)
      );
    });
  }, [items, activeCategory, query]);

  const handleOpenVideoModal = (
    videos: ModalVideoItem[],
    startIndex: number
  ) => {
    setModalVideos(videos);
    setModalVideoIndex(startIndex);
  };

  const handleOpenPhotoLightbox = (
    images: LightboxImage[],
    startIndex: number
  ) => {
    setLightboxImages(images);
    setLightboxIndex(startIndex);
  };

  return (
    <section className="bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-[var(--rule)] pb-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h2 className="ts-title text-[clamp(1.75rem,3.2vw,2.75rem)] text-ink">
                  Arsip Dokumentasi Sekolah
                </h2>
                <p className="mt-2.5 text-sm leading-[1.68] text-ink-muted sm:text-base">
                  Telusuri foto dan video kegiatan akademik, pembinaan ibadah,
                  ekstrakurikuler, serta agenda sekolah sepanjang tahun ajaran.
                </p>
              </div>

              <a
                href={siteConfig.contact.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] max-w-full items-center justify-center rounded-full border border-[var(--rule-strong)] bg-white px-5 py-2 text-center text-sm font-medium text-ink transition-colors duration-150 hover:border-forest hover:text-forest sm:shrink-0"
              >
                {homeData.news.instagramCtaLabel}
              </a>
            </div>

            <div className="flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
              <FilterChips
                options={categories}
                activeOption={activeCategory}
                onChange={setActiveCategory}
                ariaLabel="Filter kategori kegiatan sekolah"
                counts={counts}
              />

              <div className="w-full lg:max-w-xs">
                <label htmlFor="cari-kegiatan" className="sr-only">
                  Cari kegiatan sekolah
                </label>
                <div className="relative">
                  <input
                    id="cari-kegiatan"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Cari judul, kategori, atau bulan..."
                    className="min-h-[44px] w-full rounded-full border border-[var(--rule-strong)] bg-white py-2 pr-10 pl-4 text-sm text-ink placeholder:text-ink-muted/80 focus:border-forest"
                  />
                  {query ? (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Hapus kata kunci pencarian"
                      className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-paper-alt hover:text-ink"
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
                          d="M6 6l8 8M14 6l-8 8"
                        />
                      </svg>
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {filteredItems.length === 0 ? (
          <div
            key={`empty-${activeCategory}-${query}`}
            className="wp-fade-in mt-10 rounded-xl border border-[var(--rule)] bg-white p-8 text-center"
          >
            <p className="text-sm font-semibold text-ink">
              Tidak ada kegiatan yang cocok dengan filter saat ini.
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              Coba pilih kategori lain atau hapus kata kunci pencarian.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("Semua");
                setQuery("");
              }}
              className="ts-button ts-button-forest mt-5"
            >
              <span>Tampilkan Semua Kegiatan</span>
            </button>
          </div>
        ) : (
          <div
            key={`${activeCategory}-${query}`}
            className="wp-fade-in mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="wp-card group flex flex-col overflow-hidden rounded-xl border border-[var(--rule)] bg-white"
              >
                <KegiatanCardMedia
                  item={item}
                  onOpenVideoModal={handleOpenVideoModal}
                  onOpenPhotoLightbox={handleOpenPhotoLightbox}
                />

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold text-forest">
                    {item.category}{" "}
                    <span className="font-normal text-ink-muted">
                      &middot; {item.date}
                    </span>
                  </p>
                  <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-[-0.01em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-[1.68] text-ink-muted">
                    {item.summary}
                  </p>

                  <div className="mt-5 border-t border-[var(--rule)] pt-3.5">
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      <span>{item.linkLabel}</span>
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
              </article>
            ))}
          </div>
        )}
      </div>

      <VideoModal
        videos={modalVideos}
        activeIndex={modalVideoIndex}
        onClose={() => setModalVideoIndex(null)}
        onNavigate={setModalVideoIndex}
      />

      <ImageLightbox
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
