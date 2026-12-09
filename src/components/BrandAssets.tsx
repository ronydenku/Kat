import React from 'react';

export function CoffeeKatsHeaderLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 110 96"
        className="w-12 h-11 sm:w-14 sm:h-12 text-black"
        fill="none"
        aria-hidden="true"
      >
        {/* Steam wisps */}
        <path
          d="M42 22C39 16 44 10 41 4"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M57 20C54 14 60 8 56 3"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Cup rim */}
        <path
          d="M25 32C28 28 73 28 76 32"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Cup body */}
        <path
          d="M22 33C20 56 29 73 50 73C71 73 79 56 77 33"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Cup handle */}
        <path
          d="M77 39C91 37 93 58 76 58"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M77 44C85 43 86 53 77 53"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Saucer swoosh */}
        <path
          d="M22 76C34 83 68 83 80 73"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M34 83C47 86 63 85 74 80"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* KaT inside cup */}
        <g fill="currentColor">
          {/* K */}
          <path d="M31 44H36V50L42 44H47L40 51L47 59H42L36 53V59H31V44Z" />
          {/* a */}
          <path d="M47 49.5C47 47 49.5 46 52.5 46C55.5 46 57.5 47.2 57.5 49.8V59H53.5V57.5C52.6 58.6 51.3 59.2 49.8 59.2C47.5 59.2 46.2 57.8 46.2 55.8C46.2 53.5 48.2 52.3 51.8 52H53.5V51.2C53.5 50.1 52.8 49.5 51.5 49.5C50.3 49.5 49.5 50 49.2 50.8L47 49.5ZM53.5 54.4H52C50.4 54.6 49.8 55.1 49.8 55.9C49.8 56.7 50.4 57.2 51.4 57.2C52.7 57.2 53.5 56.2 53.5 54.9V54.4Z" />
          {/* T */}
          <path d="M58 43H71V47H66.5V59H62V47H58V43Z" />
          {/* Tiny cat ears peeking at bottom of a/T */}
          <path d="M53.5 60L55 56.5L57 59H59.5L61.5 56.5L63 60C63 62 61 63.5 58.2 63.5C55.5 63.5 53.5 62 53.5 60Z" />
        </g>
        <circle cx="56.5" cy="60.4" r="0.8" fill="white" />
        <circle cx="60" cy="60.4" r="0.8" fill="white" />
      </svg>
      <span className="font-serif text-[8px] sm:text-[9px] tracking-[0.14em] text-black leading-none -mt-1">
        COFFEE &amp; KATS
      </span>
    </div>
  );
}

export function KatHeroMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 86"
      className={`w-28 sm:w-32 h-auto text-white ${className}`}
      fill="none"
      aria-label="KaT logo"
    >
      {/* K */}
      <path
        d="M12 16L30 14L33 40L52 14L72 15L49 44L74 74L52 75L34 50L36 74L18 76L12 16Z"
        fill="currentColor"
      />
      {/* a */}
      <path
        d="M72 36C75 27 86 24 97 26C108 28 113 36 112 48L110 73L95 73L95 66C90 71 84 74 77 73C68 72 63 65 64 56C65 46 75 41 90 41H95V39C95 35 92 33 87 33C82 33 78 35 76 38L72 36ZM95 50H90C82 50 78 52 78 56C78 60 81 62 86 62C91 62 95 58 95 52V50Z"
        fill="currentColor"
      />
      {/* T */}
      <path
        d="M114 14L170 10L171 27L151 28L153 73L135 74L133 29L114 31L114 14Z"
        fill="currentColor"
      />
      {/* Cute cat face cutout/silhouette peeking between a and T */}
      <path
        d="M92 67L96 55L102 62H112L118 55L122 67C123 73 116 78 107 78C98 78 91 73 92 67Z"
        fill="currentColor"
        stroke="#000000"
        strokeWidth="2.5"
      />
      <circle cx="101.5" cy="68.5" r="2.2" fill="#000000" />
      <circle cx="112.5" cy="68.5" r="2.2" fill="#000000" />
      <path d="M105.5 72L107 73.5L108.5 72" stroke="#000000" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CurvedArrowLeft({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 140" className={className} fill="none" aria-hidden="true">
      <path
        d="M172 18C105 8 32 45 28 118"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M15 106L29 128L41 107L15 106Z" fill="white" />
    </svg>
  );
}

export function CurvedArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 140" className={className} fill="none" aria-hidden="true">
      <path
        d="M8 18C88 8 158 45 160 116"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M144 106L158 128L171 106L144 106Z" fill="white" />
    </svg>
  );
}

