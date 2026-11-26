import { useSeo } from '../hooks/useSeo';
import Hero from '../sections/Hero/Hero';
import ValueProps from '../sections/ValueProps/ValueProps';
import ProductDemo from '../sections/ProductShowcase/ProductDemo';
import VideoSection from '../sections/VideoSection/VideoSection';
import FeatureShowcase from '../sections/Features/FeatureShowcase';
import ShortcutsSection from '../sections/Shortcuts/ShortcutsSection';
import HowItWorks from '../sections/HowItWorks/HowItWorks';
import UseCases from '../sections/UseCases/UseCases';
import Privacy from '../sections/Privacy/Privacy';
import FinalCTA from '../sections/FinalCTA/FinalCTA';
import { PAGES } from '../data/seo';

export default function Home() {
  useSeo(PAGES['/']);
  return (
    <>
      <Hero />
      <ValueProps />
      <ProductDemo />
      <VideoSection />
      <FeatureShowcase />
      <ShortcutsSection />
      <HowItWorks />
      <UseCases />
      <Privacy />
      <FinalCTA />
    </>
  );
}
