import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductIntro } from './components/ProductIntro';
import { ProblemSection } from './components/ProblemSection';
import { HowItWorks } from './components/HowItWorks';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ConversationDemo } from './components/ConversationDemo';
import { DashboardShowcase } from './components/DashboardShowcase';
import { IndustriesSection } from './components/IndustriesSection';
import { BenefitsSection } from './components/BenefitsSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#000000] text-[#FEFDF5]">
        <Navbar onOpenDemo={() => setDemoOpen(true)} />
        <main>
          <Hero onOpenDemo={() => setDemoOpen(true)} />
          <ProductIntro />
          <ProblemSection />
          <HowItWorks />
          <CapabilitiesSection />
          <ConversationDemo />
          <DashboardShowcase />
          <IndustriesSection />
          <BenefitsSection />
          <FinalCTA onOpenDemo={() => setDemoOpen(true)} />
        </main>
        <Footer onOpenDemo={() => setDemoOpen(true)} />
        <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      </div>
    </MotionConfig>
  );
}
