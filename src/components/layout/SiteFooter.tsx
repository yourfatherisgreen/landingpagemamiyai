import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-slate-ink text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-slate-800 pb-12 lg:grid-cols-12 lg:gap-8">
          {/* Kolom 1: Identitas Sekolah */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white p-1">
                <Image
                  src={siteConfig.logoSrc}
                  alt="Logo SMAS Mamiyai Al Ittihadiyah Medan"
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
              </span>
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.04em] text-slate-50">
                  {siteConfig.name}
                </h2>
                <p className="text-xs text-emerald-mint">
                  {siteConfig.accreditation}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              {siteConfig.footer.description}
            </p>

            <div className="mt-5 space-y-1.5 text-sm text-slate-300">
              <p>{siteConfig.address}</p>
              <p>Jam Operasional: {siteConfig.operatingHours}</p>
            </div>
          </div>

          {/* Kolom 2: Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-slate-50">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.footer.quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-slate-300 transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Kontak & Embed Google Maps */}
          <div className="lg:col-span-4">
            <h3 className="text-base font-bold text-slate-50">
              Kontak Panitia SPMB
            </h3>
            <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
              <li>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  WA: {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  IG: {siteConfig.contact.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.tiktokHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  TikTok: {siteConfig.contact.tiktokHandle}
                </a>
              </li>
            </ul>

            <div className="mt-4">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-slate-700 bg-slate-800">
                <iframe
                  src={siteConfig.maps.embedUrl}
                  title={siteConfig.maps.iframeTitle}
                  width={400}
                  height={225}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <a
                href={siteConfig.maps.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-[36px] items-center text-xs font-semibold text-emerald-mint underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Buka di Google Maps ({siteConfig.shortAddress})
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 text-xs text-slate-400 sm:flex sm:items-center sm:justify-between">
          <p>&copy; {siteConfig.footer.copyright}</p>
          <p className="mt-2 sm:mt-0">{siteConfig.shortAddress}</p>
        </div>
      </div>
    </footer>
  );
}
