"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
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

function getPosterForItem(item: NewsItem, media: readonly MediaEntry[]): string | undefined {
  if (item.imageSrc && !isVideoSrc(item.imageSrc)) {
    return item.imageSrc;
  }
  return media.find((entry) => entry.kind === "image")?.src;
}

function LatestNewsCarouselFallback({ count }: { count: number }) {
  return (
    <div
      aria-busy="true"
      aria-label="Memuat daftar kegiatan"
      className={`mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
        count >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"
      }`}
    >
      {Array.from({ length: count }, (_, idx) => (
        <div
          key={idx}
          className="flex flex-col overflow-hidden rounded-xl border border-[var(--rule)] bg-white"
        >
          <div className="aspect-[3/2] w-full animate-pulse bg-paper" />
          <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
            <div className="h-3.5 w-32 animate-pulse rounded bg-paper" />
            <div className="h-6 w-5/6 animate-pulse rounded bg-paper" />
            <div className="h-4 w-full animate-pulse rounded bg-paper" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-paper" />
            <div className="mt-4 h-5 w-36 animate-pulse rounded bg-paper" />
          </div>
        </div>
      ))}
    </div>
  );
}

function NewsCardMedia({
  item,
  onOpenVideoModal,
}: {
  item: NewsItem;
  onOpenVideoModal: (videos: ModalVideoItem[], startIndex: number) => void;
}) {
  const media = getItemMedia(item);
  const [mediaIndex, setMediaIndex] = useState(0);
  const hasMultiple = media.length > 1;
  const active = media[mediaIndex] ?? { kind: "image" as const, src: item.imageSrc };
  const posterSrc = getPosterForItem(item, media) ?? "/images/hero-sekolah.jpeg";

  const videoEntries = media.filter((entry) => entry.kind === "video");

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
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
            onPointerDown={(e) => e.stopPropagation()}
            className="swiper-no-swiping absolute top-1/2 left-1/2 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ivory/90 bg-forest/90 text-ivory shadow-md transition-colors duration-150 hover:border-gold hover:bg-gold hover:text-ink"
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
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="wp-card-img object-cover"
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
            onPointerDown={(e) => e.stopPropagation()}
            className="swiper-no-swiping absolute top-1/2 left-2.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-xs transition-colors hover:bg-forest hover:text-ivory"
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
            onPointerDown={(e) => e.stopPropagation()}
            className="swiper-no-swiping absolute top-1/2 right-2.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-xs transition-colors hover:bg-forest hover:text-ivory"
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
            <div
              className="swiper-no-swiping absolute right-0 bottom-2.5 left-0 flex items-center justify-center gap-1.5"
              onPointerDown={(e) => e.stopPropagation()}
            >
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

function LatestNewsCarousel({
  items,
  desktopSlides,
  canLoop,
}: {
  items: readonly NewsItem[];
  desktopSlides: number;
  canLoop: boolean;
}) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalVideos, setModalVideos] = useState<ModalVideoItem[]>([]);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const handleOpenVideoModal = (videos: ModalVideoItem[], startIndex: number) => {
    swiperRef.current?.autoplay?.stop();
    setModalVideos(videos);
    setModalIndex(startIndex);
  };

  const handleCloseVideoModal = () => {
    setModalIndex(null);
    swiperRef.current?.autoplay?.start();
  };

  return (
    <div className="mt-10 min-w-0 overflow-hidden">
      <Swiper
        modules={[Autoplay, A11y]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        loop={canLoop}
        speed={900}
        grabCursor
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        slidesPerView={1}
        spaceBetween={20}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 24,
          },
          1024: {
            slidesPerView: desktopSlides,
            spaceBetween: 24,
          },
        }}
        className="!pb-2"
      >
        {items.map((item) => (
          <SwiperSlide key={item.id} className="!h-auto">
            <article className="wp-card group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--rule)] bg-white">
              <NewsCardMedia
                item={item}
                onOpenVideoModal={handleOpenVideoModal}
              />

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-semibold text-forest">
                  {item.category}{" "}
                  <span className="font-normal text-ink-muted">
                    &middot; {item.date}
                  </span>
                </p>
                <h3 className="mt-2.5 text-xl font-semibold leading-snug tracking-[-0.015em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-[1.7] text-ink-muted">
                  {item.summary}
                </p>
                <div className="mt-5 pt-2">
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
          </SwiperSlide>
        ))}
      </Swiper>

      {items.length > 1 ? (
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-ink-muted sm:hidden">
              Kegiatan {activeIndex + 1} dari {items.length}
            </p>
            <div
              className="hidden flex-wrap items-center gap-2 sm:flex"
              aria-label="Indikator slide kegiatan"
            >
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Lihat kegiatan ${idx + 1}: ${item.title}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => {
                      if (canLoop) {
                        swiperRef.current?.slideToLoop(idx);
                      } else {
                        swiperRef.current?.slideTo(idx);
                      }
                    }}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-forest"
                        : "w-2.5 bg-[var(--rule-strong)] hover:bg-forest/50"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Kegiatan sebelumnya"
              onClick={() => swiperRef.current?.slidePrev()}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-white text-ink transition-colors duration-150 hover:border-forest hover:bg-forest hover:text-ivory"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.5 10h-11m0 0l4-4m-4 4l4 4"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Kegiatan berikutnya"
              onClick={() => swiperRef.current?.slideNext()}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-white text-ink transition-colors duration-150 hover:border-forest hover:bg-forest hover:text-ivory"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 10h11m0 0l-4-4m4 4l-4 4"
                />
              </svg>
            </button>
          </div>
        </div>
      ) : null}

      <VideoModal
        videos={modalVideos}
        activeIndex={modalIndex}
        onClose={handleCloseVideoModal}
        onNavigate={setModalIndex}
      />
    </div>
  );
}

export function LatestNewsSection() {
  const { news } = homeData;
  const items = news.items;
  const desktopSlides = items.length >= 4 ? 3 : 2;
  const canLoop = items.length > desktopSlides || items.length > 2;

  return (
    <section
      id="kabar"
      className="scroll-mt-24 overflow-x-clip border-t border-[var(--rule)] bg-paper-alt py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="ts-title text-[clamp(1.85rem,3.4vw,3rem)] text-ink">
                {news.headline}
              </h2>
              <p className="mt-3 text-base leading-[1.68] text-ink-muted">
                {news.subheadline}
              </p>
            </div>

            <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
              <Link
                href="/kegiatan"
                className="inline-flex min-h-[44px] max-w-full items-center justify-center rounded-full bg-forest px-5 py-2 text-center text-sm font-semibold text-ivory transition-colors duration-150 hover:bg-forest-mid"
              >
                Lihat Semua Kegiatan ({items.length})
              </Link>
              <a
                href={siteConfig.contact.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] max-w-full items-center justify-center rounded-full border border-[var(--rule-strong)] bg-white px-5 py-2 text-center text-sm font-medium text-ink transition-colors duration-150 hover:border-forest hover:text-forest"
              >
                {news.instagramCtaLabel}
              </a>
            </div>
          </div>
        </Reveal>

        <Suspense fallback={<LatestNewsCarouselFallback count={desktopSlides} />}>
          <LatestNewsCarousel
            items={items}
            desktopSlides={desktopSlides}
            canLoop={canLoop}
          />
        </Suspense>
      </div>
    </section>
  );
}
