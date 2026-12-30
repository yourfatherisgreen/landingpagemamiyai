import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { homeData } from "@/data/home";
import { siteConfig } from "@/data/site";

export function SpmbBannerActionSection() {
  const { spmbSection } = homeData;
  const { contact, brochurePdfHref } = siteConfig;

  return (
    <section className="border-t border-[var(--rule)] bg-paper-alt py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Piece-8: Official uncropped 2:1 banner + direct action beside terms */}
        <Reveal>
          <figure className="overflow-hidden rounded-xl border border-[var(--rule)] bg-white shadow-[0_12px_30px_-14px_rgba(10,54,41,0.16)]">
            <div className="relative aspect-[2/1] w-full bg-gold-wash">
              <Image
                src="/images/hero_banner.png"
                alt="Banner resmi SPMB SMAS Mamiyai Al Ittihadiyah Medan Tahun Ajaran 2027-2028"
                fill
                sizes="(max-width: 1280px) 100vw, 1216px"
                className="object-contain"
              />
            </div>
          </figure>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-xl border border-[var(--rule)] bg-white p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="ts-title text-[clamp(1.6rem,2.8vw,2.35rem)] text-ink">
                Konsultasi Pendaftaran & Unduh Brosur Resmi
              </h2>
              <p className="mt-3 max-w-[56ch] text-sm leading-[1.68] text-ink-muted sm:text-base">
                Datang langsung ke {siteConfig.address} atau hubungi panitia SPMB terlebih dahulu melalui WhatsApp.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ts-button"
                >
                  <span>{spmbSection.whatsappCtaLabel}</span>
                </a>

                <a
                  href={brochurePdfHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ts-button ts-button-forest"
                >
                  <span>{spmbSection.brochureCtaLabel}</span>
                </a>


              </div>
            </div>


          </div>
        </Reveal>
      </div>
    </section>
  );
}
