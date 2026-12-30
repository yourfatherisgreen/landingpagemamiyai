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
    <>
      <header
        className={`sticky top-0 z-40 border-b bg-paper/95 backdrop-blur-sm transition-[box-shadow,border-color,background-color] duration-200 ${
          isScrolled
            ? "border-[var(--rule-strong)] bg-white/95 shadow-[0_4px_14px_rgba(10,54,41,0.08)]"
            : "border-[var(--rule)] shadow-none"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            rel="home"
            className="flex min-w-0 items-center gap-3 py-1 transition-opacity hover:opacity-85"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--rule)] bg-white p-1 sm:h-11 sm:w-11">
              <Image
                src={siteConfig.logoSrc}
                alt="Logo SMAS Mamiyai Al Ittihadiyah Medan"
                width={36}
                height={36}
                className="h-8 w-8 object-contain sm:h-9 sm:w-9"
                priority
              />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold leading-5 tracking-[-0.015em] text-ink sm:text-base">
                {siteConfig.shortName}
              </span>
              <span className="block truncate text-xs leading-4 text-ink-muted sm:text-[13px]">
                {siteConfig.subName}
              </span>
            </span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 lg:flex"
          >
            {siteConfig.navLinks.map((item) => {
              const active = isNavItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex min-h-[44px] items-center text-[15px] font-medium transition-colors duration-150 ${
                    active
                      ? "font-semibold text-forest after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-forest"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              href={siteConfig.spmb.navbarCtaHref}
              className="ts-button hidden !min-h-[44px] !text-sm sm:inline-flex"
            >
              <span>{siteConfig.spmb.navbarCtaLabel}</span>
            </Link>

            <button
              ref={triggerRef}
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--rule-strong)] bg-white px-4 text-sm font-medium text-ink transition-colors hover:border-forest hover:text-forest lg:hidden"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Rendered outside <header> so backdrop-blur never traps fixed positioning */}
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          id="mobile-nav-drawer"
        >
          <div
            className="fixed inset-0 bg-forest-deep/60"
            onClick={closeMenu}
            aria-hidden="true"
          />
          <div className="wp-fade-in fixed inset-y-0 right-0 z-10 flex h-[100dvh] w-full max-w-xs flex-col bg-paper shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--rule)] px-5 py-4">
              <span className="text-base font-semibold tracking-[-0.015em] text-ink">
                {siteConfig.shortName}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                aria-label="Tutup menu navigasi"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--rule-strong)] bg-white text-ink transition-colors hover:border-forest"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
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
              className="flex flex-1 flex-col gap-1 overflow-y-auto p-5"
            >
              {siteConfig.navLinks.map((item) => {
                const active = isNavItemActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[46px] items-center rounded-lg px-4 py-2.5 text-[15px] font-medium transition-colors ${
                      active
                        ? "bg-forest text-ivory"
                        : "text-ink hover:bg-paper-alt"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-[var(--rule)] p-5">
              <Link
                href={siteConfig.spmb.navbarCtaHref}
                onClick={() => setMobileMenuOpen(false)}
                className="ts-button w-full"
              >
                <span>{siteConfig.spmb.navbarCtaLabel} 2027/2028</span>
              </Link>
              <p className="mt-3 text-center text-xs text-ink-muted">
                {siteConfig.shortAddress}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
