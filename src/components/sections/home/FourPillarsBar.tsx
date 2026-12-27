import { Reveal } from "@/components/ui/Reveal";
import { homeData } from "@/data/home";

function PillarIcon({ id }: { id: string }) {
  const props = {
    "aria-hidden": true as const,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    className: "h-5 w-5 text-emerald-primary",
  };

  switch (id) {
    case "akhlak":
      return (
        <svg {...props}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
          />
        </svg>
      );
    case "akademik":
      return (
        <svg {...props}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3L2 8.5l10 5.5 10-5.5L12 3zM6 11v5.5c0 1.4 2.7 3 6 3s6-1.6 6-3V11"
          />
        </svg>
      );
    case "kedekatan":
      return (
        <svg {...props}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm10 9v-1.5a3.5 3.5 0 0 0-2.5-3.35M15.5 3.2a3.5 3.5 0 0 1 0 6.6"
          />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"
          />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
  }
}

export function FourPillarsBar() {
  return (
    <section
      aria-label="Empat pilar identitas sekolah"
      className="relative z-10 -mt-12 pb-16 sm:-mt-16 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-slate-border overflow-hidden rounded-xl border border-slate-border bg-white shadow-[0_12px_32px_-10px_rgba(15,23,42,0.12)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {homeData.pillars.map((pillar, index) => (
            <Reveal
              key={pillar.id}
              delayMs={index * 85}
              className={`p-6 sm:p-7 ${
                index >= 2
                  ? "sm:border-t sm:border-slate-border lg:border-t-0"
                  : ""
              } ${
                index % 2 === 1
                  ? "sm:border-l sm:border-slate-border lg:border-l-0"
                  : ""
              }`}
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-soft">
                <PillarIcon id={pillar.id} />
              </div>
              <h2 className="mt-4 text-base font-bold leading-snug text-slate-ink">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-body">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
