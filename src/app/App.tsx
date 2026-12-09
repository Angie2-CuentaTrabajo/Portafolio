import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { HeroSection } from './components/landing/HeroSection';
import { Process } from './components/Process';
import { Projects } from './components/Projects';
import { SiteNav } from './components/SiteNav';
import { Solutions } from './components/Solutions';
import { TargetAudience } from './components/TargetAudience';
import { Technologies } from './components/Technologies';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background">
        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-slate-950"
        >
          Saltar al contenido
        </a>
        <SiteNav />
        <HeroSection />
        <main>
          <Projects />
          <Solutions />
          <About />
          <Technologies />
          <TargetAudience />
          <Process />
          <CTA />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
