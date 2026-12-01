import { Hero } from '@/components/sections/Hero';
import { TrustBar } from '@/components/sections/TrustBar';
import { CollectionsShowcase } from '@/components/sections/CollectionsShowcase';
import { CraftProcess } from '@/components/sections/CraftProcess';
import { VideoReel } from '@/components/sections/VideoReel';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { TradeSection } from '@/components/sections/TradeSection';
import { Faq } from '@/components/sections/Faq';
import { CtaBand } from '@/components/sections/CtaBand';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <CollectionsShowcase />
      <CraftProcess />
      <VideoReel limit={4} />
      <AboutPreview />
      <TradeSection />
      <Faq />
      <CtaBand />
    </>
  );
}
