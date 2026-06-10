import { PortfolioItem, ServiceItem, Testimonial, ProcessStep } from './types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Nocturna Guardian',
    category: 'ilustraciones',
    categoryLabel: 'ILUSTRACIÓN',
    imageUrl: '/src/assets/images/hero_anime_girl_1781107013956.png',
    badge: 'ILUSTRACIÓN',
    description: 'Ilustración digital de estilo anime representando a la guardiana nocturna bajo una luna mística. Trabajo de alto contraste y pintado digital detallado.',
    specs: {
      client: 'Nocturna Studio Principal',
      software: 'Clip Studio Paint & Photoshop',
      duration: '18 Horas de trabajo'
    }
  },
  {
    id: 'p5',
    title: 'Mística Amatista',
    category: 'ilustraciones',
    categoryLabel: 'ILUSTRACIÓN',
    imageUrl: '/src/assets/images/purple_gaze_1781109104974.png',
    badge: 'ILUSTRACIÓN / AVATAR',
    description: 'Boceto y render final de un personaje VTuber original con cabello negro profundo, mirada penetrante amatista y un refinado pendiente de cristal flotante.',
    specs: {
      client: 'Sora VTuber (En comisión)',
      software: 'Clip Studio Paint',
      duration: '14 Horas de render'
    }
  },
  {
    id: 'p6',
    title: 'Blonde Cozy Comfort',
    category: 'ilustraciones',
    categoryLabel: 'ILUSTRACIÓN',
    imageUrl: '/src/assets/images/blonde_cozy_1781109116683.png',
    badge: 'ILUSTRACIÓN / AVATAR',
    description: 'Ilustración estilo anime de iluminación cálida suave. Representa una streamer disfrutando de un ambiente relajante con suéter tejido gris.',
    specs: {
      client: 'Hana_Chwan (Lofi Streamer)',
      software: 'Paint Tool SAI & Photoshop',
      duration: '12 Horas de detalle'
    }
  },
  {
    id: 'p7',
    title: 'Pecas de Chocolate',
    category: 'ilustraciones',
    categoryLabel: 'ILUSTRACIÓN',
    imageUrl: '/src/assets/images/brown_freckles_1781109127061.png',
    badge: 'ILUSTRACIÓN / AVATAR',
    description: 'Retrato premium enfocado en micro-detalles faciales, pecas sutiles realistas y peinado bob texturizado. Ideal para marca de avatar streamer casual.',
    specs: {
      client: 'Choco_Mallow (Streamer)',
      software: 'Clip Studio Paint',
      duration: '15 Horas de pintura'
    }
  },
  {
    id: 'p8',
    title: 'Crimson Gothic Rose',
    category: 'ilustraciones',
    categoryLabel: 'ILUSTRACIÓN',
    imageUrl: '/src/assets/images/goth_redhead_1781109138149.png',
    badge: 'ILUSTRACIÓN / AVATAR',
    description: 'Ilustración conceptual de temática gótica cyberpunk con cabello rojo escarlata vibrante, perforaciones de plata, gargantilla de cuero y cruz del templo.',
    specs: {
      client: 'Lilith_Vamp (Kick Partner)',
      software: 'Clip Studio Paint & Photoshop',
      duration: '17 Horas de dibujo'
    }
  },
  {
    id: 'p11',
    title: 'Netweaver Protocol',
    category: 'manga',
    categoryLabel: 'MANGA / B&W',
    imageUrl: '/src/assets/images/manga_cyberpunk_girl_1781109712617.png',
    badge: 'MANGA / ENTINTADO',
    description: 'Ilustración de manga cyberpunk de alto nivel con sombreado de semitono (screentone) y trazado a tinta fina. Detalla una especialista de redes neuronales con visores tácticos.',
    specs: {
      client: 'Project Cyber_JP',
      software: 'Clip Studio Paint Ex',
      duration: '16 Horas de entintado'
    }
  },
  {
    id: 'p12',
    title: 'Filo de Sombra',
    category: 'manga',
    categoryLabel: 'MANGA / B&W',
    imageUrl: '/src/assets/images/manga_samurai_action_1781109728293.png',
    badge: 'DIBUJO DE ACCIÓN',
    description: 'Panel de manga de alta tensión que representa un samurái desenvainando su espada con efectos de velocidad extrema, salpicaduras de tinta tradicionales y sombreado de tramas cruzadas.',
    specs: {
      client: 'Kurenai Manga-shi',
      software: 'Tinta G-Pen / Clip Studio Paint Ex',
      duration: '18 Horas de pluma'
    }
  },
  {
    id: 'p13',
    title: 'Cielo Estrellado',
    category: 'manga',
    categoryLabel: 'MANGA / B&W',
    imageUrl: '/src/assets/images/manga_serene_sky_1781109745132.png',
    badge: 'SPLASH PAGE',
    description: 'Splash page dramática con un personaje contemplando el firmamento con viento tempestuoso. Trabajo enfocado en la textura de nubes realistas y tramas mecánicas clásicas.',
    specs: {
      client: 'Sora-Publishing',
      software: 'Tinta Tradicional y Screentones Digitales',
      duration: '20 Horas de tramas'
    }
  },
  {
    id: 'p14',
    title: 'Círculo Carmesí (B&W)',
    category: 'manga',
    categoryLabel: 'MANGA / B&W',
    imageUrl: '/src/assets/images/manga_gothic_witch_1781109760518.png',
    badge: 'MISTIC MANGA',
    description: 'Ilustración conceptual oscura estilo manga que muestra a una hechicera gótica invocando runas protectoras. Uso extremo de contrastes de blanco y negro puros y trama degradada.',
    specs: {
      client: 'Nocturna Dark Tales',
      software: 'Clip Studio Paint Ex & Photoshop',
      duration: '19 Horas de render'
    }
  },
  {
    id: 'p15',
    title: 'Líneas de Ensueño',
    category: 'manga',
    categoryLabel: 'MANGA / B&W',
    imageUrl: '/src/assets/images/manga_maid_ribbon_1781110454187.png',
    badge: 'MANGA / FINISHED ART',
    description: 'Manga renderizado completo basado en el boceto de la sirvienta de cabello largo y lazo. Se han añadido tramas de tono mecánicas de alta gama (screentones), sombras ricas a tinta y un fondo atmosférico etéreo.',
    specs: {
      client: 'Comisión de Seguidor',
      software: 'Clip Studio Paint Ex',
      duration: '13 Horas de acabado'
    }
  },
  {
    id: 'p2',
    title: 'Twitch Banner Lunaria',
    category: 'banners',
    categoryLabel: 'BANNER / STREAMER',
    imageUrl: '/src/assets/images/banner_lunaria_1781107036459.png',
    badge: 'BANNER / STREAMER',
    description: 'Diseño de cabecera celestial y mística para canales de streaming de Twitch. Integra constelaciones brillantes, colores galácticos y tipografía elegante.',
    specs: {
      client: 'Lunaria_TV (Streamer)',
      software: 'Photoshop & Illustrator',
      duration: '8 Horas de diseño'
    }
  },
  {
    id: 'p3',
    title: 'Gamer Banner Kayu',
    category: 'banners',
    categoryLabel: 'BANNER / STREAMER',
    imageUrl: '/src/assets/images/banner_kayu_1781107045316.png',
    badge: 'BANNER / STREAMER',
    description: 'Cabecera de marca con estilo graffiti moderno y de tono rosado eléctrico para creadores de contenido de acción y shooters de alta intensidad.',
    specs: {
      client: 'iKayu_FPS',
      software: 'Photoshop & After Effects',
      duration: '10 Horas de diseño'
    }
  },
  {
    id: 'p4',
    title: 'Nocturna Emblem',
    category: 'logos',
    categoryLabel: 'LOGO / BRANDING',
    imageUrl: '/src/assets/images/logo_crow_nocturna_1781109324377.png',
    badge: 'LOGO / REMASTER',
    description: 'Logotipo premium de temática gótica con cuervo místico en marco de filigrana detallada. Diseñado para identidad de marca oscura, estudios creativos y canales premium.',
    specs: {
      client: 'Nocturna Studio Co.',
      software: 'Adobe Illustrator',
      duration: '8 Horas de detalles'
    }
  },
  {
    id: 'p9',
    title: 'Dolce Fiore Pastelería',
    category: 'logos',
    categoryLabel: 'LOGO / BRANDING',
    imageUrl: '/src/assets/images/logo_dolce_fiore_1781109339466.png',
    badge: 'LOGO COMERCIAL',
    description: 'Logotipo corporativo refinado para pastelería premium. Integra una deliciosa porción de tarta de fresas, flores silvestres y tipografía script muy elegante.',
    specs: {
      client: 'Dolce Fiore Pastelería',
      software: 'Adobe Illustrator & Photoshop',
      duration: '7 Horas de vectores'
    }
  },
  {
    id: 'p10',
    title: 'Draxion Esports',
    category: 'logos',
    categoryLabel: 'LOGO / BRANDING',
    imageUrl: '/src/assets/images/logo_draxion_esports_1781109354229.png',
    badge: 'LOGO ESPORTS / TEAM',
    description: 'Logotipo gamer para deportes electrónicos del equipo Draxion. Presenta un dragón cibernético intimidante en tonos azul neón brillante y metalizado.',
    specs: {
      client: 'Draxion Esports Team',
      software: 'Adobe Illustrator & Clip Studio Paint',
      duration: '9 Horas de diseño'
    }
  }
];

