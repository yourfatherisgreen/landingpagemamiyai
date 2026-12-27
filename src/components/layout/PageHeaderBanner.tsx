import Link from "next/link";

interface PageHeaderBannerProps {
  breadcrumbLabel: string;
  title: string;
  subtitle: string;
}

export function PageHeaderBanner({
  breadcrumbLabel,
  title,
  subtitle,
}: PageHeaderBannerProps) {
  return (
    <section className="bg-emerald-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs font-medium text-emerald-mint">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/"
                className="underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Beranda
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <h1 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.02em] text-white">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-mint sm:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
