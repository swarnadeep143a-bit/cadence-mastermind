import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { CursorGlow } from './components/CursorGlow';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { AboutSection } from './components/AboutSection';
import { HowItWorks } from './components/HowItWorks';
import { WhoItIsFor } from './components/WhoItIsFor';
import { Testimonials } from './components/Testimonials';
import { Facilitators } from './components/Facilitators';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { ApplicationModal } from './components/ApplicationModal';

export function App() {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    mode: 'apply' | 'login';
    plan?: string;
  }>({
    isOpen: false,
    mode: 'apply',
  });

  const openModal = (mode: 'apply' | 'login', plan?: string) => {
    setModalState({ isOpen: true, mode, plan });
  };

  return (
    <div className="min-h-screen bg-arch-grid text-[#f2f6f3] relative">
      <CursorGlow />
      <Navbar onOpenModal={(mode) => openModal(mode)} />

      <main>
        <Hero onOpenModal={(mode) => openModal(mode)} />
        <StatsBar />
        <AboutSection />
        <HowItWorks />
        <WhoItIsFor />
        <Testimonials />
        <Facilitators />
        <Pricing onSelectPlan={(plan) => openModal('apply', plan)} />
        <FAQ />
      </main>

      <Footer onOpenModal={(mode) => openModal(mode)} />

      <ApplicationModal
        isOpen={modalState.isOpen}
        mode={modalState.mode}
        selectedPlan={modalState.plan}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}

export default App;
