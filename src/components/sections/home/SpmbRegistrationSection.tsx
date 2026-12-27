import { Reveal } from "@/components/ui/Reveal";
import { homeData } from "@/data/home";
import { siteConfig } from "@/data/site";

export function SpmbRegistrationSection() {
  const { spmbSection } = homeData;
  const { spmb, contact, brochurePdfHref } = siteConfig;
  const hasOnlineForm = Boolean(spmb.onlineFormUrl);

  return (
    <section
      id="spmb"
      className="scroll-mt-24 border-t border-slate-border bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-serif text-[clamp(1.5rem,3vw,2.125rem)] font-bold tracking-[-0.02em] text-slate-ink">
              {spmbSection.headline}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-body sm:text-base">
              {spmbSection.subheadline}
            </p>
          </div>
        </Reveal>

        {/* 3 Langkah Pendaftaran */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {spmbSection.steps.map((step, index) => (
            <Reveal key={step.stepNumber} delayMs={index * 90} className="h-full">
              <div className="h-full rounded-xl border border-slate-border bg-surface-muted p-6 transition-colors duration-200 hover:border-emerald-primary/40">
                <p className="text-xs font-bold uppercase tracking-[0.06em] text-emerald-primary">
                  {step.stepNumber}
                </p>
                <h3 className="mt-2 text-base font-bold text-slate-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Kartu Info Gelombang, Syarat Berkas & QR Code */}
        <Reveal delayMs={120}>
          <div className="mt-8 rounded-xl border border-amber-border bg-amber-soft p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h3 className="font-serif text-xl font-bold text-slate-ink sm:text-2xl">
                  Info Gelombang & Syarat SPMB {spmb.academicYear}
                </h3>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {spmb.waves.map((wave) => (
                    <div
                      key={wave.id}
                      className="rounded-lg border border-amber-border/80 bg-white p-4"
                    >
                      <p className="text-xs font-bold uppercase tracking-[0.05em] text-emerald-primary">
                        {wave.label}
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-ink">
                        {wave.period}
                      </p>
                      <p className="mt-1 text-sm text-slate-body">
                        {wave.promo}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <h4 className="text-sm font-bold text-slate-ink">
                    Syarat Berkas Singkat
                  </h4>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-body">
                    {spmbSection.requirements.map((req) => (
                      <li key={req}>{req}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {hasOnlineForm ? (
                    <a
                      href={spmb.onlineFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-emerald-primary px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-deep"
                    >
                      <span>{spmbSection.onlineCtaLabel}</span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 10h11m0 0l-4-4m4 4l-4 4"
                        />
                      </svg>
                    </a>
                  ) : (
                    // TODO: ganti dengan tautan aktif saat URL formulir online SPMB tersedia di src/data/site.ts
                    <span
                      aria-disabled="true"
                      className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-slate-border bg-white px-5 py-3 text-sm font-semibold text-slate-body"
                    >
                      {spmbSection.onlineCtaLabel} (Segera Dibuka)
                    </span>
                  )}

                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-amber-accent px-6 py-3 text-sm font-semibold text-slate-ink transition-colors duration-150 hover:bg-amber-hover"
                  >
                    <span>{spmbSection.whatsappCtaLabel}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 10h11m0 0l-4-4m4 4l-4 4"
                      />
                    </svg>
                  </a>

                  <a
                    href={brochurePdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-emerald-primary/40 bg-white px-5 py-3 text-sm font-semibold text-emerald-primary transition-colors duration-150 hover:bg-emerald-soft"
                  >
                    {spmbSection.brochureCtaLabel}
                  </a>
                </div>
              </div>

              {/* Slot QR Code Terlabel */}
              <div className="flex flex-col items-center rounded-lg border border-amber-border bg-white p-6 text-center lg:col-span-4">
                <div className="flex h-40 w-40 flex-col items-center justify-center rounded-lg border border-dashed border-slate-border bg-surface-muted p-4 text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.06em] text-emerald-primary">
                    Slot QR Code
                  </p>
                  <p className="mt-1 text-xs text-slate-body">
                    [ISI: Gambar QR Code Resmi Formulir SPMB]
                  </p>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-body">
                  {spmbSection.qrCaption}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
