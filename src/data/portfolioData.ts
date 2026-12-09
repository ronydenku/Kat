export interface PortfolioArtwork {
  id: string;
  title: string;
  category: string;
  pieceType: string;
  deliverables: string;
  year: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ServiceSection {
  id: string;
  index: string;
  serviceName: string;
  title: string;
  layout: 'single' | 'pair';
  artworks: PortfolioArtwork[];
  description: string;
}

export interface ToolGroup {
  area: string;
  tool: string;
  code: string;
  accentColor: string;
  usage: string;
}

export interface LanguageLevel {
  name: string;
  levelText: string;
  detail: string;
}

export const QUICK_SERVICE_OPTIONS = [
  'Diseño de Identidad de Marca',
  'Diseño de Empaques y Packaging',
  'Diseño Editorial',
  'Ilustración',
  'Otro',
] as const;

export const SERVICE_SECTIONS: ServiceSection[] = [
  {
    id: 'identidad-de-marca',
    index: '01',
    serviceName: 'Diseño de Identidad de Marca',
    title: 'Diseño de Identidad de Marca',
    layout: 'single',
    artworks: [
      {
        id: 'kat-storefront',
        title: 'KaT · Coffee & Kats',
        category: 'Diseño de Identidad de Marca',
        pieceType: 'Sistema de identidad visual y fachada',
        deliverables: 'Logotipo, señalética exterior, paleta cromática y aplicaciones',
        year: '2026',
        src: '/assets/portfolio/coffee_kats_storefront.png',
        alt: 'Fachada y letrero de la cafetería KaT Coffee & Kats diseñada por Ronald Bermúdez',
        caption:
          'Propuesta integral de identidad visual y señalética exterior para el café de gatos KaT Coffee & Kats, enfocada en cercanía y coherencia de marca.',
      },
    ],
    description:
      'Diseño sistemas de identidad de marca estratégicos y memorables para empresas que buscan diferenciarse en su mercado. Transformo la esencia de tu negocio en una imagen profesional y coherente que genera confianza, atrae a los clientes ideales y potencia tu crecimiento. Este proyecto presenta la identidad visual propia de KaT Coffee & Kats, concebida para un café temático de gatos.',
  },
  {
    id: 'empaques-y-packaging',
    index: '02',
    serviceName: 'Diseño de Empaques y Packaging',
    title: 'Diseño de Empaques y Packaging',
    layout: 'pair',
    artworks: [
      {
        id: 'ghostys-mentas',
        title: "Ghosty's Mentas",
        category: 'Diseño de Empaques y Packaging',
        pieceType: 'Empaque ilustrado de confitería',
        deliverables: 'Troquel de caja, personaje mascota, tipografía y tabla nutricional',
        year: '2026',
        src: '/assets/portfolio/ghostys_mentas.png',
        alt: "Mockup de caja de mentas Ghosty's con ilustración de gato fantasma",
        caption:
          "Diseño de empaque ilustrado para una línea de mentas y chicles, protagonizado por una mascota original con carácter lúdico y jerarquía limpia.",
      },
      {
        id: 'magic-whiskers',
        title: 'Magic Whiskers',
        category: 'Diseño de Empaques y Packaging',
        pieceType: 'Empaque de cereal con mascota ilustrada',
        deliverables: 'Ilustración de personaje, diseño frontal, lateral y mockup 3D',
        year: '2026',
        src: '/assets/portfolio/magic_whiskers.png',
        alt: 'Mockup de caja de cereal Magic Whiskers con gato mago preparando poción',
        caption:
          'Diseño de caja de cereal centrado en el desarrollo de su mascota ilustrada, narrativa visual en caras laterales y alto impacto en anaquel.',
      },
    ],
    description:
      'Diseño soluciones de empaque y packaging funcionales, atractivas y memorables que elevan el valor percibido de tus productos en el anaquel. Transformo la identidad de tu marca en experiencias físicas tangibles que cautivan al consumidor desde el primer contacto, protegen el producto y comunican una propuesta de valor diferencial.',
  },
  {
    id: 'diseno-editorial',
    index: '03',
    serviceName: 'Diseño Editorial',
    title: 'Diseño Editorial',
    layout: 'pair',
    artworks: [
      {
        id: 'leyenda-mj',
        title: 'Leyenda · Michael Jackson',
        category: 'Diseño Editorial',
        pieceType: 'Revista edición especial',
        deliverables: 'Portada, lomo, contraportada, retícula editorial y pendón',
        year: '2026',
        src: '/assets/portfolio/leyenda_magazine.png',
        alt: 'Revista edición especial Leyenda de Michael Jackson con portada, lomo y contraportada',
        caption:
          'Revista monográfica edición especial dedicada a Michael Jackson, con diseño integral de portada, lomo, contraportada y pieza promocional.',
      },
      {
        id: 'batman-identidad',
        title: 'Batman / Bruce Wayne',
        category: 'Diseño Editorial',
        pieceType: 'Póster editorial conceptual',
        deliverables: 'Composición tipográfica, fotomontaje conceptual y arte final impreso',
        year: '2026',
        src: '/assets/portfolio/batman_poster.png',
        alt: 'Póster editorial dividido entre Batman y Bruce Wayne en caja de luz urbana',
        caption:
          'Póster conceptual que explora la dualidad entre Batman y Bruce Wayne mediante una retícula dividida y alto contraste cromático.',
      },
    ],
    description:
      'Diseño publicaciones y piezas editoriales con una jerarquía visual clara, equilibrada y atractiva que guía la lectura y atrapa al espectador. Transformo textos e imágenes en composiciones gráficas con ritmo, personalidad y alto impacto estético, cuidando cada detalle tipográfico y de retícula para comunicar historias memorables.',
  },
];

export const EDUCATION_ITEMS = [
  {
    years: '2025 – 2026',
    focus: 'Fundamentos e Identidad Visual',
    details:
      'Dibujo artístico · Teoría y práctica del color · Diseño de Identidad Corporativa y Marca',
  },
  {
    years: '2026 – 2027',
    focus: 'Producción Gráfica y Editorial',
    details:
      'Diseño de Empaques · Diseño de Impresión · Diseño Editorial · Tipografía y Redacción',
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    area: 'Ilustración y Sistemas Vectoriales',
    tool: 'Adobe Illustrator',
    code: 'Ai',
    accentColor: '#FF9A00',
    usage: 'Identidad visual, logotipos, troqueles de packaging e ilustración vectorial.',
  },
  {
    area: 'Retoque y Fotomontaje',
    tool: 'Adobe Photoshop',
    code: 'Ps',
    accentColor: '#31A8FF',
    usage: 'Tratamiento fotográfico, composición conceptual y montaje de mockups.',
  },
  {
    area: 'Maquetación y Piezas Impresas',
    tool: 'Adobe InDesign',
    code: 'Id',
    accentColor: '#E04B6B',
    usage: 'Retículas editoriales, revistas, catálogos y preparación de artes para imprenta.',
  },
  {
    area: 'Edición Audiovisual',
    tool: 'Adobe Premiere Pro',
    code: 'Pr',
    accentColor: '#9999FF',
    usage: 'Montaje básico y piezas audiovisuales de apoyo para presentaciones de marca.',
  },
];

export const LANGUAGE_ITEMS: LanguageLevel[] = [
  { name: 'Español', levelText: 'Nativo', detail: 'Lengua materna' },
  { name: 'Inglés', levelText: 'Avanzado · C1', detail: 'Fluido profesional' },
  { name: 'Francés', levelText: 'Básico · A2', detail: 'Comprensión elemental' },
  { name: 'Portugués', levelText: 'Inicial · A1', detail: 'Nociones iniciales' },
];
