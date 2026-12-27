import type { Metadata } from "next";
import { PageHeaderBanner } from "@/components/layout/PageHeaderBanner";
import { ReusableSpmbBanner } from "@/components/layout/ReusableSpmbBanner";
import { AchievementsDirectorySection } from "@/components/sections/prestasi/AchievementsDirectorySection";
import { HighlightAchievementCard } from "@/components/sections/prestasi/HighlightAchievementCard";
import { TestimonialsSection } from "@/components/sections/prestasi/TestimonialsSection";
import { achievementsData } from "@/data/achievements";

export const metadata: Metadata = {
  title: "Prestasi & Jejak Siswa",
  description:
    "Catatan capaian akademik termasuk nilai TKA terbaik, pembinaan karakter, serta minat dan bakat siswa SMAS Mamiyai Al Ittihadiyah Medan.",
};

export default function PrestasiPage() {
  const { header } = achievementsData;

  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel={header.breadcrumbLabel}
        title={header.title}
        subtitle={header.subtitle}
      />
      <HighlightAchievementCard />
      <AchievementsDirectorySection />
      <TestimonialsSection />
      <ReusableSpmbBanner />
    </>
  );
}
