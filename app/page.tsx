
import HeroSection from '@/components/home/HeroSection';
import ExploreSection from '@/components/home/ExploreSection';
import Services from '@/components/home/Services';
import About from '@/components/home/About';
import HowItWorks from '@/components/home/HowItWorks';

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <ExploreSection onExploreClick={() => {}} />
      <Services />
      <About />
      <HowItWorks />
    </>
  );
}
