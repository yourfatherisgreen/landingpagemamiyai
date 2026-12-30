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
    <section className="bg-forest text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 text-xs font-medium text-mint"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/"
                className="underline-offset-4 transition-colors hover:text-ivory hover:underline"
              >
                Beranda
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ivory">
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="ts-title text-[clamp(2rem,4vw,3.5rem)] text-ivory">
              {title}
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[44ch] text-base leading-[1.65] text-mint">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
