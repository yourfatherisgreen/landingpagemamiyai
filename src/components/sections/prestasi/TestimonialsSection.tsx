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
    <section className="border-t border-slate-border bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-[clamp(1.5rem,3vw,2.125rem)] font-bold tracking-[-0.02em] text-slate-ink">
            {testimonialsSection.headline}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-body sm:text-base">
            {testimonialsSection.subheadline}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {verifiedItems.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-border bg-surface-muted p-6"
            >
              <blockquote className="text-sm leading-[1.7] text-slate-body">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-slate-border pt-4">
                <p className="text-sm font-bold text-slate-ink">{item.name}</p>
                <p className="text-xs font-medium text-emerald-primary">
                  {item.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