export const SERVICES_ITEMS: ServiceItem[] = [
  {
    id: 's1',
    title: 'ILUSTRACIONES PERSONALIZADAS',
    description: 'Arte anime y semi-realista para personajes, fanarts y más.',
    priceMin: 35,
    priceLabel: 'DESDE $35 USD',
    features: [
      'Ilustración de personaje (medio cuerpo)',
      'Fondo simple o degradado neón',
      'Alta resolución (300 DPI / UHD)',
      '1 Personajes personalizables',
      'Formatos JPG, PNG transparentes',
      'Hasta 3 revisiones mayores'
    ],
    iconName: 'feather'
  },
  {
    id: 's2',
    title: 'BANNERS PARA STREAMERS',
    description: 'Overlays, panels y diseños profesionales para tu canal.',
    priceMin: 45,
    priceLabel: 'DESDE $45 USD',
    features: [
      'Cabecera para Twitch / YouTube / Twitter',
      'Kit de 5 paneles de perfil integrados',
      'Diseño 100% temático y personalizado',
      'Optimizado para dispositivos móviles y escritorio',
      'Estilos neón / cósmico / cyberpunk',
      'Hasta 2 revisiones mayores'
    ],
    iconName: 'monitor'
  },
  {
    id: 's3',
    title: 'LOGOS Y BRANDING',
    description: 'Identidad visual única para marcas, equipos y creadores.',
    priceMin: 40,
    priceLabel: 'DESDE $40 USD',
    features: [
      'Diseño de logotipo principal',
      'Variante de icono circular para perfiles',
      'Guía básica de paleta de colores neón',
      'Archivos vectoriales (.AI / SVG)',
      'Fondo transparente de alta resolución',
      'Hasta 3 revisiones para afinar detalles'
    ],
    iconName: 'shield'
  },
  {
    id: 's4',
    title: 'DISEÑO COMPLETO',
    description: 'Paquetes completos de branding y material visual.',
    priceMin: 120,
    priceLabel: 'CONSULTAR',
    features: [
      'Todo en uno: Logotipo + Banner + Overlays',
      'Offline Screen & Be Right Back Screens',
      '6 paneles de Twitch incluidos',
      'Licencia Comercial completa de Fábrica',
      'Archivos fuentes finales de Illustrator/Photoshop',
      'Soporte premium posterior a la entrega'
    ],
    iconName: 'diamond'
  }
];

