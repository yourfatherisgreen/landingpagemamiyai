"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { type StaffTabId, staffData } from "@/data/staff";

export function StaffDirectorySection() {
  const [activeTab, setActiveTab] = useState<StaffTabId>("pimpinan");
  const { tabs, directory } = staffData;

  const membersInTab = directory.members.filter(
    (member) => member.group === activeTab
  );

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const nextTab = tabs[(index + 1) % tabs.length];
      setActiveTab(nextTab.id);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prevTab = tabs[(index - 1 + tabs.length) % tabs.length];
      setActiveTab(prevTab.id);
    }
  };

  return (
    <section className="border-t border-slate-border bg-surface-muted py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h2 className="font-serif text-[clamp(1.5rem,3vw,2.125rem)] font-bold tracking-[-0.02em] text-slate-ink">
                {directory.headline}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-body sm:text-base">
                {directory.subheadline}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter direktori pendidik dan tenaga kependidikan"
              className="flex flex-wrap gap-2"
            >
              {tabs.map((tab, index) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`tab-${tab.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                      isSelected
                        ? "border-emerald-primary bg-emerald-primary text-white"
                        : "border-slate-border bg-white text-slate-body hover:border-emerald-primary hover:text-emerald-primary"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div
          key={activeTab}
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="wp-fade-in mt-10"
        >
          {membersInTab.length === 0 ? (
            <div className="rounded-xl border border-slate-border bg-white p-8 text-center sm:p-10">
              <p className="font-serif text-lg font-bold text-slate-ink">
                Data Sedang Dilengkapi
              </p>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-body">
                {activeTab === "guru"
                  ? directory.emptyMessages.guru
                  : directory.emptyMessages.tu}
              </p>
              <button
                type="button"
                onClick={() => setActiveTab("pimpinan")}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-deep"
              >
                Lihat Pimpinan Sekolah
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {membersInTab.map((member) => (
                <article
                  key={member.id}
                  className="wp-card flex flex-col items-center rounded-xl border border-slate-border bg-white p-6 text-center hover:border-emerald-primary/50"
                >
                  <div
                    aria-hidden="true"
                    className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-emerald-border bg-emerald-soft font-serif text-xl font-bold text-emerald-primary"
                  >
                    {member.initials}
                  </div>

                  <h3 className="mt-4 text-base font-bold text-slate-ink">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-emerald-primary">
                    {member.role}
                  </p>

                  {member.focus ? (
                    <p className="mt-3 text-sm leading-relaxed text-slate-body">
                      {member.focus}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
