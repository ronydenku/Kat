export interface PortfolioArtwork {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ServiceSection {
  id: string;
  serviceName: string;
  headingLines: [string, string];
  layout: 'single' | 'pair';
  artworks: PortfolioArtwork[];
  description: string;
}

export const SERVICE_SECTIONS: ServiceSection[] = [
  {
    id: 'identidad-de-marca',
    serviceName: 'Diseño de Identidad de Marca',
    headingLines: ['Diseño de Identidad', 'de Marca'],
    layout: 'single',
    artworks: [
      {
        id: 'kat-storefront',
        title: 'KaT · Coffee & Kats',
        category: 'Diseño de Identidad de Marca',
        src: '/assets/portfolio/coffee_kats_storefront.png',
        alt: 'Fachada y letrero de la cafetería KaT Coffee & Kats diseñada por Ronald Bermúdez',
        caption:
          'Propuesta integral de identidad visual y señalética exterior para el café de gatos KaT Coffee & Kats.',
      },
    ],
    description:
      'Diseño sistemas de identidad de marca estratégicos y memorables para empresas que buscan diferenciarse en su mercado. Transformo la esencia de tu negocio en una imagen profesional y coherente que genera confianza, atrae a los clientes ideales y potencia tu crecimiento. Este es el diseño de identidad de mi marca KAT el cual fue un diseño propio con mi identidad propuesta para un cafe de gatos.',
  },
  {
    id: 'empaques-y-packaging',
    serviceName: 'Diseño de Empaques y Packaging',
    headingLines: ['Diseño de Empaques', 'y Packaging'],
    layout: 'pair',
    artworks: [
      {
        id: 'ghostys-mentas',
        title: "Ghosty's Mentas",
        category: 'Diseño de Empaques y Packaging',
        src: '/assets/portfolio/ghostys_mentas.png',
        alt: "Mockup de caja de mentas Ghosty's con ilustración de gato fantasma",
        caption:
          "Diseño de empaque ilustrado para caja de mentas Ghosty's con personaje mascota original y tabla nutricional.",
      },
      {
        id: 'magic-whiskers',
        title: 'Magic Whiskers',
        category: 'Diseño de Empaques y Packaging',
        src: '/assets/portfolio/magic_whiskers.png',
        alt: 'Mockup de caja de cereal Magic Whiskers con gato mago preparando poción',
        caption:
          'Diseño de caja de cereal Magic Whiskers centrado en la creación de mascota ilustrada y composición frontal.',
      },
    ],
    description:
      'Diseño soluciones de empaque y packaging funcionales, atractivas y memorables que elevan el valor percibido de tus productos en el anaquel. Transformo la identidad de tu marca en experiencias físicas tangibles que cautivan al consumidor desde el primer contacto, protegen el producto y comunican una propuesta de valor diferencial. Como primer diseño hice una caja de cerial la cual me centre en hacer la mascota y en el segundo fue un diseño de una caja de chicles.',
  },
  {
    id: 'diseno-editorial',
    serviceName: 'Diseño Editorial',
    headingLines: ['Diseño', 'Editorial'],
    layout: 'pair',
    artworks: [
      {
        id: 'leyenda-mj',
        title: 'Leyenda · Michael Jackson',
        category: 'Diseño Editorial',
        src: '/assets/portfolio/leyenda_magazine.png',
        alt: 'Revista edición especial Leyenda de Michael Jackson con portada, lomo y contraportada',
        caption:
          'Revista edición especial dedicada a Michael Jackson con diseño completo de portada, lomo, contraportada y pendón.',
      },
      {
        id: 'batman-identidad',
        title: 'Batman / Bruce Wayne',
        category: 'Diseño Editorial',
        src: '/assets/portfolio/batman_poster.png',
        alt: 'Póster editorial dividido entre Batman y Bruce Wayne en caja de luz urbana',
        caption:
          'Póster conceptual que explora la dualidad entre Batman y Bruce Wayne mediante composición dividida y contraste cromático.',
      },
    ],
    description:
      'Diseño publicaciones y piezas editoriales con una jerarquía visual clara, equilibrada y atractiva que guía la lectura y atrapa al espectador. Transformo textos e imágenes en composiciones gráficas con ritmo, personalidad y alto impacto estético, cuidando cada detalle tipográfico y de retícula para comunicar historias memorables. En el primer proyecto hice una revista de edicion especial de Michael Jackson haciendo lomo, portada, contraportada y pendon y tambien hice un poster basado en Batman y Bruce Wayne tratando de reflejar la doble identidad.',
  },
];

export const EDUCATION_ITEMS = [
  {
    years: '2025-2026',
    details: 'Dibujo artistico Teoria y Practica del color Diseño de Identidad Corporativa y Marca',
  },
  {
    years: '2026-2027',
    details: 'Diseño de Empaques Diseño de Impresion Diseño Editorial Tipografia y Redaccion',
  },
];

export const SOFTWARE_SKILLS = [
  {
    code: 'Ps',
    name: 'Adobe Photoshop',
    percent: 62,
    bgColor: '#001E36',
    fgColor: '#31A8FF',
  },
  {
    code: 'Pr',
    name: 'Adobe Premiere Pro',
    percent: 24,
    bgColor: '#00005B',
    fgColor: '#9999FF',
  },
  {
    code: 'Ai',
    name: 'Adobe Illustrator',
    percent: 95,
    bgColor: '#330000',
    fgColor: '#FF9A00',
  },
  {
    code: 'Id',
    name: 'Adobe InDesign',
    percent: 30,
    bgColor: '#49021F',
    fgColor: '#E04B6B',
  },
];

export const LANGUAGE_SKILLS = [
  { name: 'Español', filled: 5, level: 'Nativo' },
  { name: 'Ingles', filled: 5, level: 'C1' },
  { name: 'Frances', filled: 2, level: 'A2' },
  { name: 'Portugues', filled: 1, level: 'A1' },
];
