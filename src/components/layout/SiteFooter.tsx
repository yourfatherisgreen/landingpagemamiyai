import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-[#D7E6DF]">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 lg:grid-cols-12 lg:gap-8">
          {/* Kolom 1: Identitas Sekolah */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-paper p-1.5">
                <Image
                  src={siteConfig.logoSrc}
                  alt="Logo SMAS Mamiyai Al Ittihadiyah Medan"
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
              </span>
              <div>
                <h2 className="text-base font-semibold tracking-[-0.01em] text-ivory">
                  {siteConfig.name}
                </h2>
                <p className="text-xs text-mint">{siteConfig.accreditation}</p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-[1.7] text-[#D7E6DF]">
              {siteConfig.footer.description}
            </p>

            <div className="mt-6 border-t border-white/10 pt-5 text-sm text-[#D7E6DF]">
              <p>{siteConfig.address}</p>
            </div>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.06em] text-ivory">
              Halaman Sekolah
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {siteConfig.footer.quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center text-[#D7E6DF] underline-offset-4 transition-colors hover:text-gold hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Kontak & Embed Google Maps */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.06em] text-ivory">
              Kontak Panitia & Lokasi
            </h3>
            <ul className="mt-4 space-y-1.5 text-sm text-[#D7E6DF]">
              <li>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-gold hover:underline"
                >
                  WA: {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-gold hover:underline"
                >
                  Instagram: {siteConfig.contact.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.tiktokHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-gold hover:underline"
                >
                  TikTok: {siteConfig.contact.tiktokHandle}
                </a>
              </li>
            </ul>

            <div className="mt-5">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/15 bg-forest">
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
                className="mt-2.5 inline-flex min-h-[36px] items-center text-xs font-semibold text-gold underline-offset-4 transition-colors hover:text-ivory hover:underline"
              >
                Buka di Google Maps ({siteConfig.shortAddress})
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 text-xs text-mint/80 sm:flex sm:items-center sm:justify-between">
          <p>&copy; {siteConfig.footer.copyright}</p>
          <p className="mt-2 sm:mt-0">{siteConfig.shortAddress}</p>
        </div>
      </div>
    </footer>
  );
}
