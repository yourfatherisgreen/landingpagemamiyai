"use client";

interface FilterChipsProps<T extends string> {
  options: readonly T[];
  activeOption: T;
  onChange: (option: T) => void;
  ariaLabel: string;
  counts?: Partial<Record<T, number>>;
}

export function FilterChips<T extends string>({
  options,
  activeOption,
  onChange,
  ariaLabel,
  counts,
}: FilterChipsProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-2"
    >
      {options.map((option) => {
        const isActive = activeOption === option;
        const count = counts?.[option];

        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option)}
            className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
              isActive
                ? "border-emerald-primary bg-emerald-primary text-white"
                : "border-slate-border bg-white text-slate-body hover:border-emerald-primary hover:text-emerald-primary"
            }`}
          >
            <span>{option}</span>
            {typeof count === "number" ? (
              <span
                className={`ml-1.5 text-xs ${
                  isActive ? "text-emerald-mint" : "text-slate-body"
                }`}
              >
                ({count})
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
