import { Reveal } from "@/components/ui/Reveal";
import { homeData } from "@/data/home";

export function ValuesAndVisionSection() {
  const { about } = homeData;

  return (
    <section className="border-t border-[var(--rule)] bg-paper-alt py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Archival Visi & Misi Plate (5 cols) */}
          <Reveal className="lg:col-span-5">
            <div className="rounded-xl bg-forest p-7 text-ivory sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-gold">
                Visi & Misi Resmi Sekolah
              </p>

              <p className="ts-title mt-4 text-[clamp(1.35rem,2.1vw,1.75rem)] leading-[1.3] text-ivory">
                <b className="text-gold mb-6 text-xl">Visi: <br /></b>
                &ldquo;{about.vision}&rdquo;
              </p>

              <ol className="mt-6 space-y-3 border-t border-white/15 pt-6 text-sm leading-[1.65] text-mint">
                <b className="text-gold text-xl">Misi: <br /></b>
                {about.missions.map((mission, idx) => (
                  <li key={mission} className="flex items-start gap-3">
                    <span className="mt-0.5 text-xs font-semibold text-gold">
                      {idx + 1}.
                    </span>
                    <span>{mission}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* 4 Nilai Dasar Sekolah as Clean Typographic Ledger (7 cols, no nested boxes) */}
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="ts-title text-[clamp(1.75rem,3vw,2.625rem)] text-ink">
                Empat Nilai yang Dijaga Setiap Hari
              </h2>
              <p className="mt-3 max-w-[54ch] text-base leading-[1.68] text-ink-muted">
                Kebiasaan harian di SMAS Mamiyai dibangun dari empat pegangan sederhana antara guru, siswa, dan orang tua.
              </p>
            </Reveal>

            <dl className="mt-8 divide-y divide-[var(--rule-strong)] border-y border-[var(--rule-strong)]">
              {about.coreValues.map((value, index) => (
                <Reveal key={value.title} delayMs={index * 80}>
                  <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                    <dt className="text-base font-semibold text-ink sm:col-span-5">
                      {value.title}
                    </dt>
                    <dd className="text-sm leading-[1.68] text-ink-muted sm:col-span-7">
                      {value.description}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
