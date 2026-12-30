import { Reveal } from "@/components/ui/Reveal";
import { homeData } from "@/data/home";
import { siteConfig } from "@/data/site";

export function SpmbRegistrationSection() {
  const { spmbSection } = homeData;
  const { spmb } = siteConfig;

  return (
    <section
      id="spmb"
      className="scroll-mt-24 border-t border-[var(--rule)] bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Piece-7: Facts-first ledger on left, heading & wave schedule on right */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <ol className="divide-y divide-[var(--rule-strong)] border-y border-[var(--rule-strong)]">
              {spmbSection.steps.map((step, index) => (
                <Reveal key={step.stepNumber} delayMs={index * 90}>
                  <li className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-forest sm:col-span-3 sm:pt-1">
                      {step.stepNumber}
                    </p>
                    <div className="sm:col-span-9">
                      <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-[1.68] text-ink-muted">
                        {step.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal delayMs={140}>
              <div className="mt-8 rounded-xl border border-[var(--rule)] bg-white p-6">
                <h3 className="text-sm font-semibold uppercase tracking-[0.05em] text-forest">
                  Syarat Berkas Pendaftaran
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-[1.68] text-ink-muted">
                  {spmbSection.requirements.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <Reveal>
              <h2 className="ts-title text-[clamp(1.85rem,3.4vw,3rem)] text-ink">
                {spmbSection.headline}
              </h2>
              <p className="mt-3 text-base leading-[1.68] text-ink-muted">
                {spmbSection.subheadline}
              </p>

              <div className="mt-8 space-y-4">
                {spmb.waves.map((wave) => (
                  <div
                    key={wave.id}
                    className="rounded-xl border border-gold-rule bg-gold-wash p-5"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-forest">
                      {wave.label}
                    </p>
                    <p className="mt-1 text-base font-semibold text-ink">
                      {wave.period}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {wave.promo}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