export function EducationCupIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 36" className={`w-7 h-7 shrink-0 ${className}`} fill="none" aria-hidden="true">
      {/* Dark cat peeking */}
      <path
        d="M11 15L12 7L16.5 11H22.5L27 7L28 15H11Z"
        fill="#3B2314"
      />
      <circle cx="16.5" cy="13.5" r="1.1" fill="#F5F0D8" />
      <circle cx="22.5" cy="13.5" r="1.1" fill="#F5F0D8" />
      {/* Cream cup */}
      <path
        d="M7 15H32C32 24 27 29 19.5 29C12 29 7 24 7 15Z"
        fill="#F4F0D6"
      />
      {/* Cup handle */}
      <path
        d="M31.5 17C36 17 36 24 30.5 24"
        stroke="#F4F0D6"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Paws */}
      <ellipse cx="14.5" cy="17.5" rx="2" ry="3.2" fill="#3B2314" />
      <ellipse cx="24" cy="17.5" rx="2" ry="3.2" fill="#3B2314" />
      {/* Saucer shadow */}
      <ellipse cx="22" cy="31" rx="11" ry="2" fill="#7D6B52" opacity="0.65" />
    </svg>
  );
}

export function ContactCatIllustration({ className = '' }: { className?: string }) {
  return (
    <div
      className={`w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-white flex items-center justify-center shadow-sm ${className}`}
    >
      <svg viewBox="0 0 220 200" className="w-40 h-36 sm:w-44 sm:h-40" fill="none" aria-hidden="true">
        {/* Cup shadow on floor */}
        <ellipse cx="136" cy="158" rx="64" ry="9" fill="#000000" />
        {/* Cup handle */}
        <path
          d="M149 90C173 88 175 130 144 132"
          stroke="#000000"
          strokeWidth="3.2"
          fill="#FAF8DF"
        />
        <path
          d="M150 98C164 97 165 122 147 123"
          stroke="#000000"
          strokeWidth="2.5"
          fill="#FFFFFF"
        />
        {/* Cup body */}
        <path
          d="M42 78C42 135 66 158 100 158C134 158 156 135 156 78Z"
          fill="#FAF8DF"
          stroke="#000000"
          strokeWidth="3"
        />
        {/* Cup rim */}
        <ellipse
          cx="99"
          cy="78"
          rx="57"
          ry="11"
          fill="#FAF8DF"
          stroke="#000000"
          strokeWidth="3"
        />
        {/* Cat head peeking */}
        <path
          d="M66 78C66 58 72 48 72 34L86 48C94 46 105 46 113 48L127 34C127 48 133 58 133 78C121 82 110 83 99 83C88 83 77 82 66 78Z"
          fill="#000000"
        />
        {/* Cat paws hanging over rim */}
        <path
          d="M74 79C72 95 75 103 82 103C88 103 90 94 88 81Z"
          fill="#000000"
        />
        <path
          d="M111 81C109 94 111 103 117 103C124 103 127 95 125 79Z"
          fill="#000000"
        />
        {/* Heart on cup */}
        <path
          d="M99 138C99 138 78 125 78 111C78 103 85 98 92 102C95.5 104 98 107.5 99 110C100 107.5 102.5 104 106 102C113 98 120 103 120 111C120 125 99 138 99 138Z"
          fill="#000000"
        />
      </svg>
    </div>
  );
}

export function AdobeBadge({
  code,
  bgColor,
  fgColor,
}: {
  code: string;
  bgColor: string;
  fgColor: string;
}) {
  return (
    <div
      className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center shrink-0 select-none shadow-sm"
      style={{ backgroundColor: bgColor }}
      aria-label={`Adobe ${code}`}
    >
      <span
        className="font-sans font-bold text-xl sm:text-2xl tracking-tight leading-none"
        style={{ color: fgColor }}
      >
        {code}
      </span>
    </div>
  );
}

export function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 2.5C6.75 2.5 2.5 6.65 2.5 11.75C2.5 13.55 3.03 15.23 3.95 16.65L2.7 21.15L7.35 19.93C8.73 20.68 10.31 21.1 12 21.1C17.25 21.1 21.5 16.95 21.5 11.85C21.5 6.75 17.25 2.5 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 8.4C8.85 7.85 8.55 7.85 8.25 7.85C7.95 7.85 7.6 7.95 7.35 8.25C7.05 8.6 6.3 9.3 6.3 10.75C6.3 12.2 7.35 13.6 7.5 13.8C7.65 14 9.55 17.05 12.55 18.2C14.7 19.05 15.3 18.95 15.85 18.85C16.6 18.7 17.6 18.05 17.85 17.3C18.1 16.55 18.1 15.95 18.02 15.8C17.95 15.68 17.75 15.6 17.45 15.45C17.15 15.3 15.7 14.58 15.42 14.48C15.15 14.38 14.95 14.33 14.75 14.63C14.55 14.93 13.98 15.6 13.8 15.8C13.62 16 13.45 16.02 13.15 15.88C12.85 15.73 11.88 15.4 10.75 14.4C9.85 13.6 9.25 12.62 9.08 12.32C8.9 12.02 9.06 11.85 9.22 11.7C9.36 11.55 9.52 11.33 9.68 11.15C9.84 10.97 9.88 10.82 9.98 10.62C10.08 10.42 10.02 10.25 9.95 10.1C9.88 9.95 9.35 8.95 9.1 8.4Z"
        fill="currentColor"
      />
    </svg>
  );
}
