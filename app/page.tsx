import {FaqSection} from '@/components/home/faq-section';
import {HeroSection} from '@/components/home/hero-section';
import {HowItWorksSection} from '@/components/home/how-it-works-section';
import {JourneySection} from '@/components/home/journey-section';
import {SafetySection} from '@/components/home/safety-section';
import {TrustStrip} from '@/components/home/trust-strip';
import {SiteFooter} from '@/components/layout/site-footer';
import {SiteHeader} from '@/components/layout/site-header';

export default function Home() {
  return (
    <main id="top" className="overflow-x-clip">
      <SiteHeader />
      <HeroSection />
      <TrustStrip />
      <HowItWorksSection />
      <JourneySection />
      <SafetySection />
      <FaqSection />
      <SiteFooter />
    </main>
  );
}
