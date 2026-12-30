import { AboutAndQuoteSection } from "@/components/sections/home/AboutAndQuoteSection";
import { ExtracurricularShowcase } from "@/components/sections/home/ExtracurricularShowcase";
import { FourPillarsBar } from "@/components/sections/home/FourPillarsBar";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { LatestNewsSection } from "@/components/sections/home/LatestNewsSection";
import { SpmbBannerActionSection } from "@/components/sections/home/SpmbBannerActionSection";
import { SpmbRegistrationSection } from "@/components/sections/home/SpmbRegistrationSection";
import { ValuesAndVisionSection } from "@/components/sections/home/ValuesAndVisionSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FourPillarsBar />
      <AboutAndQuoteSection />
      <ValuesAndVisionSection />
      <ExtracurricularShowcase />
      <LatestNewsSection />
      <SpmbRegistrationSection />
      <SpmbBannerActionSection />
    </>
  );
}
