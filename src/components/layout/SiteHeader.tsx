"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    triggerRef.current?.focus();
  };

  const isNavItemActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur-sm transition-[box-shadow,border-color] duration-200 ${
        isScrolled
          ? "border-slate-border shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
          : "border-slate-border/70 shadow-none"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 rounded-lg py-1 transition-opacity hover:opacity-90"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-border bg-emerald-soft p-1">
            <Image
              src={siteConfig.logoSrc}
              alt="Logo SMAS Mamiyai Al Ittihadiyah Medan"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
              priority
            />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold leading-5 text-slate-ink sm:text-base">
              {siteConfig.shortName}
            </span>
            <span className="block truncate text-xs leading-4 text-slate-body sm:text-sm">
              {siteConfig.subName}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.navLinks.map((item) => {
            const active = isNavItemActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[40px] items-center rounded-full px-3.5 py-2 text-[13px] font-semibold tracking-[0.01em] transition-colors duration-150 ${
                  active
                    ? "bg-emerald-soft text-emerald-primary"
                    : "text-slate-body hover:bg-surface-muted hover:text-slate-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={siteConfig.spmb.navbarCtaHref}
            className="hidden min-h-[44px] items-center justify-center rounded-lg bg-amber-accent px-5 py-2.5 text-sm font-semibold text-slate-ink transition-colors duration-150 hover:bg-amber-hover sm:inline-flex"
          >
            {siteConfig.spmb.navbarCtaLabel}
          </Link>

          <button
            ref={triggerRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-slate-border bg-white px-3 text-sm font-semibold text-slate-ink transition-colors hover:bg-surface-muted lg:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <span>Menu</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          id="mobile-nav-drawer"
        >
          <div
            className="fixed inset-0 bg-slate-ink/50"
            onClick={closeMenu}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-border px-4 py-4">
              <span className="font-serif text-base font-bold text-slate-ink">
                {siteConfig.shortName}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                aria-label="Tutup menu navigasi"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-border text-slate-ink transition-colors hover:bg-surface-muted"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <nav
              aria-label="Navigasi seluler"
              className="flex flex-1 flex-col gap-1 overflow-y-auto p-4"
            >
              {siteConfig.navLinks.map((item) => {
                const active = isNavItemActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-emerald-soft text-emerald-primary"
                        : "text-slate-ink hover:bg-surface-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-slate-border p-4">
              <Link
                href={siteConfig.spmb.navbarCtaHref}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-amber-accent px-5 py-2.5 text-sm font-semibold text-slate-ink transition-colors hover:bg-amber-hover"
              >
                {siteConfig.spmb.navbarCtaLabel} 2027/2028
              </Link>
              <p className="mt-3 text-center text-xs text-slate-body">
                {siteConfig.operatingHours}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
