import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { KatHeroMark } from './BrandAssets';
import {
  EDUCATION_ITEMS,
  LANGUAGE_ITEMS,
  SERVICE_SECTIONS,
  TOOL_GROUPS,
  type PortfolioArtwork,
} from '../data/portfolioData';

function ResilientImage({
  src,
  alt,
  className,
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full min-h-[260px] bg-[#141418] border border-neutral-800 flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <span className="font-serif text-xl text-[#F5F3EE]">{fallbackTitle}</span>
        <span className="text-xs text-neutral-400 mt-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function HeroSection({
  onOrderService,
  onExploreServices,
}: {
  onOrderService: (serviceName: string) => void;
  onExploreServices: () => void;
}) {
  return (
    <section
      id="sobre-mi"
      className="bg-[#0A0A0C] text-[#F5F3EE] pt-14 pb-16 sm:pt-20 sm:pb-24 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="text-xs sm:text-sm text-neutral-400 tracking-wide">
                Pereira, Colombia · Identidad de Marca · Editorial · Ilustración
              </p>

              <h1
                className="font-serif font-normal text-4xl sm:text-5xl lg:text-[64px] leading-[1.06] tracking-tight text-[#F5F3EE]"
                style={{ textWrap: 'balance' }}
              >
                Hola, soy{' '}
                <span className="italic text-neutral-200">Ronald Bermúdez</span>.
              </h1>

              <p className="font-sans text-base sm:text-[17px] leading-[1.7] text-neutral-300 max-w-xl">
                Soy diseñador gráfico especializado en identidad de marca
                (Branding), diseño editorial e ilustración. Me dedico a crear
                piezas visuales con intención y criterio estético, abordando cada
                proyecto de manera racional, clara y pragmática.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOrderService('Diseño de Identidad de Marca')}
                className="px-7 py-3 text-sm font-semibold bg-[#F5F3EE] text-[#0A0A0C] rounded-full hover:bg-white active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Pedir ya
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-medium text-neutral-200 border border-neutral-800 rounded-full hover:border-neutral-600 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Ver servicios y proyectos
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Clean Editorial Portrait Card (no arrows) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-neutral-800 bg-[#131316]">
              <ResilientImage
                src="/assets/portfolio/ronald_portrait.png"
                alt="Retrato de Ronald Bermúdez, diseñador gráfico"
                fallbackTitle="Ronald Bermúdez"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-serif text-lg text-white leading-tight">
                    Ronald Bermúdez
                  </p>
                  <p className="text-xs text-neutral-300 mt-0.5">
                    Creador de KaT · Coffee &amp; Kats
                  </p>
                </div>
                <KatHeroMark className="w-16 h-auto shrink-0 opacity-95" />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Discipline Overview Strip */}
        <div className="mt-14 pt-8 border-t border-neutral-800/90 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {SERVICE_SECTIONS.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="group flex items-baseline justify-between gap-4 py-1 text-left focus-visible:outline-2 focus-visible:outline-white rounded"
            >
              <div>
                <span className="text-xs font-medium text-[#C82323] tabular-nums">
                  {sec.index}.
                </span>{' '}
                <span className="font-serif text-lg text-[#F5F3EE] group-hover:underline underline-offset-4">
                  {sec.title}
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

interface ServicesSectionProps {
  onSelectArtwork: (artwork: PortfolioArtwork) => void;
  onOrderService: (serviceName: string) => void;
  onScrollToEducation: () => void;
}

export function ServicesSection({
  onSelectArtwork,
  onOrderService,
  onScrollToEducation,
}: ServicesSectionProps) {
  return (
    <section id="servicios" className="bg-[#0A0A0C] text-[#F5F3EE]">
      {SERVICE_SECTIONS.map((section, index) => (
        <div
          key={section.id}
          id={section.id}
          className="py-16 sm:py-24 px-5 sm:px-8 border-t border-neutral-800/90"
        >
          <div className="max-w-6xl mx-auto">
            {/* Editorial Discipline Header Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 sm:mb-12">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs font-medium text-neutral-400 tracking-wide tabular-nums">
                  {section.index}. Servicio y proyectos
                </p>
                <h2
                  className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-[#F5F3EE]"
                  style={{ textWrap: 'balance' }}
                >
                  {section.title}
                </h2>
                <p className="font-sans text-sm sm:text-base leading-[1.7] text-neutral-300 max-w-2xl">
                  {section.description}
                </p>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onOrderService(section.serviceName)}
                  className="px-7 py-2.5 text-sm font-semibold bg-[#F5F3EE] text-[#0A0A0C] rounded-full hover:bg-white active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Pedir ya
                </button>
              </div>
            </div>

            {/* Project Showcase Grid */}
            {section.layout === 'single' ? (
              <div className="grid grid-cols-1">
                {section.artworks.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => onSelectArtwork(art)}
                    className="group text-left bg-[#121215] border border-neutral-800 hover:border-neutral-600 rounded-2xl overflow-hidden transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    aria-label={`Abrir ficha del proyecto ${art.title}`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                      <div className="md:col-span-7 bg-[#0A0A0C] aspect-[394/346] md:aspect-auto md:max-h-[460px] overflow-hidden">
                        <ResilientImage
                          src={art.src}
                          alt={art.alt}
                          fallbackTitle={art.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-xs text-neutral-400">
                            <span>{art.pieceType}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{art.year}</span>
                          </div>
                          <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F3EE]">
                            {art.title}
                          </h3>
                          <p className="font-sans text-sm leading-relaxed text-neutral-300">
                            {art.caption}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-neutral-800 flex items-center justify-between text-xs font-semibold text-[#F5F3EE]">
                          <span>Ver ficha del proyecto</span>
                          <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {section.artworks.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => onSelectArtwork(art)}
                    className="group flex flex-col text-left bg-[#121215] border border-neutral-800 hover:border-neutral-600 rounded-2xl overflow-hidden transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    aria-label={`Abrir ficha del proyecto ${art.title}`}
                  >
                    <div
                      className={`w-full bg-[#0A0A0C] overflow-hidden ${
                        section.id === 'diseno-editorial'
                          ? 'aspect-[4/4.5] sm:aspect-[250/280]'
                          : 'aspect-[336/290]'
                      }`}
                    >
                      <ResilientImage
                        src={art.src}
                        alt={art.alt}
                        fallbackTitle={art.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs text-neutral-400">
                          <span>{art.pieceType}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{art.year}</span>
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl text-[#F5F3EE]">
                          {art.title}
                        </h3>
                        <p className="font-sans text-sm leading-relaxed text-neutral-300 line-clamp-2">
                          {art.caption}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs font-semibold text-[#F5F3EE]">
                        <span>Ver ficha del proyecto</span>
                        <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Action to jump to Education & Technical Skills */}
            {index === SERVICE_SECTIONS.length - 1 && (
              <div className="flex justify-end mt-12">
                <button
                  type="button"
                  onClick={onScrollToEducation}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-[#F5F3EE] border border-neutral-700 rounded-full hover:border-white hover:bg-neutral-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Educación / Habilidades Técnicas
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}

export function EducationSkillsSection() {
  return (
    <section
      id="educacion"
      className="bg-[#0E0E11] text-[#F5F3EE] py-16 sm:py-24 px-5 sm:px-8 border-t border-neutral-800/90"
    >
      <div className="max-w-6xl mx-auto space-y-14">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium text-neutral-400 tracking-wide">
            Formación y capacidades
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl text-[#F5F3EE] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Educación y Habilidades Técnicas
          </h2>
        </div>

        {/* Clean 3-part Editorial Grid: Educación + Herramientas por uso + Idiomas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Educación + Idiomas */}
          <div className="lg:col-span-5 space-y-10">
            {/* Educación */}
            <div className="space-y-5">
              <h3 className="font-serif text-2xl text-[#F5F3EE] pb-3 border-b border-neutral-800">
                Educación
              </h3>
              <div className="space-y-6">
                {EDUCATION_ITEMS.map((item) => (
                  <div key={item.years} className="space-y-1.5">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-neutral-400 tabular-nums">
                      <span className="text-[#E04B4B]">{item.years}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.focus}</span>
                    </div>
                    <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-neutral-200">
                      {item.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Idiomas (text levels, no dots) */}
            <div className="space-y-5">
              <h3 className="font-serif text-2xl text-[#F5F3EE] pb-3 border-b border-neutral-800">
                Idiomas
              </h3>
              <dl className="divide-y divide-neutral-800/80">
                {LANGUAGE_ITEMS.map((lang) => (
                  <div
                    key={lang.name}
                    className="py-3 flex items-baseline justify-between gap-4"
                  >
                    <dt className="font-sans font-medium text-sm sm:text-base text-[#F5F3EE]">
                      {lang.name}
                    </dt>
                    <dd className="text-right">
                      <span className="font-sans font-semibold text-sm text-neutral-200">
                        {lang.levelText}
                      </span>
                      <span className="block text-xs text-neutral-400">
                        {lang.detail}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Herramientas agrupadas por uso (no percentage bars) */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="font-serif text-2xl text-[#F5F3EE] pb-3 border-b border-neutral-800">
              Herramientas por área de uso
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TOOL_GROUPS.map((item) => (
                <div
                  key={item.code}
                  className="bg-[#141418] border border-neutral-800 rounded-xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-neutral-400">
                        {item.area}
                      </p>
                      <h4 className="font-serif text-xl text-[#F5F3EE]">
                        {item.tool}
                      </h4>
                    </div>
                    <span
                      className="w-10 h-10 rounded-lg bg-[#0A0A0C] border border-neutral-800 flex items-center justify-center font-sans font-bold text-sm shrink-0"
                      style={{ color: item.accentColor }}
                      aria-hidden="true"
                    >
                      {item.code}
                    </span>
                  </div>

                  <p className="font-sans text-sm leading-relaxed text-neutral-300">
                    {item.usage}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
