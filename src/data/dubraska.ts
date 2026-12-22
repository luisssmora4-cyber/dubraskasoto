export type Lang = "es" | "en";

export interface ContentCardItem {
  id: string;
  image: string;
  objectPosition?: string;
  es: {
    title: string;
    shortTitle: string;
    description: string;
  };
  en: {
    title: string;
    shortTitle: string;
    description: string;
  };
}

export interface BrandEntry {
  slug: string;
  name: string;
  categoryEs: string;
  categoryEn: string;
  photo: string;
  photoCaptionEs: string;
  photoCaptionEn: string;
  row: 1 | 2 | 3;
  featuredBw?: boolean;
}

export interface PricingEntry {
  id: string;
  featured?: boolean;
  priceNum?: number;
  pricePrefix?: string;
  priceSuffix?: string;
  secondaryPriceNum?: number;
  es: {
    badge: string;
    title: string;
    priceNote: string;
    details: string[];
    ctaLabel: string;
    whatsappMessage: string;
  };
  en: {
    badge: string;
    title: string;
    priceNote: string;
    details: string[];
    ctaLabel: string;
    whatsappMessage: string;
  };
}

export interface PolaItem {
  id: number;
  src: string;
  labelEs: string;
  labelEn: string;
}

export interface EditorialItem {
  id: number;
  src: string;
  labelEs: string;
  labelEn: string;
  category: "Alta Moda" | "Belleza" | "Campañas" | "Editorial" | "Resort";
}

export const ACCESS_CODE = "2027";

