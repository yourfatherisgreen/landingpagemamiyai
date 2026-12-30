"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { Reveal } from "@/components/ui/Reveal";
import { extracurricularData } from "@/data/extracurriculars";

export function EkskulGallerySection() {
  const { gallery } = extracurricularData;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="border-t border-[var(--rule)] bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="ts-title text-[clamp(1.75rem,3.2vw,2.75rem)] text-ink">
              {gallery.headline}
            </h2>
            <p className="mt-2.5 text-sm leading-[1.68] text-ink-muted sm:text-base">
              {gallery.subheadline}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.photos.map((photo, index) => (
            <Reveal key={photo.id} delayMs={index * 85} className="h-full">
              <figure className="wp-card flex h-full flex-col overflow-hidden rounded-xl border border-[var(--rule)] bg-white">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Perbesar foto: ${photo.imageAlt}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-paper-alt text-left"
                >
                  <Image
                    src={photo.imageSrc}
                    alt={photo.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="wp-card-img object-cover object-center"
                  />
                </button>
                <figcaption className="flex-1 p-4 text-xs leading-relaxed text-ink-muted">
                  {photo.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <ImageLightbox
        images={gallery.photos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(nextIndex) => setActiveIndex(nextIndex)}
      />
    </section>
  );
}
