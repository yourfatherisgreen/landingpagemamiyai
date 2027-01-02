"use client";

import { useEffect, useRef } from "react";

export interface ModalVideoItem {
  src: string;
  posterSrc?: string;
  title: string;
  subtitle?: string;
  caption?: string;
}

interface VideoModalProps {
  videos: readonly ModalVideoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate?: (nextIndex: number) => void;
}

export function VideoModal({
  videos,
  activeIndex,
  onClose,
  onNavigate,
}: VideoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      videoRef.current?.pause();
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || activeIndex === null) return;
    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Browser autoplay policy fallback; user can press play via native controls
      });
    }
  }, [activeIndex]);

  const handleClose = () => {
    videoRef.current?.pause();
    onClose();
  };

  if (activeIndex === null || !videos[activeIndex]) {
    return (
      <dialog
        ref={dialogRef}
        aria-label="Pemutar video kegiatan"
        className="hidden"
      />
    );
  }

  const current = videos[activeIndex];
  const hasMultiple = videos.length > 1 && Boolean(onNavigate);
  const prevIndex = (activeIndex - 1 + videos.length) % videos.length;
  const nextIndex = (activeIndex + 1) % videos.length;

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          handleClose();
        }
      }}
      aria-label={`Pemutar video: ${current.title}`}
      className="m-auto w-[min(92vw,880px)] rounded-xl border border-white/15 bg-forest-deep p-0 text-ivory backdrop:bg-forest-deep/85"
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-mint">
            {current.subtitle || "Video Kegiatan"}
            {hasMultiple ? ` · Video ${activeIndex + 1} dari ${videos.length}` : ""}
          </p>
          <p className="truncate text-sm font-semibold text-ivory sm:text-base">
            {current.title}
          </p>
        </div>

        <button
          type="button"
          onClick={handleClose}
          aria-label="Tutup pemutar video"
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-white/20 px-4 text-sm font-medium text-ivory transition-colors hover:bg-forest"
        >
          Tutup
        </button>
      </div>

      <div className="p-4 sm:p-6">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg bg-black">
          <video
            key={current.src}
            ref={videoRef}
            src={current.src}
            poster={current.posterSrc}
            controls
            playsInline
            preload="auto"
            className="h-full w-full object-contain"
          />
        </div>

        {current.caption ? (
          <p className="mt-4 text-sm leading-relaxed text-[#D7E6DF]">
            {current.caption}
          </p>
        ) : null}

        {hasMultiple && onNavigate ? (
          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                videoRef.current?.pause();
                onNavigate(prevIndex);
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/20 px-5 text-sm font-medium text-ivory transition-colors hover:bg-forest"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              onClick={() => {
                videoRef.current?.pause();
                onNavigate(nextIndex);
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-gold px-5 text-sm font-semibold text-ink transition-colors hover:bg-gold-hover"
            >
              Berikutnya
            </button>
          </div>
        ) : null}
      </div>
    </dialog>
  );
}
