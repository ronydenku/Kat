import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CoffeeKatsHeaderLogo } from './BrandAssets';

export type NavSectionId = 'sobre-mi' | 'servicios' | 'contacto';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'sobre-mi', label: 'SOBRE MI' },
  { id: 'servicios', label: 'SERVICIOS/PROYECTOS' },
  { id: 'contacto', label: 'CONTACTO' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white text-black border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#sobre-mi"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('sobre-mi');
          }}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black rounded"
          aria-label="Inicio — KaT Coffee & Kats"
        >
          <CoffeeKatsHeaderLogo />
        </a>

        {/* Desktop & Tablet Navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden sm:flex items-center justify-end gap-6 md:gap-12 flex-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`font-serif text-base md:text-xl tracking-wide whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                  isActive
                    ? 'border-black text-black'
                    : 'border-transparent text-black/85 hover:text-black hover:border-black/40'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-black hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-black"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="sm:hidden bg-white border-t border-neutral-200 px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`font-serif text-lg py-2.5 px-2 whitespace-nowrap border-l-0 transition-colors ${
                  isActive
                    ? 'underline underline-offset-4 font-medium text-black'
                    : 'text-neutral-800 hover:text-black'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
