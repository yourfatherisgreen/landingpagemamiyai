import { Reveal } from "@/components/ui/Reveal";
import { staffData } from "@/data/staff";

export function OrgChartSection() {
  const { orgChart } = staffData;

  return (
    <section className="border-t border-slate-border bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-[clamp(1.5rem,3vw,2.125rem)] font-bold tracking-[-0.02em] text-slate-ink">
              {orgChart.headline}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-body sm:text-base">
              {orgChart.subheadline}
            </p>
          </div>
        </Reveal>

        {/* Bagan Semantik Responsif */}
        <Reveal delayMs={100}>
          <div className="mt-10 rounded-xl border border-slate-border bg-surface-muted p-6 sm:p-10">
            <div className="mx-auto flex max-w-4xl flex-col items-center">
              {/* Level 1: Yayasan */}
              <div className="w-full max-w-xs rounded-lg bg-slate-ink px-5 py-3.5 text-center text-sm font-bold text-white">
                {orgChart.foundation}
              </div>

              <div aria-hidden="true" className="h-6 w-px bg-slate-300" />

              {/* Level 2: Komite | Kepala Sekolah | Kepala TU */}
              <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3 md:items-center md:gap-4">
                <div className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-3.5 text-center text-sm font-semibold text-slate-body">
                  {orgChart.committee}
                </div>

                <div className="rounded-lg bg-emerald-primary px-5 py-4 text-center text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-emerald-mint">
                    {orgChart.principal.role}
                  </p>
                  <p className="mt-1 text-sm font-bold text-white">
                    {orgChart.principal.name}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-border bg-white px-4 py-3.5 text-center text-sm font-semibold text-slate-ink">
                  {orgChart.headAdmin}
                </div>
              </div>

              <div aria-hidden="true" className="h-6 w-px bg-slate-300" />

              {/* Level 3: Wakil Kepala Sekolah */}
              <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
                {orgChart.vicePrincipals.map((title) => (
                  <div
                    key={title}
                    className="rounded-lg border border-slate-border bg-white px-4 py-3.5 text-center text-sm font-semibold text-slate-ink"
                  >
                    {title}
                  </div>
                ))}
              </div>

              <div aria-hidden="true" className="h-6 w-px bg-slate-300" />

              {/* Level 4: Dewan Guru, Wali Kelas, Guru BK & Pembina */}
              <div className="w-full rounded-lg border border-emerald-border bg-emerald-soft px-5 py-4 text-center text-sm font-bold text-emerald-deep">
                {orgChart.teachersGroup}
              </div>

              <div aria-hidden="true" className="h-6 w-px bg-slate-300" />

              {/* Level 5: Peserta Didik / OSIS */}
              <div className="w-full rounded-lg border border-amber-border bg-amber-soft px-5 py-4 text-center text-sm font-bold text-slate-ink">
                {orgChart.studentsGroup}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
