"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { type StaffTabId, staffData } from "@/data/staff";

function getGuruPerPage() {
  if (typeof window === "undefined") return 12;
  if (window.matchMedia("(min-width: 1024px)").matches) return 12; // 4x3 desktop
  if (window.matchMedia("(min-width: 640px)").matches) return 8; // 2x4 tablet
  return 4; // 1x4 mobile
}

export function StaffDirectorySection() {
  const [activeTab, setActiveTab] = useState<StaffTabId>("pimpinan");
  const [guruPage, setGuruPage] = useState(1);
  const [guruPerPage, setGuruPerPage] = useState(12);
  const sectionRef = useRef<HTMLElement>(null);
  const { tabs, directory } = staffData;

  useEffect(() => {
    const lgQuery = window.matchMedia("(min-width: 1024px)");
    const smQuery = window.matchMedia("(min-width: 640px)");

    const updatePerPage = () => {
      setGuruPerPage(getGuruPerPage());
    };

    updatePerPage();
    lgQuery.addEventListener("change", updatePerPage);
    smQuery.addEventListener("change", updatePerPage);

    return () => {
      lgQuery.removeEventListener("change", updatePerPage);
      smQuery.removeEventListener("change", updatePerPage);
    };
  }, []);

  const membersInTab = directory.members.filter(
    (member) => member.group === activeTab
  );

  const isGuruTab = activeTab === "guru";
  const totalPages = isGuruTab
    ? Math.max(1, Math.ceil(membersInTab.length / guruPerPage))
    : 1;
  const currentPage = Math.min(guruPage, totalPages);

  const visibleMembers = isGuruTab
    ? membersInTab.slice(
        (currentPage - 1) * guruPerPage,
        currentPage * guruPerPage
      )
    : membersInTab;

  const startItem = isGuruTab ? (currentPage - 1) * guruPerPage + 1 : 1;
  const endItem = isGuruTab
    ? Math.min(currentPage * guruPerPage, membersInTab.length)
    : membersInTab.length;

  const handleSelectTab = (tabId: StaffTabId) => {
    setActiveTab(tabId);
    if (tabId === "guru") {
      setGuruPage(1);
    }
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(nextPage, totalPages));
    setGuruPage(clamped);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const nextTab = tabs[(index + 1) % tabs.length];
      handleSelectTab(nextTab.id);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prevTab = tabs[(index - 1 + tabs.length) % tabs.length];
      handleSelectTab(prevTab.id);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="border-t border-[var(--rule)] bg-paper-alt py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h2 className="ts-title text-[clamp(1.75rem,3.2vw,2.75rem)] text-ink">
                {directory.headline}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.68] text-ink-muted sm:text-base">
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
                    onClick={() => handleSelectTab(tab.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                      isSelected
                        ? "border-forest bg-forest text-ivory"
                        : "border-[var(--rule-strong)] bg-white text-ink-muted hover:border-forest hover:text-forest"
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
            <div className="rounded-xl border border-[var(--rule)] bg-white p-8 text-center sm:p-10">
              <p className="text-lg font-semibold text-ink">
                Data Sedang Dilengkapi
              </p>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-[1.68] text-ink-muted">
                {activeTab === "guru"
                  ? directory.emptyMessages.guru
                  : directory.emptyMessages.tu}
              </p>
              <button
                type="button"
                onClick={() => handleSelectTab("pimpinan")}
                className="ts-button ts-button-forest mt-5"
              >
                <span>Lihat Pimpinan Sekolah</span>
              </button>
            </div>
          ) : (
            <>
              <div
                className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
                  activeTab === "pimpinan" ? "lg:grid-cols-3" : "lg:grid-cols-4"
                }`}
              >
                {visibleMembers.map((member) => (
                  <article
                    key={member.id}
                    className="wp-card flex flex-col items-center rounded-xl border border-[var(--rule)] bg-white p-6 text-center"
                  >
                    {member.photoSrc ? (
                      <div className="relative h-20 w-20 overflow-hidden rounded-full border border-[var(--rule-strong)] bg-paper-alt">
                        <Image
                          src={member.photoSrc}
                          alt={`Foto ${member.name}`}
                          fill
                          sizes="80px"
                          className="object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-paper-alt text-lg font-semibold text-forest"
                      >
                        {member.initials}
                      </div>
                    )}

                    <h3 className="mt-4 text-base font-semibold text-ink">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-forest">
                      {member.role}
                    </p>

                    {member.focus ? (
                      <p className="mt-3 text-sm leading-[1.65] text-ink-muted">
                        {member.focus}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>

              {isGuruTab && totalPages > 1 ? (
                <nav
                  aria-label="Navigasi halaman dewan guru"
                  className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--rule)] pt-6 sm:flex-row"
                >
                  <p className="text-sm text-ink-muted">
                    Menampilkan {startItem}–{endItem} dari {membersInTab.length}{" "}
                    guru
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--rule-strong)] bg-white px-4 py-2 text-sm font-medium text-ink-muted transition-colors duration-150 hover:border-forest hover:text-forest disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Sebelumnya
                    </button>

                    {Array.from({ length: totalPages }, (_, index) => {
                      const pageNumber = index + 1;
                      const isCurrent = pageNumber === currentPage;
                      return (
                        <button
                          key={pageNumber}
                          type="button"
                          onClick={() => handlePageChange(pageNumber)}
                          aria-current={isCurrent ? "page" : undefined}
                          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                            isCurrent
                              ? "border-forest bg-forest text-ivory"
                              : "border-[var(--rule-strong)] bg-white text-ink-muted hover:border-forest hover:text-forest"
                          }`}
                        >
                          {pageNumber}
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--rule-strong)] bg-white px-4 py-2 text-sm font-medium text-ink-muted transition-colors duration-150 hover:border-forest hover:text-forest disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Berikutnya
                    </button>
                  </div>
                </nav>
              ) : null}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
