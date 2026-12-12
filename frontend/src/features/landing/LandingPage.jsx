import LandingNav from './LandingNav';
import Hero from './Hero';
import FeatureSection from './FeatureSection';
import AboutSection from './AboutSection';
import FaqSection from './FaqSection';

export default function LandingPage() {
  return (
    <div className="landing">
      <LandingNav />
      <Hero />
      <FeatureSection />
      <AboutSection />
      <FaqSection />
      <footer className="land-foot">SpendWise – your smart finance companion</footer>
    </div>
  );
}
