import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type NavSectionId = 'sobre-mi' | 'servicios' | 'contacto';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
  onPrimaryAction: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'servicios', label: 'Servicios/Proyectos' },
  { id: 'contacto', label: 'Contacto' },
];

export function Navbar({
  activeSection,
  onNavigate,
  onPrimaryAction,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0A0A0C]/90 backdrop-blur-md border-b border-neutral-800/90">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#sobre-mi"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('sobre-mi');
          }}
          className="font-serif text-lg sm:text-xl font-medium tracking-tight text-[#F5F3EE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
        >
          Ronald Bermúdez
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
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
                className={`whitespace-nowrap shrink-0 py-1.5 border-b transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isActive
                    ? 'border-[#C82323] text-[#F5F3EE]'
                    : 'border-transparent text-neutral-400 hover:text-[#F5F3EE] hover:border-neutral-600'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onPrimaryAction();
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold tracking-wide bg-[#F5F3EE] text-[#0A0A0C] rounded-full hover:bg-white active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Pedir ya
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#F5F3EE] hover:bg-neutral-900 focus-visible:outline-2 focus-visible:outline-white"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden bg-[#0F0F12] border-t border-neutral-800 px-5 py-4 flex flex-col gap-1"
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
                className={`py-2.5 px-2 text-base font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#F5F3EE] underline underline-offset-4 decoration-[#C82323]'
                    : 'text-neutral-400 hover:text-[#F5F3EE]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onPrimaryAction();
            }}
            className="sm:hidden mt-2 w-full py-2.5 px-4 text-sm font-semibold bg-[#F5F3EE] text-[#0A0A0C] rounded-full text-center"
          >
            Pedir ya
          </button>
        </nav>
      )}
    </header>
  );
}
