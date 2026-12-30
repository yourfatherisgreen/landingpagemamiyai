import type { Metadata } from "next";
import { PageHeaderBanner } from "@/components/layout/PageHeaderBanner";
import { ReusableSpmbBanner } from "@/components/layout/ReusableSpmbBanner";
import { OrgChartSection } from "@/components/sections/struktur/OrgChartSection";
import { StaffDirectorySection } from "@/components/sections/struktur/StaffDirectorySection";
import { Reveal } from "@/components/ui/Reveal";
import { staffData } from "@/data/staff";

export const metadata: Metadata = {
  title: "Pimpinan & Tenaga Pendidik",
  description:
    "Profil pimpinan sekolah, dewan guru, staf tata usaha, dan bagan struktur organisasi SMAS Mamiyai Al Ittihadiyah Medan.",
};

export default function StrukturOrganisasiPage() {
  const { header, intro } = staffData;

  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel={header.breadcrumbLabel}
        title={header.title}
        subtitle={header.subtitle}
      />

      <section className="bg-paper py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-[58ch]">
              <h2 className="ts-title text-[clamp(1.75rem,3.2vw,2.75rem)] text-ink">
                {intro.headline}
              </h2>
              <p className="mt-5 text-base leading-[1.72] text-ink-muted">
                {intro.body}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <StaffDirectorySection />
      <OrgChartSection />
      <ReusableSpmbBanner />
    </>
  );
}
