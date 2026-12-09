import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { PortfolioArtwork } from '../data/portfolioData';

interface LightboxModalProps {
  artwork: PortfolioArtwork | null;
  onClose: () => void;
  onOrderService: (serviceLabel: string) => void;
}

export function LightboxModal({
  artwork,
  onClose,
  onOrderService,
}: LightboxModalProps) {
  useEffect(() => {
    if (!artwork) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [artwork, onClose]);

  if (!artwork) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#121215] border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ficha del proyecto"
          className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-[#0A0A0C]/90 border border-neutral-700 text-[#F5F3EE] flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Project Visual */}
        <div className="md:col-span-7 bg-[#0A0A0C] flex items-center justify-center p-5 sm:p-7 max-h-[52vh] md:max-h-[78vh]">
          <img
            src={artwork.src}
            alt={artwork.alt}
            referrerPolicy="no-referrer"
            className="max-h-[44vh] md:max-h-[64vh] w-auto object-contain rounded-xl"
          />
        </div>

        {/* Project Spec Sheet + Pedir ya CTA */}
        <div className="md:col-span-5 p-6 sm:p-7 border-t md:border-t-0 md:border-l border-neutral-800 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400 pr-8">
              <span>{artwork.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{artwork.year}</span>
            </div>

            <h3
              id="lightbox-title"
              className="font-serif text-2xl sm:text-3xl text-[#F5F3EE] leading-tight"
            >
              {artwork.title}
            </h3>

            <p className="font-sans text-sm leading-relaxed text-neutral-300">
              {artwork.caption}
            </p>

            <dl className="pt-4 border-t border-neutral-800 space-y-3 text-xs font-sans">
              <div>
                <dt className="text-neutral-400">Tipo de pieza</dt>
                <dd className="text-[#F5F3EE] font-medium mt-0.5 text-sm">
                  {artwork.pieceType}
                </dd>
              </div>
              <div>
                <dt className="text-neutral-400">Entregables clave</dt>
                <dd className="text-[#F5F3EE] font-medium mt-0.5 leading-relaxed text-sm">
                  {artwork.deliverables}
                </dd>
              </div>
            </dl>
          </div>

          <div className="pt-4 border-t border-neutral-800 flex items-center justify-between gap-3">
            <span className="text-xs text-neutral-400">
              ¿Te interesa una pieza similar?
            </span>
            <button
              type="button"
              onClick={() => {
                const serviceWithProject = `${artwork.category} — ${artwork.title}`;
                onClose();
                onOrderService(serviceWithProject);
              }}
              className="bg-[#F5F3EE] text-[#0A0A0C] font-sans font-semibold text-sm px-6 py-2.5 rounded-full hover:bg-white active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Pedir ya
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