export const WORKFLOW_LABELS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Idea & Briefing',
    description: 'Analizamos tu canal, estilo de juego, colores favoritos, referencias visuales y tus requerimientos para el diseño.',
    duration: 'Día 1'
  },
  {
    stepNumber: '02',
    title: 'Boceto Inicial',
    description: 'Te enviamos la pose preliminar, el concepto tipográfico o el boceto básico para definir la estructura general.',
    duration: 'Día 2-3'
  },
  {
    stepNumber: '03',
    title: 'Feedback & Color',
    description: 'Aplicamos la coloración neón brillante, sombras iniciales y nos envías tus opiniones y modificaciones deseadas.',
    duration: 'Día 4'
  },
  {
    stepNumber: '04',
    title: 'Render & Entrega',
    description: 'Finalizamos los detalles finos, efectos de brillos mágicos y entregamos en formatos optimizados de alta calidad.',
    duration: 'Día 5-6'
  }
];

export const STREAMER_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'AnyaValkyria',
    platform: 'twitch',
    handle: 'twitch.tv/anyavalkyria',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200',
    comment: '¡Quedé súper enamorada de mi diseño de guardiana cósmica de banner! Nocturna entendió todo mi concepto a la primera y el degradado de neón es una locura total.',
    rating: 5,
    tags: ['Ilustración', 'Banner Twitch']
  },
  {
    id: 't2',
    name: 'Kaelen_FPS',
    platform: 'kick',
    handle: 'kick.com/kaelen_fps',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
    comment: 'Trabajo brutal con los paneles y el logo. Sincronización inmejorable del estilo misterioso y excelente trato profesional durante todo el proceso.',
    rating: 5,
    tags: ['Logotipo', 'Paneles Streamer']
  },
  {
    id: 't3',
    name: 'Sora_Chrono',
    platform: 'youtube',
    handle: 'youtube.com/@sorachrono',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200&h=200',
    comment: 'Su arte anime semi-realista catapultó por completo la estética de mi canal de VTubing. La calidad de entrega supera por mucho el precio invertido.',
    rating: 5,
    tags: ['Ilustración Especial', 'VTubing']
  }
];
