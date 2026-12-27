"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export interface LightboxImage {
  id: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
}

interface ImageLightboxProps {
  images: readonly LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  if (activeIndex === null || !images[activeIndex]) {
    return (
      <dialog
        ref={dialogRef}
        aria-label="Pratinjau foto kegiatan"
        className="hidden"
      />
    );
  }

  const current = images[activeIndex];
  const prevIndex = (activeIndex - 1 + images.length) % images.length;
  const nextIndex = (activeIndex + 1) % images.length;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-label="Pratinjau foto kegiatan"
      className="m-auto w-[min(92vw,860px)] rounded-2xl border border-slate-700 bg-slate-ink p-0 text-white backdrop:bg-slate-ink/80"
    >
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-6">
        <p className="text-xs font-semibold text-emerald-mint">
          Foto {activeIndex + 1} dari {images.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pratinjau foto"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-700 bg-slate-800 px-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
        >
          Tutup
        </button>
      </div>

      <div className="p-4 sm:p-6">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-900">
          <Image
            src={current.imageSrc}
            alt={current.imageAlt}
            fill
            sizes="(max-width: 900px) 92vw, 820px"
            className="object-contain"
          />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-200">
          {current.caption}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate(prevIndex)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-700 bg-slate-800 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
          >
            Sebelumnya
          </button>
          <button
            type="button"
            onClick={() => onNavigate(nextIndex)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-deep"
          >
            Berikutnya
          </button>
        </div>
      </div>
    </dialog>
  );
}
