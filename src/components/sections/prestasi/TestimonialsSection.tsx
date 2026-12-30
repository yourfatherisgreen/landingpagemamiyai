import { achievementsData } from "@/data/achievements";

export function TestimonialsSection() {
  const { testimonialsSection } = achievementsData;
  const verifiedItems = testimonialsSection.items.filter(
    (item) => item.verified
  );

  // Antislop R-18: jangan menampilkan section testimoni jika belum ada kutipan asli terverifikasi.
  if (verifiedItems.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-[var(--rule)] bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="ts-title text-[clamp(1.75rem,3.2vw,2.75rem)] text-ink">
            {testimonialsSection.headline}
          </h2>
          <p className="mt-2.5 text-sm leading-[1.68] text-ink-muted sm:text-base">
            {testimonialsSection.subheadline}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {verifiedItems.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--rule)] bg-white p-6"
            >
              <blockquote className="text-sm leading-[1.7] text-ink-muted">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-[var(--rule)] pt-4">
                <p className="text-sm font-semibold text-ink">{item.name}</p>
                <p className="text-xs font-medium text-forest">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
