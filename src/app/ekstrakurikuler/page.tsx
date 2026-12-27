import type { Metadata } from "next";
import { PageHeaderBanner } from "@/components/layout/PageHeaderBanner";
import { ReusableSpmbBanner } from "@/components/layout/ReusableSpmbBanner";
import { EkskulDirectorySection } from "@/components/sections/ekstrakurikuler/EkskulDirectorySection";
import { EkskulGallerySection } from "@/components/sections/ekstrakurikuler/EkskulGallerySection";
import { EkskulIntroSection } from "@/components/sections/ekstrakurikuler/EkskulIntroSection";
import { extracurricularData } from "@/data/extracurriculars";

export const metadata: Metadata = {
  title: "Ekstrakurikuler",
  description:
    "Kegiatan ekstrakurikuler Pramuka, Futsal, Seni & Tari, dan Drama di SMAS Mamiyai Al Ittihadiyah Medan.",
};

export default function EkstrakurikulerPage() {
  const { header } = extracurricularData;

  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel={header.breadcrumbLabel}
        title={header.title}
        subtitle={header.subtitle}
      />
      <EkskulIntroSection />
      <EkskulDirectorySection />
      <EkskulGallerySection />
      <ReusableSpmbBanner />
    </>
  );
}