export const CONTACT = {
  name: "Dubraska Soto",
  instagramHandle: "@dubraskaso",
  instagramUrl: "https://www.instagram.com/dubraskaso/",
  email: "dubraskasoto30@gmail.com",
  phoneDisplay: "0414-0178906",
  phoneIntl: "+58 414 017 8906",
  whatsappRaw: "584140178906",
  whatsappUrl: (message: string) =>
    `https://wa.me/584140178906?text=${encodeURIComponent(message)}`,
  mailtoUrl: (subject: string, body: string) =>
    `mailto:dubraskasoto30@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
};

export const NAV_ITEMS = [
  { id: "inicio", es: "Inicio", en: "Home", href: "#inicio" },
  { id: "quien-soy", es: "Quién soy", en: "About", href: "#quien-soy" },
  { id: "mi-contenido", es: "Contenido", en: "Content", href: "#mi-contenido" },
  { id: "mis-marcas", es: "Marcas", en: "Brands", href: "#mis-marcas" },
  { id: "mis-medidas", es: "Medidas", en: "Stats", href: "#mis-medidas" },
  { id: "mis-precios", es: "Precios", en: "Rates", href: "#mis-precios" },
  { id: "mis-contactos", es: "Contacto", en: "Contact", href: "#mis-contactos" },
] as const;

export const COPY = {
  es: {
    coverLine1: "DUBRASKA SOTO / MEDIA KIT",
    coverLine2: "DISEÑADORA DE MODA, MODELO Y MÁS...",
    aboutTitleLight: "¿QUIÉN ",
    aboutTitleBold: "SOY?",
    aboutLead: [
      { text: "Soy Dubraska Soto", bold: true },
      { text: ", diseñadora de moda, modelo, creadora de contenido, imagen de marca y actriz; " },
      { text: "actualmente vivo en Caracas", bold: true },
      { text: ", pero " },
      { text: "soy nacida en La Guaira.", bold: true },
      { text: " Mi trabajo vive en el punto exacto donde la " },
      { text: "estética editorial se encuentra con la estrategia comercial:", bold: true },
      { text: " porque hoy en día " },
      { text: "una marca necesita", bold: true },
      { text: " mucho más que una buena presencia frente a la cámara; necesita " },
      { text: "criterio, fondo, voz y capacidad de ejecución. Yo entiendo el diseño, el guion y el propósito real detrás de cada marca.", bold: true },
    ],
    aboutMoreParagraphs: [
      "Mi formación y mirada como diseñadora de moda son el hilo conductor de todo lo que hago. Me permiten analizar las prendas, los textiles, las siluetas y la identidad visual de una marca desde adentro, asegurando que cada producción —ya sea un editorial, un video comercial o un lanzamiento— comunique con coherencia, buen gusto y verdadero sentido estético y elegante. Actualmente, además, canalizo esa visión creativa en el desarrollo de mi propio proyecto de diseño, Duby.",
      "A lo largo de mi carrera he dado imagen a campañas de moda y belleza, he conducido segmentos semanales en pantalla para lotería y he cubierto lanzamientos de alto perfil, desde moda hasta joyería y eventos corporativos, como corresponsal para Ocean Drive. Además, produzco contenido audiovisual de alto impacto para marcas comerciales.",
      "Más allá del resultado visual, quienes trabajan conmigo valoran mis principios de trabajo: la disciplina, la responsabilidad, la puntualidad y la honestidad. Soy una persona resolutiva en set, comprometida con cada detalle y selectiva con los proyectos que acepto, porque prefiero dedicarles toda mi energía, respeto y estándar de calidad. Mi objetivo con cada marca es el mismo: construir una relación de confianza donde el resultado se vea impecable, se sienta auténtico y funcione de verdad.",
    ],
    btnKnowMore: "Conoce más de mí",
    btnPortfolio: "Ver portafolio",
    btnPolas: "Polas",
    btnTapClick: "Dale clic",
    btnGetCode: "Obtener código",
    contentTitleLight: "¿MI ",
    contentTitleBold: "CONTENIDO?",
    contentMarqueeWord: "CONTENIDO",
    contentTapHint: "Toca la foto principal para ampliar el detalle · Elige una tarjeta abajo",
    brandsTitleLight: "MIS ",
    brandsTitleBold: "MARCAS",
    brandsBoxLabel: "Presiona el logo y verás mi trabajo con esa marca...",
    brandsModalSub: "Colaboración oficial · Dubraska Soto",
    measuresPre: "M I S",
    measuresMarqueeWord: "MEDIDAS",
    measuresHint: "Toca cada fotografía para revelar mis medidas",
    measuresTapBadge: "Tocar",
    pricesTitleLight: "MIS ",
    pricesTitleBold: "PRECIOS",
    pricesPrivacyMsg:
      "Por privacidad y cuidado comercial de cada campaña, mis tarifas son confidenciales. Solicita tu código de acceso de 4 dígitos para ver el tarifario oficial.",
    pricesOtpHint: "Ingresa tu código de 4 dígitos",
    pricesOtpError: "Código incorrecto. Solicítalo directo por WhatsApp.",
    pricesOtpSuccess: "¡Código verificado! Abriendo tarifas privadas...",
    pricesPageTitle: "Tarifario Privado 2027",
    pricesPageSub: "Tarifas oficiales de Dubraska Soto · Confidencial para marcas y agencias",
    pricesBack: "Volver al Media Kit",
    pricesConfidential: "CONFIDENCIAL · PROHIBIDA SU DIFUSIÓN",
    pricesLockedTitle: "Acceso Privado Requerido",
    pricesLockedDesc: "Para ver las tarifas oficiales de Dubraska Soto primero debes ingresar tu código de 4 dígitos.",
    contactsTitleLight: "MIS ",
    contactsTitleBold: "CONTACTOS",
    contactsInviteTitle: "¿Creamos tu próxima campaña juntos?",
    contactsInviteDesc:
      "Escríbeme directamente para campañas de moda, belleza, comerciales, UGC, cobertura de eventos o imagen de marca.",
    contactsHireBtn: "Contrátame por WhatsApp",
    polasTitle: "Polas Oficiales",
    polasSub: "Polaroids / Digitals · Luz natural de estudio · 18 fotografías",
    portfolioTitle: "Portafolio Editorial",
    portfolioSub: "Selección curada · Alta moda, belleza, campañas y editorial",
    close: "Cerrar",
    madeBy: "Media Kit por",
  },
  en: {
    coverLine1: "DUBRASKA SOTO / MEDIA KIT",
    coverLine2: "FASHION DESIGNER, MODEL & MORE...",
    aboutTitleLight: "WHO ",
    aboutTitleBold: "AM I?",
    aboutLead: [
      { text: "I am Dubraska Soto", bold: true },
      { text: ", fashion designer, model, content creator, brand ambassador, and actress; " },
      { text: "currently based in Caracas", bold: true },
      { text: ", and " },
      { text: "born in La Guaira.", bold: true },
      { text: " My work lives at the exact intersection where " },
      { text: "editorial aesthetics meet commercial strategy:", bold: true },
      { text: " because today " },
      { text: "a brand needs", bold: true },
      { text: " much more than a great camera presence; it needs " },
      { text: "vision, depth, voice, and execution. I understand design, scripting, and the real purpose behind every brand.", bold: true },
    ],
    aboutMoreParagraphs: [
      "My training and eye as a fashion designer guide everything I do. They allow me to understand garments, textiles, silhouettes, and a brand's visual identity from the inside out—ensuring every production, whether an editorial, commercial film, or launch, communicates with coherence, refined taste, and authentic elegance. I also channel this creative vision into my own fashion brand, Duby.",
      "Throughout my career I have starred in fashion and beauty campaigns, hosted weekly live TV segments for lottery broadcasts, and covered high-profile launches—from fashion to fine jewelry and corporate events—as a correspondent for Ocean Drive, alongside producing high-impact audiovisual content for leading brands.",
      "Beyond visual impact, clients value my work ethic: discipline, responsibility, punctuality, and honesty. I am solution-driven on set, committed to every detail, and selective with the projects I take on so I can devote full energy, respect, and excellence to every collaboration.",
    ],
    btnKnowMore: "Know more about me",
    btnPortfolio: "View portfolio",
    btnPolas: "Digitals / Polas",
    btnTapClick: "Tap here",
    btnGetCode: "Get access code",
    contentTitleLight: "MY ",
    contentTitleBold: "CONTENT?",
    contentMarqueeWord: "CONTENT",
    contentTapHint: "Tap the main photo to expand details · Pick a card below",
    brandsTitleLight: "MY ",
    brandsTitleBold: "BRANDS",
    brandsBoxLabel: "Tap any logo to see my work with that brand...",
    brandsModalSub: "Official collaboration · Dubraska Soto",
    measuresPre: "M Y",
    measuresMarqueeWord: "STATS",
    measuresHint: "Tap each photo to reveal my measurements",
    measuresTapBadge: "Tap",
    pricesTitleLight: "MY ",
    pricesTitleBold: "RATES",
    pricesPrivacyMsg:
      "For commercial privacy, my rates are reserved exclusively for brands and agencies. Request your 4-digit access code to unlock the official rate card.",
    pricesOtpHint: "Enter your 4-digit access code",
    pricesOtpError: "Incorrect code. Request your code via WhatsApp.",
    pricesOtpSuccess: "Verified! Unlocking private rate card...",
    pricesPageTitle: "Private Rate Card 2027",
    pricesPageSub: "Official rates for Dubraska Soto · Confidential for brands & agencies",
    pricesBack: "Back to Media Kit",
    pricesConfidential: "CONFIDENTIAL · PRIVATE USE ONLY",
    pricesLockedTitle: "Private Access Required",
    pricesLockedDesc: "Enter your 4-digit access code in the Rates section to view Dubraska Soto's official rate card.",
    contactsTitleLight: "MY ",
    contactsTitleBold: "CONTACTS",
    contactsInviteTitle: "Ready to create something iconic?",
    contactsInviteDesc:
      "Reach out directly for fashion & beauty campaigns, commercials, UGC production, event coverage, or brand ambassadorships.",
    contactsHireBtn: "Book me on WhatsApp",
    polasTitle: "Official Polas / Digitals",
    polasSub: "Natural studio light · Pure casting digitals · 18 photos",
    portfolioTitle: "Editorial Portfolio",
    portfolioSub: "Curated fashion direction · Haute couture, beauty, campaigns & editorial",
    close: "Close",
    madeBy: "Media Kit by",
  },
} as const;

export const CONTENT_ITEMS: ContentCardItem[] = [
  {
    id: "ugc",
    image: "assets/content/content_01.jpg",
    objectPosition: "50% 20%",
    es: {
      title: "Contenido UGC",
      shortTitle: "UGC",
      description:
        "Videos y fotografías auténticas, pensadas para que las marcas las utilicen directamente en sus redes sociales o campañas de pauta (ads), uniendo naturalidad frente a cámara.",
    },
    en: {
      title: "UGC Content",
      shortTitle: "UGC",
      description:
        "Authentic videos and photography crafted for brands to deploy directly across social channels and paid ads, blending natural charisma with high conversion appeal.",
    },
  },
  {
    id: "actuacion",
    image: "assets/content/content_02.jpg",
    objectPosition: "50% 18%",
    es: {
      title: "Actuación para comerciales y contenido creativo",
      shortTitle: "Actuación",
      description:
        "Interpretación natural y expresiva para spots publicitarios, cápsulas con guion, storytelling de marca y piezas de lifestyle, aportando credibilidad, matiz emocional y dominio escénico frente a la cámara.",
    },
    en: {
      title: "Commercial Acting & Creative Storytelling",
      shortTitle: "Acting",
      description:
        "Expressive, natural performance for TV commercials, scripted brand capsules, storytelling, and lifestyle films—bringing emotional nuance, credibility, and on-camera command.",
    },
  },
  {
    id: "reels",
    image: "assets/content/content_03.jpg",
    objectPosition: "50% 18%",
    es: {
      title: "Reels y videos comerciales (producción integral)",
      shortTitle: "Reels Pro",
      description:
        "Guion, dirección, grabación y edición de piezas dinámicas para lanzamientos de colecciones, campañas estacionales, styling (transiciones de varios outfits) y demostraciones de producto.",
    },
    en: {
      title: "Commercial Reels & Full-Cycle Video",
      shortTitle: "Reels",
      description:
        "End-to-end scripting, creative direction, filming, and editing for collection drops, seasonal campaigns, multi-outfit styling transitions, and high-impact product demos.",
    },
  },
  {
    id: "eventos",
    image: "assets/content/content_04.jpg",
    objectPosition: "50% 16%",
    es: {
      title: "Cobertura de eventos, lanzamientos y alfombra roja",
      shortTitle: "Eventos",
      description:
        "Reportajes ágiles, cápsulas informativas, entrevistas y contenido en tiempo real (stories y recaps) para eventos de moda, joyería, belleza y encuentros corporativos, con experiencia frente al micrófono y en cámara.",
    },
    en: {
      title: "Events, Launches & Red Carpet Coverage",
      shortTitle: "Events",
      description:
        "Dynamic live reporting, interviews, real-time stories, and polished recaps for fashion, jewelry, beauty, and corporate launches with proven microphone and camera fluency.",
    },
  },
  {
    id: "modelo",
    image: "assets/content/content_05.jpg",
    objectPosition: "50% 16%",
    es: {
      title: "Modelo e imagen de marca",
      shortTitle: "Imagen",
      description:
        "Sesiones editoriales y comerciales para catálogos, lookbooks, campañas de temporada y redes sociales, aportando dominio de pose, expresión y lectura de las prendas desde mi formación como diseñadora de moda.",
    },
    en: {
      title: "Model & Brand Ambassadorship",
      shortTitle: "Modeling",
      description:
        "Editorial and commercial shoots for lookbooks, catalogs, seasonal campaigns, and social media—bringing expert posing and deep garment understanding as a fashion designer.",
    },
  },
  {
    id: "tv",
    image: "assets/content/content_06.jpg",
    objectPosition: "50% 16%",
    es: {
      title: "Cápsulas para TV o plataformas digitales",
      shortTitle: "TV & Host",
      description:
        "Presentación de segmentos, sorteos, menciones comerciales y formatos de entretenimiento con dicción clara, soltura natural y presencia escénica.",
    },
    en: {
      title: "TV Hosting & Digital Segments",
      shortTitle: "TV & Host",
      description:
        "Hosting weekly segments, live draws, branded mentions, and entertainment capsules with crisp diction, effortless poise, and natural screen presence.",
    },
  },
];

export const MEASUREMENTS_LEFT = [
  { labelEs: "Cintura", labelEn: "Waist", num: 60, decimals: 0, comma: false },
  { labelEs: "Cadera", labelEn: "Hips", num: 90, decimals: 0, comma: false },
  { labelEs: "Altura", labelEn: "Height", num: 1.7, decimals: 2, comma: true },
] as const;

export const MEASUREMENTS_RIGHT = [
  { labelEs: "Busto", labelEn: "Bust", num: 84, decimals: 0, comma: false },
  { labelEs: "Jean", labelEn: "Jeans", num: 3, decimals: 0, comma: false },
  { labelEs: "Camisa", labelEn: "Top", textValue: "S" },
] as const;

/** 53 marcas reales (3 filas lentas en Mis Marcas + selección top en B&N en Quién Soy) */
export const BRANDS: BrandEntry[] = [
  // Row 1 (18 marcas)
  { slug: "ocean-drive", name: "Ocean Drive", categoryEs: "Editorial & Corresponsalía", categoryEn: "Editorial & Hosting", photo: "assets/portfolio/ed_02.jpg", photoCaptionEs: "Cobertura editorial & alfombra roja · Ocean Drive", photoCaptionEn: "Editorial & red carpet correspondent · Ocean Drive", row: 1, featuredBw: true },
  { slug: "avanti", name: "Avanti", categoryEs: "Moda & Lujo", categoryEn: "Luxury Retail", photo: "assets/portfolio/ed_01.jpg", photoCaptionEs: "Editorial alta moda · Avanti", photoCaptionEn: "High-fashion editorial · Avanti", row: 1, featuredBw: true },
  { slug: "monastery", name: "Monastery", categoryEs: "Moda Couture", categoryEn: "Couture Fashion", photo: "assets/portfolio/ed_29.jpg", photoCaptionEs: "Campaña streetwear de lujo · Monastery", photoCaptionEn: "Luxury streetwear campaign · Monastery", row: 1, featuredBw: true },
  { slug: "mulco-vzla", name: "Mulco Vzla", categoryEs: "Relojería", categoryEn: "Watches", photo: "assets/portfolio/ed_14.jpg", photoCaptionEs: "Campaña oficial de relojería · Mulco Venezuela", photoCaptionEn: "Official timepiece campaign · Mulco Venezuela", row: 1, featuredBw: true },
  { slug: "perfumes-factory", name: "Perfumes Factory", categoryEs: "Fragancias", categoryEn: "Fragrance", photo: "assets/portfolio/ed_19.jpg", photoCaptionEs: "Campaña de fragancias Inspired · Perfumes Factory", photoCaptionEn: "Inspired fragrance campaign · Perfumes Factory", row: 1, featuredBw: true },
  { slug: "honor", name: "Honor", categoryEs: "Tecnología", categoryEn: "Technology", photo: "assets/portfolio/ed_24.jpg", photoCaptionEs: "Campaña digital & lanzamiento · Honor", photoCaptionEn: "Digital launch campaign · Honor", row: 1, featuredBw: true },
  { slug: "rctv", name: "RCTV", categoryEs: "Televisión & Medios", categoryEn: "Television & Media", photo: "assets/content/content_06.jpg", photoCaptionEs: "Conducción y cápsulas en pantalla · RCTV", photoCaptionEn: "On-screen hosting & segments · RCTV", row: 1, featuredBw: true },
  { slug: "tolon-fashion-mall", name: "Tolón Fashion Mall", categoryEs: "Moda & Eventos", categoryEn: "Fashion & Events", photo: "assets/portfolio/ed_03.jpg", photoCaptionEs: "Moda, lanzamientos y alfombra roja · Tolón", photoCaptionEn: "Fashion & red carpet launches · Tolón", row: 1, featuredBw: true },
  { slug: "salome", name: "Salomé", categoryEs: "Maquillaje & Belleza", categoryEn: "Beauty & Makeup", photo: "assets/content/content_03.jpg", photoCaptionEs: "Campaña beauty & tutorial · Salomé", photoCaptionEn: "Beauty & tutorial campaign · Salomé", row: 1, featuredBw: true },
  { slug: "optica-caroni", name: "Óptica Caroní", categoryEs: "Óptica & Eyewear", categoryEn: "Eyewear", photo: "assets/portfolio/ed_17.jpg", photoCaptionEs: "Campaña óptica editorial · Óptica Caroní", photoCaptionEn: "Editorial eyewear campaign · Óptica Caroní", row: 1, featuredBw: true },
  { slug: "balu", name: "Balú", categoryEs: "Moda Comercial", categoryEn: "Commercial Fashion", photo: "assets/portfolio/ed_28.jpg", photoCaptionEs: "Lookbook y campaña de temporada · Balú", photoCaptionEn: "Seasonal lookbook campaign · Balú", row: 1, featuredBw: true },
  { slug: "leona", name: "Leona", categoryEs: "Moda", categoryEn: "Fashion", photo: "assets/portfolio/ed_04.jpg", photoCaptionEs: "Editorial y dirección de moda · Leona", photoCaptionEn: "Fashion editorial · Leona", row: 1 },
  { slug: "naida-hogar", name: "Naida Hogar", categoryEs: "Hogar & Lifestyle", categoryEn: "Home & Lifestyle", photo: "assets/portfolio/ed_30.jpg", photoCaptionEs: "Contenido lifestyle · Naida Hogar", photoCaptionEn: "Lifestyle content · Naida Hogar", row: 1 },
  { slug: "blossom", name: "Blossom", categoryEs: "Belleza Floral", categoryEn: "Floral Beauty", photo: "assets/portfolio/ed_12.jpg", photoCaptionEs: "Editorial beauty · Blossom", photoCaptionEn: "Beauty editorial · Blossom", row: 1 },
  { slug: "ferrara", name: "Ferrara", categoryEs: "Diseño & Arquitectura", categoryEn: "Design & Interior", photo: "assets/portfolio/ed_06.jpg", photoCaptionEs: "Evento y contenido editorial · Ferrara", photoCaptionEn: "Design showcase · Ferrara", row: 1 },
  { slug: "sangria-caraquena", name: "Sangría Caraqueña", categoryEs: "Lifestyle & Bebidas", categoryEn: "Lifestyle & Beverage", photo: "assets/portfolio/ed_26.jpg", photoCaptionEs: "Campaña lifestyle & verano · Sangría Caraqueña", photoCaptionEn: "Summer lifestyle campaign · Sangría Caraqueña", row: 1 },
  { slug: "queso-montesano", name: "Queso Montesano", categoryEs: "Gastronomía", categoryEn: "Food & Lifestyle", photo: "assets/portfolio/ed_30.jpg", photoCaptionEs: "Campaña comercial · Queso Montesano", photoCaptionEn: "Commercial campaign · Queso Montesano", row: 1 },
  { slug: "ds-clinic", name: "DS Clinic", categoryEs: "Estética & Skincare", categoryEn: "Aesthetics & Skincare", photo: "assets/portfolio/ed_10.jpg", photoCaptionEs: "Clean beauty & cuidado facial · DS Clinic", photoCaptionEn: "Clean beauty & skincare · DS Clinic", row: 1 },

  // Row 2 (18 marcas)
  { slug: "frigilux", name: "Frigilux", categoryEs: "Hogar & Electrodomésticos", categoryEn: "Home Appliances", photo: "assets/content/content_06.jpg", photoCaptionEs: "Campaña comercial e imagen · Frigilux", photoCaptionEn: "Commercial brand campaign · Frigilux", row: 2, featuredBw: true },
  { slug: "ar28-toyota", name: "AR28 Toyota", categoryEs: "Automotriz", categoryEn: "Automotive", photo: "assets/content/content_04.jpg", photoCaptionEs: "Lanzamiento y cobertura automotriz · AR28 Toyota", photoCaptionEn: "Automotive launch & coverage · AR28 Toyota", row: 2, featuredBw: true },
  { slug: "novex", name: "Novex", categoryEs: "Cuidado Capilar", categoryEn: "Haircare", photo: "assets/portfolio/ed_11.jpg", photoCaptionEs: "Campaña capilar & brillo · Novex", photoCaptionEn: "Haircare campaign · Novex", row: 2, featuredBw: true },
  { slug: "belvita", name: "Belvita", categoryEs: "Consumo Masivo", categoryEn: "Consumer Brand", photo: "assets/portfolio/ed_30.jpg", photoCaptionEs: "Contenido lifestyle & comercial · Belvita", photoCaptionEn: "Lifestyle & commercial spot · Belvita", row: 2, featuredBw: true },
  { slug: "rori", name: "Rori", categoryEs: "Moda & Sastrería", categoryEn: "Tailoring & Fashion", photo: "assets/portfolio/ed_07.jpg", photoCaptionEs: "Editorial elegancia · Rori", photoCaptionEn: "Elegance editorial · Rori", row: 2, featuredBw: true },
  { slug: "tendencias", name: "Tendencias", categoryEs: "Revista & Moda", categoryEn: "Fashion Magazine", photo: "assets/portfolio/ed_05.jpg", photoCaptionEs: "Editorial de moda · Tendencias", photoCaptionEn: "Fashion editorial · Tendencias", row: 2 },
  { slug: "benmo-motos", name: "Benmo Motos", categoryEs: "Movilidad", categoryEn: "Mobility", photo: "assets/portfolio/ed_25.jpg", photoCaptionEs: "Campaña comercial · Benmo Motos", photoCaptionEn: "Commercial campaign · Benmo Motos", row: 2 },
  { slug: "gina", name: "GINA", categoryEs: "Moda & Retail", categoryEn: "Fashion Retail", photo: "assets/portfolio/ed_22.jpg", photoCaptionEs: "Campaña de temporada · GINA", photoCaptionEn: "Seasonal fashion campaign · GINA", row: 2 },
  { slug: "tramas-brand-shop", name: "Tramas Brand Shop", categoryEs: "Moda & Accesorios", categoryEn: "Fashion & Accessories", photo: "assets/portfolio/ed_23.jpg", photoCaptionEs: "Styling & lookbook · Tramas Brand Shop", photoCaptionEn: "Styling & lookbook · Tramas Brand Shop", row: 2 },
  { slug: "most-wanted", name: "Most Wanted", categoryEs: "Moda Urbana", categoryEn: "Urban Fashion", photo: "assets/portfolio/ed_29.jpg", photoCaptionEs: "Editorial urbano · Most Wanted", photoCaptionEn: "Urban editorial · Most Wanted", row: 2 },
  { slug: "vanity", name: "Vanity", categoryEs: "Belleza & Moda", categoryEn: "Beauty & Fashion", photo: "assets/portfolio/ed_08.jpg", photoCaptionEs: "Editorial glam & beauty · Vanity", photoCaptionEn: "Glam & beauty editorial · Vanity", row: 2 },
  { slug: "kingo", name: "Kingo", categoryEs: "Comercial", categoryEn: "Commercial", photo: "assets/portfolio/ed_28.jpg", photoCaptionEs: "Producción comercial · Kingo", photoCaptionEn: "Commercial production · Kingo", row: 2 },
  { slug: "jadu", name: "JADU", categoryEs: "Moda", categoryEn: "Fashion", photo: "assets/portfolio/ed_04.jpg", photoCaptionEs: "Campaña editorial · JADU", photoCaptionEn: "Editorial campaign · JADU", row: 2 },
  { slug: "jac-autos", name: "JAC Autos", categoryEs: "Automotriz", categoryEn: "Automotive", photo: "assets/content/content_04.jpg", photoCaptionEs: "Presentación y cobertura automotriz · JAC Autos", photoCaptionEn: "Automotive showcase · JAC Autos", row: 2 },
  { slug: "by-angelica-rivera", name: "By Angélica Rivera", categoryEs: "Alta Costura", categoryEn: "Haute Couture", photo: "assets/portfolio/ed_01.jpg", photoCaptionEs: "Editorial alta costura · By Angélica Rivera", photoCaptionEn: "Haute couture editorial · By Angélica Rivera", row: 2 },
  { slug: "space-tour", name: "Space Tour", categoryEs: "Viajes & Experiencias", categoryEn: "Travel & Experiences", photo: "assets/portfolio/ed_27.jpg", photoCaptionEs: "Lifestyle & viajes · Space Tour", photoCaptionEn: "Travel & lifestyle · Space Tour", row: 2 },
  { slug: "tu-evento-vzla", name: "Tu Evento Venezuela", categoryEs: "Eventos & Producción", categoryEn: "Events & Production", photo: "assets/portfolio/ed_02.jpg", photoCaptionEs: "Cobertura de eventos · Tu Evento Venezuela", photoCaptionEn: "Event coverage · Tu Evento Venezuela", row: 2 },
  { slug: "keiko", name: "Keiko", categoryEs: "Moda & Belleza", categoryEn: "Fashion & Beauty", photo: "assets/portfolio/ed_13.jpg", photoCaptionEs: "Editorial beauty · Keiko", photoCaptionEn: "Beauty editorial · Keiko", row: 2 },

  // Row 3 (17 marcas)
  { slug: "alejandria-sunglass", name: "Alejandría Sunglass", categoryEs: "Lentes & Accesorios", categoryEn: "Sunglasses", photo: "assets/portfolio/ed_18.jpg", photoCaptionEs: "Campaña eyewear & estilo · Alejandría Sunglass", photoCaptionEn: "Eyewear campaign · Alejandría Sunglass", row: 3 },
  { slug: "muba-cosmeticos", name: "Muba Cosméticos", categoryEs: "Cosméticos", categoryEn: "Cosmetics", photo: "assets/portfolio/ed_09.jpg", photoCaptionEs: "Campaña makeup editorial · Muba Cosméticos", photoCaptionEn: "Editorial makeup · Muba Cosméticos", row: 3 },
  { slug: "ovejita", name: "Ovejita", categoryEs: "Moda Esencial", categoryEn: "Apparel", photo: "assets/portfolio/ed_28.jpg", photoCaptionEs: "Campaña comercial · Ovejita", photoCaptionEn: "Commercial campaign · Ovejita", row: 3 },
  { slug: "mundo-total", name: "Mundo Total", categoryEs: "Retail & Tiendas", categoryEn: "Retail", photo: "assets/portfolio/ed_22.jpg", photoCaptionEs: "Campaña multi-categoría · Mundo Total", photoCaptionEn: "Multi-category campaign · Mundo Total", row: 3 },
  { slug: "planet-sport", name: "Planet Sport", categoryEs: "Deportivo & Lifestyle", categoryEn: "Sportswear", photo: "assets/portfolio/ed_28.jpg", photoCaptionEs: "Campaña active & sport · Planet Sport", photoCaptionEn: "Activewear campaign · Planet Sport", row: 3 },
  { slug: "gasperini", name: "Gasperini", categoryEs: "Moda & Diseño", categoryEn: "Fashion & Design", photo: "assets/portfolio/ed_03.jpg", photoCaptionEs: "Lookbook editorial · Gasperini", photoCaptionEn: "Editorial lookbook · Gasperini", row: 3 },
  { slug: "sk-vzla", name: "sk.vzla", categoryEs: "Moda & Estilo", categoryEn: "Fashion", photo: "assets/portfolio/ed_24.jpg", photoCaptionEs: "Campaña digital · sk.vzla", photoCaptionEn: "Digital fashion campaign · sk.vzla", row: 3 },
  { slug: "twins", name: "Twins", categoryEs: "Moda", categoryEn: "Fashion", photo: "assets/portfolio/ed_23.jpg", photoCaptionEs: "Campaña moda · Twins", photoCaptionEn: "Fashion campaign · Twins", row: 3 },
  { slug: "consagro", name: "Consagro", categoryEs: "Corporativo", categoryEn: "Corporate", photo: "assets/content/content_06.jpg", photoCaptionEs: "Contenido corporativo · Consagro", photoCaptionEn: "Corporate audiovisual · Consagro", row: 3 },
  { slug: "fru-fru", name: "Fru-Fru", categoryEs: "Moda & Accesorios", categoryEn: "Fashion & Accessories", photo: "assets/portfolio/ed_12.jpg", photoCaptionEs: "Campaña femenina · Fru-Fru", photoCaptionEn: "Feminine style campaign · Fru-Fru", row: 3 },
  { slug: "spa-manos", name: "Spa Manos", categoryEs: "Bienestar & Belleza", categoryEn: "Beauty & Spa", photo: "assets/portfolio/ed_13.jpg", photoCaptionEs: "Beauty & cuidado de manos · Spa Manos", photoCaptionEn: "Beauty & wellness · Spa Manos", row: 3 },
  { slug: "xic-xoc", name: "Xic & Xoc", categoryEs: "Moda & Lifestyle", categoryEn: "Fashion & Lifestyle", photo: "assets/portfolio/ed_25.jpg", photoCaptionEs: "Campaña editorial · Xic & Xoc", photoCaptionEn: "Editorial campaign · Xic & Xoc", row: 3 },
  { slug: "jenaf-studios", name: "Jenaf Studios", categoryEs: "Producción & Estudio", categoryEn: "Studio Production", photo: "assets/portfolio/ed_06.jpg", photoCaptionEs: "Producción editorial · Jenaf Studios", photoCaptionEn: "Studio production · Jenaf Studios", row: 3 },
  { slug: "cc-lider", name: "Centro Comercial Líder", categoryEs: "Eventos & Retail", categoryEn: "Mall & Events", photo: "assets/portfolio/ed_16.jpg", photoCaptionEs: "Cobertura y campañas · C.C. Líder", photoCaptionEn: "Events & campaigns · C.C. Líder", row: 3 },
  { slug: "printer-group-ve", name: "Printer Group VE", categoryEs: "Corporativo & Impresión", categoryEn: "Corporate & Print", photo: "assets/portfolio/ed_17.jpg", photoCaptionEs: "Imagen comercial · Printer Group VE", photoCaptionEn: "Brand campaign · Printer Group VE", row: 3 },
  { slug: "macaracuay-grille", name: "Macaracuay Grille", categoryEs: "Gastronomía", categoryEn: "Dining & Lifestyle", photo: "assets/portfolio/ed_07.jpg", photoCaptionEs: "Experiencia gastronómica · Macaracuay Grille", photoCaptionEn: "Dining experience · Macaracuay Grille", row: 3 },
  { slug: "hiper-licores", name: "Hiper Licores Macaracuay", categoryEs: "Lifestyle & Eventos", categoryEn: "Lifestyle & Events", photo: "assets/portfolio/ed_20.jpg", photoCaptionEs: "Campaña y lanzamientos · Hiper Licores Macaracuay", photoCaptionEn: "Launches & lifestyle · Hiper Licores Macaracuay", row: 3 },
];

/** 10 tarifas reales exactas de Dubraska Soto (0 datos inventados, mensaje WhatsApp distinto por tarjeta) */
export const PRICING_ITEMS: PricingEntry[] = [
  {
    id: "pauta-medio-dia",
    priceNum: 300,
    priceSuffix: "$",
    es: {
      badge: "CAMPAÑA · MEDIO DÍA",
      title: "Pauta campaña medio día",
      priceNote: "300$ (bss€)",
      details: ["Producción de campaña medio día", "Dirección estética y dominio en set", "Pago en divisas o equivalente (bss€)"],
      ctaLabel: "Reservar medio día",
      whatsappMessage:
        "Hola Dubraska, vi tu tarifario privado y me interesa reservar una Pauta de campaña de medio día ($300). ¿Qué fechas tienes disponibles?",
    },
    en: {
      badge: "CAMPAIGN · HALF DAY",
      title: "Half-Day Campaign Shoot",
      priceNote: "$300 (bss€)",
      details: ["Half-day commercial/editorial shoot", "On-set posing & fashion direction", "USD or local equivalent (bss€)"],
      ctaLabel: "Book half-day shoot",
      whatsappMessage:
        "Hi Dubraska, I saw your private rate card and would love to book a Half-Day Campaign Shoot ($300). What dates do you have available?",
    },
  },
  {
    id: "pauta-dia-completo",
    featured: true,
    priceNum: 550,
    priceSuffix: "$",
    es: {
      badge: "CAMPAÑA · DÍA COMPLETO",
      title: "Pauta campaña día completo",
      priceNote: "550$ (bss€)",
      details: ["Jornada completa de producción de marca", "Múltiples looks, fotos y tomas de campaña", "Pago en divisas o equivalente (bss€)"],
      ctaLabel: "Reservar día completo",
      whatsappMessage:
        "Hola Dubraska, vi tu tarifario privado y quiero agendar una Pauta de campaña día completo ($550) para nuestra marca. Conversemos detalles.",
    },
    en: {
      badge: "CAMPAIGN · FULL DAY",
      title: "Full-Day Campaign Shoot",
      priceNote: "$550 (bss€)",
      details: ["Full-day dedicated brand production", "Multiple looks, stills & campaign takes", "USD or local equivalent (bss€)"],
      ctaLabel: "Book full-day shoot",
      whatsappMessage:
        "Hi Dubraska, I saw your private rate card and want to book a Full-Day Campaign Shoot ($550) for our brand. Let's discuss details.",
    },
  },
  {
    id: "grabacion-video",
    priceNum: 120,
    priceSuffix: "$",
    es: {
      badge: "VIDEO · PAQUETE 3+",
      title: "Grabación de video (1 video)",
      priceNote: "120$ · A partir de tres en paquete (bss€)",
      details: ["1 video comercial o UGC en alta calidad", "Aplica a partir de paquete de 3 videos", "Pago en divisas o equivalente (bss€)"],
      ctaLabel: "Cotizar paquete de videos",
      whatsappMessage:
        "Hola Dubraska, me interesa la Grabación de videos ($120 c/u a partir de paquete de 3). Quisiera coordinar nuestra producción audiovisual.",
    },
    en: {
      badge: "VIDEO · 3+ PACK",
      title: "Video Recording (1 Video)",
      priceNote: "$120 · Minimum 3-video pack (bss€)",
      details: ["1 commercial or UGC high-res video", "Available starting from a 3-video bundle", "USD or local equivalent (bss€)"],
      ctaLabel: "Request video pack",
      whatsappMessage:
        "Hi Dubraska, I'm interested in your Video Recording package ($120 per video, 3+ pack). Let's plan our production.",
    },
  },
  {
    id: "reel-compartido",
    featured: true,
    priceNum: 350,
    priceSuffix: "$",
    es: {
      badge: "INSTAGRAM COLLAB",
      title: "Reel compartido con marca",
      priceNote: "350$ (bss€)",
      details: ["Reel producido en colaboración oficial", "Publicado en feed compartido con tu marca", "Pago en divisas o equivalente (bss€)"],
      ctaLabel: "Reservar Reel compartido",
      whatsappMessage:
        "Hola Dubraska, quiero reservar un Reel compartido con nuestra marca ($350) para nuestra próxima campaña.",
    },
    en: {
      badge: "INSTAGRAM COLLAB",
      title: "Brand Collab Reel",
      priceNote: "$350 (bss€)",
      details: ["End-to-end commercial Reel production", "Co-published via Instagram Collab", "USD or local equivalent (bss€)"],
      ctaLabel: "Book Collab Reel",
      whatsappMessage:
        "Hi Dubraska, we'd love to book a Brand Collab Reel ($350) for our upcoming launch.",
    },
  },
  {
    id: "carrusel-fotos",
    priceNum: 250,
    secondaryPriceNum: 300,
    priceSuffix: "$",
    es: {
      badge: "FOTOGRAFÍA · FEED",
      title: "1 Carrusel de fotos",
      priceNote: "250$ · Si se comparte con marca 300$ (bss€)",
      details: ["1 carrusel editorial de fotos: 250$", "Compartido en colaboración con marca: 300$", "Estética cuidada y edición profesional"],
      ctaLabel: "Reservar carrusel",
      whatsappMessage:
        "Hola Dubraska, me interesa contratar 1 Carrusel de fotos ($250 / $300 compartido con marca). ¿Podemos revisar el concepto?",
    },
    en: {
      badge: "EDITORIAL · FEED",
      title: "1 Photo Carousel",
      priceNote: "$250 · $300 if co-published with brand (bss€)",
      details: ["1 curated editorial photo carousel: $250", "Co-published via brand collab: $300", "Editorial styling & crisp retouching"],
      ctaLabel: "Book photo carousel",
      whatsappMessage:
        "Hi Dubraska, I'd like to book 1 Photo Carousel ($250 / $300 collab). Let's align on the concept.",
    },
  },
  {
    id: "solo-historias",
    priceNum: 150,
    priceSuffix: "$",
    es: {
      badge: "STORIES · PACK 3",
      title: "Solo historias (3)",
      priceNote: "150$ (bss€)",
      details: ["Secuencia de 3 historias orgánicas y directas", "Mención de cuenta y enlace a tu marca", "Pago en divisas o equivalente (bss€)"],
      ctaLabel: "Reservar 3 historias",
      whatsappMessage:
        "Hola Dubraska, me gustaría pautar el paquete de Solo historias (3 historias · $150) para promocionar nuestra marca.",
    },
    en: {
      badge: "STORIES · 3-PACK",
      title: "Stories Only (3)",
      priceNote: "$150 (bss€)",
      details: ["3 engaging organic brand stories", "Brand mention & direct link sticker", "USD or local equivalent (bss€)"],
      ctaLabel: "Book 3 stories",
      whatsappMessage:
        "Hi Dubraska, I'd like to book the Stories Only package (3 stories · $150) for our brand.",
    },
  },
  {
    id: "comerciales-videoclips",
    featured: true,
    priceNum: 350,
    secondaryPriceNum: 600,
    priceSuffix: "$",
    es: {
      badge: "ACTUACIÓN · TV & CINE",
      title: "Comerciales y videoclips",
      priceNote: "Media pauta 350$ · Pauta completa 600$ (bss€)",
      details: ["Media pauta de rodaje: 350$", "Pauta completa de rodaje: 600$", "Actuación, dominio escénico y expresividad"],
      ctaLabel: "Cotizar comercial o videoclip",
      whatsappMessage:
        "Hola Dubraska, te escribo para cotizar tu participación en un Comercial / Videoclip (media pauta $350 / completa $600).",
    },
    en: {
      badge: "ACTING · TV & FILM",
      title: "Commercials & Music Videos",
      priceNote: "Half call $350 · Full call $600 (bss€)",
      details: ["Half production call: $350", "Full production call: $600", "Expressive acting & camera mastery"],
      ctaLabel: "Book commercial / video",
      whatsappMessage:
        "Hi Dubraska, we're reaching out to book you for a Commercial / Music Video (half $350 / full $600).",
    },
  },
  {
    id: "cubrir-eventos",
    priceNum: 300,
    priceSuffix: "$",
    es: {
      badge: "HOSTING · 3 HORAS",
      title: "Cubrir eventos (3 horas)",
      priceNote: "300$ (bss€)",
      details: ["Cobertura presencial durante 3 horas", "Entrevistas, cápsulas y contenido en vivo", "Experiencia en moda, joyería y corporativos"],
      ctaLabel: "Reservar cobertura de evento",
      whatsappMessage:
        "Hola Dubraska, queremos contratarte para Cubrir nuestro evento (3 horas · $300). Te comparto la fecha y el lugar.",
    },
    en: {
      badge: "HOSTING · 3 HOURS",
      title: "Event Coverage (3 Hours)",
      priceNote: "$300 (bss€)",
      details: ["3-hour on-site event & launch coverage", "Interviews, recaps & real-time stories", "Fashion, jewelry & corporate hosting"],
      ctaLabel: "Book event coverage",
      whatsappMessage:
        "Hi Dubraska, we'd love to book you for 3-Hour Event Coverage ($300). Here are our date and venue details.",
    },
  },
  {
    id: "imagen-exclusividad",
    es: {
      badge: "EMBAJADURÍA · CONTRATO",
      title: "Imagen de marca con exclusividad",
      priceNote: "Contrato (negociable)",
      details: ["Representación exclusiva de tu marca", "Alcance, duración y entregables por contrato", "Planificación integral a medida"],
      ctaLabel: "Conversar exclusividad",
      whatsappMessage:
        "Hola Dubraska, nos gustaría conversar sobre una propuesta de Imagen de marca con exclusividad bajo contrato.",
    },
    en: {
      badge: "AMBASSADORSHIP · CONTRACT",
      title: "Exclusive Brand Ambassadorship",
      priceNote: "Contract (negotiable)",
      details: ["Dedicated category exclusivity", "Custom scope, term & deliverables", "Tailored long-term brand partnership"],
      ctaLabel: "Discuss exclusivity",
      whatsappMessage:
        "Hi Dubraska, we'd like to discuss an Exclusive Brand Ambassadorship contract with you.",
    },
  },
  {
    id: "propuesta-especial",
    es: {
      badge: "A TU MEDIDA",
      title: "Cliente con propuesta especial",
      priceNote: "Se conversa",
      details: ["Campañas especiales o alianzas creativas", "Presupuestos y formatos personalizados", "Atención directa con Dubraska"],
      ctaLabel: "Enviar propuesta especial",
      whatsappMessage:
        "Hola Dubraska, tengo una propuesta especial de colaboración que me gustaría conversar directamente contigo.",
    },
    en: {
      badge: "BESPOKE",
      title: "Custom / Special Proposal",
      priceNote: "Let's talk",
      details: ["Bespoke campaigns & creative partnerships", "Tailored budgets & deliverables", "Direct conversation with Dubraska"],
      ctaLabel: "Send custom proposal",
      whatsappMessage:
        "Hi Dubraska, I have a custom collaboration proposal I'd love to discuss directly with you.",
    },
  },
];

/** 18 Polas puras de estudio (solo las polas!) */
export const POLAS: PolaItem[] = [
  { id: 1, src: "assets/polas/pola_01.jpg", labelEs: "Rostro Frontal · Luz Natural", labelEn: "Front Headshot · Natural Light" },
  { id: 2, src: "assets/polas/pola_02.jpg", labelEs: "Cuerpo Completo · Frente", labelEn: "Full Body · Front" },
  { id: 3, src: "assets/polas/pola_03.jpg", labelEs: "Perfil Lateral · Estudio", labelEn: "Side Profile · Studio" },
  { id: 4, src: "assets/polas/pola_04.jpg", labelEs: "Plano 3/4 · Body Negro", labelEn: "3/4 Shot · Black Bodysuit" },
  { id: 5, src: "assets/polas/pola_05.jpg", labelEs: "Cuerpo Completo · Look Rosa", labelEn: "Full Body · Blush Top" },
  { id: 6, src: "assets/polas/pola_06.jpg", labelEs: "Close-Up Beauty · Natural", labelEn: "Natural Beauty Close-Up" },
  { id: 7, src: "assets/polas/pola_07.jpg", labelEs: "Cuerpo Completo · Denim", labelEn: "Full Body · Denim" },
  { id: 8, src: "assets/polas/pola_08.jpg", labelEs: "Perfil Espalda · Cuerpo Completo", labelEn: "Back Profile · Full Body" },
  { id: 9, src: "assets/polas/pola_09.jpg", labelEs: "Medio Plano · Cabello Arriba", labelEn: "Waist-Up · Hair Up" },
  { id: 10, src: "assets/polas/pola_10.jpg", labelEs: "Retrato Natural · Frente", labelEn: "Natural Portrait · Front" },
  { id: 11, src: "assets/polas/pola_11.jpg", labelEs: "Plano Medio · Top Rosa", labelEn: "Mid Shot · Blush Top" },
  { id: 12, src: "assets/polas/pola_12.jpg", labelEs: "Plano Americano · Body Negro", labelEn: "Three-Quarter · Black Bodysuit" },
  { id: 13, src: "assets/polas/pola_13.jpg", labelEs: "Cuerpo Completo · Pose Libre", labelEn: "Full Body · Relaxed Pose" },
  { id: 14, src: "assets/polas/pola_14.jpg", labelEs: "Sonrisa Natural · Close-Up", labelEn: "Natural Smile · Close-Up" },
  { id: 15, src: "assets/polas/pola_15.jpg", labelEs: "Detalle Perfil · Natural", labelEn: "Profile Detail · Natural" },
  { id: 16, src: "assets/polas/pola_16.jpg", labelEs: "Ángulo 3/4 · Silueta", labelEn: "3/4 Angle · Silhouette" },
  { id: 17, src: "assets/polas/pola_17.jpg", labelEs: "Cuerpo Completo · Relax", labelEn: "Full Body · Casual" },
  { id: 18, src: "assets/polas/pola_18.jpg", labelEs: "Retrato Suave · Luz Estudio", labelEn: "Soft Portrait · Studio Light" },
];

/** 30 fotografías editoriales curadas para el Portafolio */
export const PORTFOLIO_EDITORIAL: EditorialItem[] = [
  { id: 1, src: "assets/portfolio/ed_01.jpg", labelEs: "Alta Moda · Couture Azul", labelEn: "Haute Couture · Blue Gown", category: "Alta Moda" },
  { id: 2, src: "assets/portfolio/ed_02.jpg", labelEs: "Editorial Blanco · Gala", labelEn: "White Gala Editorial", category: "Alta Moda" },
  { id: 3, src: "assets/portfolio/ed_03.jpg", labelEs: "Vestido Rojo · Editorial", labelEn: "Red Dress Editorial", category: "Alta Moda" },
  { id: 4, src: "assets/portfolio/ed_04.jpg", labelEs: "Silueta Roja · Estudio", labelEn: "Red Silhouette · Studio", category: "Alta Moda" },
  { id: 5, src: "assets/portfolio/ed_05.jpg", labelEs: "Corset Couture · Estudio", labelEn: "Couture Corset · Studio", category: "Alta Moda" },
  { id: 6, src: "assets/portfolio/ed_06.jpg", labelEs: "Guantes de Ópera · Glam", labelEn: "Opera Gloves · Glam", category: "Editorial" },
  { id: 7, src: "assets/portfolio/ed_07.jpg", labelEs: "Noche & Elegancia", labelEn: "Evening Elegance", category: "Editorial" },
  { id: 8, src: "assets/portfolio/ed_08.jpg", labelEs: "Beauty Close-Up · Glam", labelEn: "Glam Beauty Close-Up", category: "Belleza" },
  { id: 9, src: "assets/portfolio/ed_09.jpg", labelEs: "Retrato Beauty · Luz Cálida", labelEn: "Warm Light Beauty", category: "Belleza" },
  { id: 10, src: "assets/portfolio/ed_10.jpg", labelEs: "Estudio Clean Beauty", labelEn: "Clean Beauty Studio", category: "Belleza" },
  { id: 11, src: "assets/portfolio/ed_11.jpg", labelEs: "Glow Natural · Close-Up", labelEn: "Natural Glow Close-Up", category: "Belleza" },
  { id: 12, src: "assets/portfolio/ed_12.jpg", labelEs: "Editorial Floral · Primavera", labelEn: "Spring Floral Beauty", category: "Belleza" },
  { id: 13, src: "assets/portfolio/ed_13.jpg", labelEs: "Beauty Floral · Horizontal", labelEn: "Floral Beauty Landscape", category: "Belleza" },
  { id: 14, src: "assets/portfolio/ed_14.jpg", labelEs: "Campaña Relojería · Mulco", labelEn: "Mulco Timepiece Campaign", category: "Campañas" },
  { id: 15, src: "assets/portfolio/ed_15.jpg", labelEs: "Detalle Relojería · Mulco", labelEn: "Mulco Detail Campaign", category: "Campañas" },
  { id: 16, src: "assets/portfolio/ed_16.jpg", labelEs: "Campaña Relojería · Negro", labelEn: "Black Watch Editorial", category: "Campañas" },
  { id: 17, src: "assets/portfolio/ed_17.jpg", labelEs: "Campaña Óptica · Lentes", labelEn: "Eyewear Campaign", category: "Campañas" },
  { id: 18, src: "assets/portfolio/ed_18.jpg", labelEs: "Editorial Eyewear · Rosa", labelEn: "Pink Eyewear Editorial", category: "Campañas" },
  { id: 19, src: "assets/portfolio/ed_19.jpg", labelEs: "Campaña Fragancia · Inspired", labelEn: "Fragrance Campaign", category: "Campañas" },
  { id: 20, src: "assets/portfolio/ed_20.jpg", labelEs: "Perfumería · Studio Dark", labelEn: "Dark Studio Fragrance", category: "Campañas" },
  { id: 21, src: "assets/portfolio/ed_21.jpg", labelEs: "Campaña Perfume · Elegancia", labelEn: "Perfume Elegance", category: "Campañas" },
  { id: 22, src: "assets/portfolio/ed_22.jpg", labelEs: "Campaña Accesorios · Camel", labelEn: "Camel Handbag Campaign", category: "Campañas" },
  { id: 23, src: "assets/portfolio/ed_23.jpg", labelEs: "Campaña Bolsos · Pastel", labelEn: "Pastel Bag Campaign", category: "Campañas" },
  { id: 24, src: "assets/portfolio/ed_24.jpg", labelEs: "Editorial Red · Actitud", labelEn: "Red Studio Editorial", category: "Editorial" },
  { id: 25, src: "assets/portfolio/ed_25.jpg", labelEs: "Full Look · Fondo Rojo", labelEn: "Full Look · Red Studio", category: "Editorial" },
  { id: 26, src: "assets/portfolio/ed_26.jpg", labelEs: "Swimwear & Resort · Noche", labelEn: "Night Resort Swimwear", category: "Resort" },
  { id: 27, src: "assets/portfolio/ed_27.jpg", labelEs: "Resort Beauty · Piscina", labelEn: "Poolside Resort Beauty", category: "Resort" },
  { id: 28, src: "assets/portfolio/ed_28.jpg", labelEs: "Denim Editorial · Estudio", labelEn: "Studio Denim Editorial", category: "Editorial" },
  { id: 29, src: "assets/portfolio/ed_29.jpg", labelEs: "Streetwear · Campaña Urbana", labelEn: "Urban Streetwear", category: "Campañas" },
  { id: 30, src: "assets/portfolio/ed_30.jpg", labelEs: "Lifestyle · Editorial Casa", labelEn: "Home Lifestyle Editorial", category: "Editorial" },
];
