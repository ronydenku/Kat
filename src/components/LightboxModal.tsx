import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { PortfolioArtwork } from '../data/portfolioData';

interface LightboxModalProps {
  artwork: PortfolioArtwork | null;
  onClose: () => void;
  onOrderService: (serviceName: string) => void;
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
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full bg-neutral-950 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vista ampliada"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-neutral-200 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-black flex items-center justify-center p-4 sm:p-6 max-h-[68vh]">
          <img
            src={artwork.src}
            alt={artwork.alt}
            referrerPolicy="no-referrer"
            className="max-h-[60vh] w-auto object-contain rounded-2xl"
          />
        </div>

        <div className="px-6 py-5 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-neutral-400 mb-1">{artwork.category}</p>
            <h3 id="lightbox-title" className="font-serif text-2xl text-white">
              {artwork.title}
            </h3>
            <p className="text-sm text-neutral-300 mt-1 max-w-xl leading-relaxed">
              {artwork.caption}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const category = artwork.category;
              onClose();
              onOrderService(category);
            }}
            className="bg-white text-black font-serif text-base px-6 py-2.5 rounded-full hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
          >
            Pedir Ya
          </button>
        </div>
      </div>
    </div>
  );
}
