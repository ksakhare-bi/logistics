import HeroSection from '@/components/HeroSection';
import MarqueeStripSection from '@/components/MarqueeStripSection';
import SuspendedContainerSection from '@/components/SuspendedContainerSection';
import ServicesSpotlightSection from '@/components/ServicesSpotlightSection';
import TrustBookingSection from '@/components/TrustBookingSection';
import TestimonialsSection from '@/components/TestimonialsSection';

export default function HomePage() {
  return (
    <div className="w-full bg-white">
      <HeroSection />
      <MarqueeStripSection />
      <SuspendedContainerSection />
      <ServicesSpotlightSection />
      <TrustBookingSection />
      <TestimonialsSection />
    </div>
  );
}
