import { Reveal } from "@/components/ui/Reveal";
import { staffData } from "@/data/staff";

export function OrgChartSection() {
  const { orgChart } = staffData;

  return (
    <section className="border-t border-[var(--rule)] bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="ts-title text-[clamp(1.75rem,3.2vw,2.75rem)] text-ink">
              {orgChart.headline}
            </h2>
            <p className="mt-2.5 text-sm leading-[1.68] text-ink-muted sm:text-base">
              {orgChart.subheadline}
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-10 rounded-xl border border-[var(--rule)] bg-white p-6 sm:p-10">
            <div className="mx-auto flex max-w-4xl flex-col items-center">
              <div className="w-full max-w-xs rounded-lg bg-forest-deep px-5 py-3.5 text-center text-sm font-semibold text-ivory">
                {orgChart.foundation}
              </div>

              <div aria-hidden="true" className="h-6 w-px bg-[var(--rule-strong)]" />

              <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3 md:items-center md:gap-4">
                <div className="rounded-lg border border-dashed border-[var(--rule-strong)] bg-paper px-4 py-3.5 text-center text-sm font-medium text-ink-muted">
                  {orgChart.committee}
                </div>

                <div className="rounded-lg bg-forest px-5 py-4 text-center text-ivory">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-gold">
                    {orgChart.principal.role}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ivory">
                    {orgChart.principal.name}
                  </p>
                </div>

                <div className="rounded-lg border border-[var(--rule)] bg-paper px-4 py-3.5 text-center text-sm font-semibold text-ink">
                  {orgChart.headAdmin}
                </div>
              </div>

              <div aria-hidden="true" className="h-6 w-px bg-[var(--rule-strong)]" />

              <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
                {orgChart.vicePrincipals.map((title) => (
                  <div
                    key={title}
                    className="rounded-lg border border-[var(--rule)] bg-paper px-4 py-3.5 text-center text-sm font-semibold text-ink"
                  >
                    {title}
                  </div>
                ))}
              </div>

              <div aria-hidden="true" className="h-6 w-px bg-[var(--rule-strong)]" />

              <div className="w-full rounded-lg border border-[var(--rule-strong)] bg-paper-alt px-5 py-4 text-center text-sm font-semibold text-forest">
                {orgChart.teachersGroup}
              </div>

              <div aria-hidden="true" className="h-6 w-px bg-[var(--rule-strong)]" />

              <div className="w-full rounded-lg border border-gold-rule bg-gold-wash px-5 py-4 text-center text-sm font-semibold text-ink">
                {orgChart.studentsGroup}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
