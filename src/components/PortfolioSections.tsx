import React, { useState } from 'react';
import {
  AdobeBadge,
  CurvedArrowLeft,
  CurvedArrowRight,
  EducationCupIcon,
  KatHeroMark,
} from './BrandAssets';
import {
  EDUCATION_ITEMS,
  LANGUAGE_SKILLS,
  SERVICE_SECTIONS,
  SOFTWARE_SKILLS,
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
        className={`w-full h-full min-h-[260px] bg-neutral-900 border border-neutral-800 flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <span className="font-serif text-xl text-white">{fallbackTitle}</span>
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

export function HeroSection() {
  return (
    <section
      id="sobre-mi"
      className="bg-black text-white py-12 sm:py-16 md:py-20 px-5 sm:px-8"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-center">
        {/* Left Text Column */}
        <div className="md:col-span-6 space-y-6 sm:space-y-8">
          <h1
            className="font-serif text-5xl sm:text-6xl md:text-[64px] leading-[1.08] tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Hola,
            <br />
            soy Ronald!
          </h1>

          <p className="font-sans font-semibold text-base sm:text-[17px] leading-[1.6] text-white max-w-md tracking-[0.01em]">
            Soy un diseñador grafico especializado en identidad de marca
            (Branding) diseño editorial y tambien soy ilustrador, me dedico a
            esto debido a que me encanta diseñar y todo lo que este relacionado
            con el arte me enfoco en problemas que sean de una manera racionales y
            pragmaticos
          </p>
        </div>

        {/* Right Visual Column: KaT Mark + Curved Arrows + Portrait */}
        <div className="md:col-span-6 flex flex-col items-center">
          <div className="relative w-full max-w-[380px] flex flex-col items-center">
            {/* KaT Brand Mark with Flanking Curved Arrows */}
            <div className="relative w-full flex items-center justify-center mb-3 sm:mb-4">
              <CurvedArrowLeft className="hidden sm:block w-28 md:w-36 h-24 md:h-28 -mr-2 translate-y-8 pointer-events-none" />
              <div className="z-10 py-1">
                <KatHeroMark />
              </div>
              <CurvedArrowRight className="hidden sm:block w-28 md:w-36 h-24 md:h-28 -ml-2 translate-y-8 pointer-events-none" />
            </div>

            {/* Portrait Photo */}
            <div className="w-[270px] sm:w-[310px] md:w-[330px] aspect-square overflow-hidden bg-neutral-900">
              <ResilientImage
                src="/assets/portfolio/ronald_portrait.png"
                alt="Retrato de Ronald Bermúdez, diseñador gráfico"
                fallbackTitle="Ronald Bermúdez"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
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
    <section id="servicios" className="bg-black text-white">
      {SERVICE_SECTIONS.map((section, index) => (
        <div
          key={section.id}
          id={section.id}
          className="py-12 sm:py-16 md:py-20 px-5 sm:px-8 border-t border-neutral-900"
        >
          <div className="max-w-4xl mx-auto">
            {/* Centered 2-line Serif Heading */}
            <h2
              className="font-serif text-3xl sm:text-4xl md:text-[42px] leading-[1.15] text-center text-white mb-6 sm:mb-8"
              style={{ textWrap: 'balance' }}
            >
              {section.headingLines[0]}
              <br />
              {section.headingLines[1]}
            </h2>

            {/* Right-aligned "Pedir Ya" Pill CTA */}
            <div className="flex justify-end mb-6 sm:mb-8">
              <button
                type="button"
                onClick={() => onOrderService(section.serviceName)}
                className="bg-white text-black font-serif text-base sm:text-lg px-9 sm:px-11 py-2 rounded-full hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Pedir Ya
              </button>
            </div>

            {/* Project Media Grid */}
            {section.layout === 'single' ? (
              <div className="flex justify-center mb-8 sm:mb-10">
                {section.artworks.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => onSelectArtwork(art)}
                    className="group relative w-full max-w-[440px] aspect-[394/346] rounded-[38px] overflow-hidden bg-black cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    aria-label={`Ver proyecto: ${art.title}`}
                  >
                    <ResilientImage
                      src={art.src}
                      alt={art.alt}
                      fallbackTitle={art.title}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-10">
                {section.artworks.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => onSelectArtwork(art)}
                    className={`group relative w-full rounded-[38px] overflow-hidden bg-black cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                      section.id === 'diseno-editorial'
                        ? 'aspect-[250/329] max-w-[360px] mx-auto'
                        : 'aspect-[336/311]'
                    }`}
                    aria-label={`Ver proyecto: ${art.title}`}
                  >
                    <ResilientImage
                      src={art.src}
                      alt={art.alt}
                      fallbackTitle={art.title}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Service & Project Narrative */}
            <p className="font-sans font-semibold text-sm sm:text-base leading-[1.6] text-white max-w-3xl mx-auto tracking-[0.01em]">
              {section.description}
            </p>

            {/* Bottom-right Education/Skills button after Diseño Editorial */}
            {index === SERVICE_SECTIONS.length - 1 && (
              <div className="flex justify-end mt-10">
                <button
                  type="button"
                  onClick={onScrollToEducation}
                  className="bg-white text-black font-serif text-sm sm:text-base px-6 py-2 rounded-full hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Educacion/Habilidades Tecnicas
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
      className="bg-black text-white py-14 sm:py-20 px-5 sm:px-8 border-t border-neutral-900"
    >
      <div className="max-w-2xl mx-auto space-y-12 sm:space-y-14">
        {/* Main Section Heading */}
        <h2
          className="font-serif text-3xl sm:text-4xl text-center text-white leading-tight"
          style={{ textWrap: 'balance' }}
        >
          Educacion/Habilidades Tecnicas
        </h2>

        {/* Subsection: Educacion */}
        <div>
          <h3 className="font-serif text-2xl sm:text-[26px] text-center text-white mb-7">
            Educacion
          </h3>
          <div className="space-y-5">
            {EDUCATION_ITEMS.map((item) => (
              <div
                key={item.years}
                className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4"
              >
                <div className="flex items-center gap-2.5 shrink-0">
                  <EducationCupIcon />
                  <span className="font-sans font-bold text-lg sm:text-xl tabular-nums text-white whitespace-nowrap">
                    {item.years}
                  </span>
                </div>
                <p className="font-sans font-semibold text-sm sm:text-[15px] leading-snug text-white pt-0.5">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Subsection: Habilidades de Software */}
        <div>
          <h3
            className="font-serif text-2xl sm:text-[26px] text-center text-white leading-snug mb-8"
            style={{ textWrap: 'balance' }}
          >
            Habilidades de Software
          </h3>
          <div className="space-y-5">
            {SOFTWARE_SKILLS.map((skill) => (
              <div
                key={skill.code}
                className="flex items-center gap-4 sm:gap-6"
                aria-label={`${skill.name}: ${skill.percent}%`}
              >
                <AdobeBadge
                  code={skill.code}
                  bgColor={skill.bgColor}
                  fgColor={skill.fgColor}
                />

                <div className="relative flex-1 h-8 sm:h-9 bg-white rounded-full overflow-hidden flex items-center justify-center">
                  <div
                    className="absolute left-0 top-0 bottom-0 rounded-r-full transition-all duration-500"
                    style={{
                      width: `${skill.percent}%`,
                      backgroundColor: skill.fgColor,
                    }}
                  />
                  <span className="relative z-10 font-sans font-bold text-xs sm:text-sm text-black tabular-nums">
                    {skill.percent}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subsection: Lenguajes */}
        <div>
          <h3 className="font-serif text-2xl sm:text-[26px] text-center text-white mb-8">
            Lenguajes
          </h3>
          <div className="max-w-lg mx-auto space-y-5">
            {LANGUAGE_SKILLS.map((lang) => (
              <div
                key={lang.name}
                className="grid grid-cols-[100px_1fr_70px] sm:grid-cols-[120px_1fr_80px] items-center gap-3 sm:gap-5"
              >
                <span className="font-serif text-lg sm:text-xl text-white">
                  {lang.name}
                </span>

                <div
                  className="flex items-center justify-between gap-2 sm:gap-4 max-w-[230px]"
                  role="img"
                  aria-label={`${lang.name}: nivel ${lang.level} (${lang.filled} de 5)`}
                >
                  {[0, 1, 2, 3, 4].map((dotIndex) => (
                    <span
                      key={dotIndex}
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full shrink-0 ${
                        dotIndex < lang.filled ? 'bg-white' : 'bg-[#555555]'
                      }`}
                    />
                  ))}
                </div>

                <span className="font-sans font-semibold text-base sm:text-lg text-white text-left">
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
