import { useEffect, useState } from 'react';
import {
  ContactSection,
  Footer,
  type ServiceSelection,
} from './components/ContactAndFooter';
import { LightboxModal } from './components/LightboxModal';
import { Navbar, type NavSectionId } from './components/Navbar';
import {
  EducationSkillsSection,
  HeroSection,
  ServicesSection,
} from './components/PortfolioSections';
import type { PortfolioArtwork } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('sobre-mi');
  const [selectedArtwork, setSelectedArtwork] = useState<PortfolioArtwork | null>(null);
  const [serviceSelection, setServiceSelection] = useState<ServiceSelection | null>(null);

  useEffect(() => {
    const sections: { id: string; navId: NavSectionId }[] = [
      { id: 'sobre-mi', navId: 'sobre-mi' },
      { id: 'servicios', navId: 'servicios' },
      { id: 'educacion', navId: 'servicios' },
      { id: 'contacto', navId: 'contacto' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = sections.find((s) => s.id === entry.target.id);
            if (match) {
              setActiveSection(match.navId);
            }
          }
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.01,
      }
    );

    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (id: NavSectionId) => {
    setActiveSection(id);
    scrollToElement(id);
  };

  const handleOrderService = (serviceName: string) => {
    setServiceSelection((prev) => ({
      label: serviceName,
      seq: (prev?.seq ?? 0) + 1,
    }));
    setActiveSection('contacto');
    scrollToElement('contacto');
    window.setTimeout(() => {
      document.getElementById('contact-nombre')?.focus();
    }, 450);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0C] text-[#F5F3EE]">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onPrimaryAction={() => handleNavigate('contacto')}
      />

      <main className="flex-1">
        <HeroSection
          onOrderService={handleOrderService}
          onExploreServices={() => handleNavigate('servicios')}
        />
        <ServicesSection
          onSelectArtwork={setSelectedArtwork}
          onOrderService={handleOrderService}
          onScrollToEducation={() => scrollToElement('educacion')}
        />
        <EducationSkillsSection />
        <ContactSection
          serviceSelection={serviceSelection}
          onClearSelectedService={() => setServiceSelection(null)}
        />
      </main>

      <Footer />

      <LightboxModal
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
        onOrderService={handleOrderService}
      />
    </div>
  );
}
