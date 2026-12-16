export type ProjectCategory = 'Todos' | 'Residencial' | 'Comercial' | 'Desarrollo e Inversión';

export interface ProjectGallerySlide {
  id: string;
  label: string;
  caption: string;
  image?: string;
  blueprintVariant?: 'calypso' | 'ficus' | 'majagua' | 'puresmile' | 'olmo' | 'cabopulmo';
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  location: string;
  year: string;
  area: string;
  featured?: boolean;
  image?: string;
  blueprintVariant: 'calypso' | 'ficus' | 'majagua' | 'puresmile' | 'olmo' | 'cabopulmo';
  challenge: string;
  achievement: string;
  quoteService: string;
  specs: { label: string; value: string }[];
  gallery: ProjectGallerySlide[];
}

export interface BajaHub {
  id: string;
  name: string;
  regionTag: string;
  coordinates: { x: number; y: number };
  summary: string;
  engineeringFocus: string;
  typologies: string[];
  highlightStat: string;
}

export const COMPANY_INFO = {
  brand: 'CPlanning',
  fullBrand: 'CPlanning Construction & Business',
  ceo: 'Ing. Eric Castillo',
  founded: '2017',
  address: 'Blvd. Forjadores entre Oaxaca y Nayarit, Local 08, Planta Alta, C.P. 23079, La Paz, Baja California Sur, México.',
  whatsappPhone: '+52 1 612 868 5194',
  whatsappHref: 'https://wa.me/5216128685194',
  officePhones: ['+52 612 124 3296', '+52 612 131 3918'],
  emailProjects: 'cplanningCB@gmail.com',
  emailCareers: 'CPlanning.rh@gmail.com',
  website: 'https://www.cplanning.com.mx',
  heroImage: '/src/assets/images/calypso_hero_bg_1797454244769.jpg',
  teamImage: '/src/assets/images/cplanning_team_with_crew_1797455631802.jpg',
  bajaCoastImage: '/src/assets/images/baja_california_sur_coast_1797454246917.jpg',
  logoImage: '/assets/aistudio/LOGO_5ec30fea.png',
};

export const SERVICE_PILLARS = [
  {
    number: '01',
    title: 'Diseño Arquitectónico e Ingeniería de Valor',
    description:
      'Desarrollamos proyectos funcionales para casa habitación, condominios y espacios comerciales con modelado 3D, recorridos virtuales 360° y optimización estructural desde el anteproyecto.',
  },
  {
    number: '02',
    title: 'Construcción, Urbanización y Obra Civil',
    description:
      'Ejecutamos obras con estricto apego a presupuesto, calendario programado y normas de calidad adaptadas al clima costero y desértico de Baja California Sur.',
  },
  {
    number: '03',
    title: 'Consultoría y Negocios Inmobiliarios',
    description:
      'Consolidamos proyectos de inversión llave en mano mediante análisis de rentabilidad, números generadores, precios unitarios y planes de negocio inmobiliario.',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'calypso',
    title: 'Condominios Calypso',
    subtitle: 'Desarrollo condominal frente al Mar de Cortés en alianza con Echelon Capital',
    category: 'Desarrollo e Inversión',
    location: 'La Ventana, B.C.S.',
    year: '2024',
    area: '2,450 m²',
    featured: true,
    image: '/src/assets/images/calypso_hero_bg_1797454244769.jpg',
    blueprintVariant: 'calypso',
    challenge:
      'Ejecutar un complejo condominal de múltiples niveles en zona costera de viento intenso y alta salinidad, integrando alberca infinita, terrazas panorámicas y amenidades con fogateros sin comprometer los tiempos de entrega.',
    achievement:
      'Consolidación de un desarrollo emblemático en La Ventana con acabados marinos de larga durabilidad, orientación solar optimizada y sólido retorno de inversión turística.',
    quoteService: 'Consultoría y Plan de Inversión',
    specs: [
      { label: 'Superficie', value: '2,450 m²' },
      { label: 'Esquema', value: 'Llave en Mano' },
      { label: 'Alianza', value: 'Echelon Capital' },
      { label: 'Entorno', value: 'Frente Costero' },
    ],
    gallery: [
      {
        id: 'calypso-1',
        label: 'Vista General del Complejo',
        caption: 'Volumetría escalonada con terrazas abiertas, alberca infinita y orientación hacia el Mar de Cortés.',
        image: '/src/assets/images/calypso_hero_bg_1797454244769.jpg',
      },
      {
        id: 'calypso-2',
        label: 'Emplazamiento y Criterio Estructural',
        caption: 'Esquema de implantación en pendiente costera con protección eólica y control térmico pasivo.',
        blueprintVariant: 'calypso',
      },
    ],
  },
  {
    id: 'casa-ficus',
    title: 'Casa Ficus · Proyecto Tabachines',
    subtitle: 'Vivienda residencial contemporánea con crecimiento modular proyectado',
    category: 'Residencial',
    location: 'La Paz, B.C.S.',
    year: '2023',
    area: '70 m² / Lote 160 m²',
    image: '/src/assets/images/portfolio_casa_ficus_1797454245426.jpg',
    blueprintVariant: 'ficus',
    challenge:
      'Aprovechar al máximo un terreno urbano de 160 m² con una construcción inicial de 70 m², logrando sensación de amplitud, ventilación cruzada y confort térmico frente al verano paceño.',
    achievement:
      'Entrega de un prototipo residencial de 2 recámaras con materiales térmicos, celosías de sombra y preparación estructural para futura ampliación familiar con presupuesto optimizado.',
    quoteService: 'Construcción Residencial',
    specs: [
      { label: 'Construcción', value: '70 m²' },
      { label: 'Terreno', value: '160 m²' },
      { label: 'Programa', value: '2 Recámaras' },
      { label: 'Conjunto', value: 'Tabachines' },
    ],
    gallery: [
      {
        id: 'ficus-1',
        label: 'Fachada y Patio Sombreado',
        caption: 'Integración de concreto aparente, piedra regional y celosías de madera para mitigar la radiación solar.',
        image: '/src/assets/images/portfolio_casa_ficus_1797454245426.jpg',
      },
      {
        id: 'ficus-2',
        label: 'Esquema de Crecimiento Modular',
        caption: 'Zonificación de planta baja y núcleo de servicios diseñado para crecimiento sin demoliciones.',
        blueprintVariant: 'ficus',
      },
    ],
  },
  {
    id: 'majagua',
    title: 'Restaurante Majagua',
    subtitle: 'Adecuación y edificación gastronómica de alto flujo en el malecón de La Paz',
    category: 'Comercial',
    location: 'La Paz, B.C.S.',
    year: '2023',
    area: '380 m²',
    image: '/src/assets/images/portfolio_majagua_restaurante_1797454243940.jpg',
    blueprintVariant: 'majagua',
    challenge:
      'Construir y adecuar un restaurante de concepto abierto con cocina industrial de alta demanda, barra artesanal e instalaciones hidrosanitarias complejas dentro de un calendario comercial estricto.',
    achievement:
      'Apertura en tiempo récord bajo modalidad llave en mano, combinando plafones de madera, concreto pulido y terraza hacia la bahía con operación eficiente desde el primer día.',
    quoteService: 'Obra Comercial / Clínica / Restaurante',
    specs: [
      { label: 'Superficie', value: '380 m²' },
      { label: 'Programa', value: 'Salón + Terraza' },
      { label: 'Instalaciones', value: 'Cocina Industrial' },
      { label: 'Entrega', value: 'Llave en Mano' },
    ],
    gallery: [
      {
        id: 'majagua-1',
        label: 'Salón Principal y Terraza Costera',
        caption: 'Transición fluida entre barra de piedra natural, plafón de madera cálida y terraza frente al mar.',
        image: '/src/assets/images/portfolio_majagua_restaurante_1797454243940.jpg',
      },
      {
        id: 'majagua-2',
        label: 'Flujos Operativos y Comensales',
        caption: 'Distribución técnica que separa circulaciones de servicio y cocina del ambiente del comensal.',
        blueprintVariant: 'majagua',
      },
    ],
  },
  {
    id: 'pure-smile',
    title: 'Clínica Dental Pure Smile',
    subtitle: 'Arquitectura médica especializada y adecuación clínica en San José del Cabo',
    category: 'Comercial',
    location: 'San José del Cabo, B.C.S.',
    year: '2023',
    area: '210 m²',
    image: '/src/assets/images/portfolio_pure_smile_1797454246959.jpg',
    blueprintVariant: 'puresmile',
    challenge:
      'Adecuar un espacio comercial para albergar consultorios dentales de especialidad cumpliendo normativas sanitarias, líneas ocultas de aire comprimido, succión y aislamiento acústico.',
    achievement:
      'Clínica terminada con acabados en mármol travertino, cancelería acústica templada sin marco e iluminación arquitectónica lineal que eleva la percepción de confianza del paciente.',
    quoteService: 'Obra Comercial / Clínica / Restaurante',
    specs: [
      { label: 'Superficie', value: '210 m²' },
      { label: 'Especialidad', value: 'Infraestructura Médica' },
      { label: 'Acústica', value: 'Aislamiento Total' },
      { label: 'Ubicación', value: 'San José del Cabo' },
    ],
    gallery: [
      {
        id: 'puresmile-1',
        label: 'Recepción y Cubículos Clínicos',
        caption: 'Travertino natural, duela cálida e iluminación indirecta diseñada para generar calma clínica.',
        image: '/src/assets/images/portfolio_pure_smile_1797454246959.jpg',
      },
      {
        id: 'puresmile-2',
        label: 'Ingeniería de Instalaciones Ocultas',
        caption: 'Canalización médica bajo losa para vacío, aire grado clínico y redes eléctricas reguladas.',
        blueprintVariant: 'puresmile',
      },
    ],
  },
  {
    id: 'casa-olmo-2',
    title: 'Casa Olmo 2 · Modelo de Inversión',
    subtitle: 'Residencia unifamiliar en lote esquina orientada a rentabilidad patrimonial',
    category: 'Desarrollo e Inversión',
    location: 'La Paz, B.C.S.',
    year: '2024',
    area: '100 m²',
    blueprintVariant: 'olmo',
    challenge:
      'Diseñar una vivienda de 3 recámaras y 2.5 baños en lote de esquina que equilibrara estética contemporánea, durabilidad y un costo paramétrico atractivo para inversionistas inmobiliarios.',
    achievement:
      'Estandarización de catálogo de conceptos y precios unitarios que aceleró la comercialización y aseguró márgenes predecibles en proyectos de inversión y crowdfunding inmobiliario.',
    quoteService: 'Consultoría y Plan de Inversión',
    specs: [
      { label: 'Construcción', value: '100 m²' },
      { label: 'Programa', value: '3 Rec · 2.5 Baños' },
      { label: 'Tipología', value: 'Lote en Esquina' },
      { label: 'Enfoque', value: 'Retorno Patrimonial' },
    ],
    gallery: [
      {
        id: 'olmo-1',
        label: 'Alzado y Zonificación Casa Olmo 2',
        caption: 'Planta optimizada en dos niveles con doble frente aprovechado y área social continua.',
        blueprintVariant: 'olmo',
      },
    ],
  },
  {
    id: 'reino-cabo-pulmo',
    title: 'Reino Bici Studio & Casa Cabo Pulmo',
    subtitle: 'Infraestructura deportiva especializada y residencia sustentable en Cabo del Este',
    category: 'Residencial',
    location: 'La Paz & Cabo Pulmo, B.C.S.',
    year: '2022',
    area: '460 m² acumulados',
    blueprintVariant: 'cabopulmo',
    challenge:
      'Resolver dos extremos técnicos: climatización y demanda eléctrica de alta capacidad para un estudio de ciclismo indoor, y construcción sustentable en zona natural remota en Cabo Pulmo.',
    achievement:
      'Ejecución de espacios con alta eficiencia energética, ventilación pasiva y logística de obra controlada en sitios de acceso complejo sin alterar el entorno ecológico.',
    quoteService: 'Construcción Residencial',
    specs: [
      { label: 'Alcance', value: 'Deportivo + Residencial' },
      { label: 'Sistemas', value: 'Eficiencia Energética' },
      { label: 'Logística', value: 'Zona Costera Remota' },
      { label: 'Cobertura', value: 'La Paz / Los Cabos' },
    ],
    gallery: [
      {
        id: 'cabopulmo-1',
        label: 'Diagrama Estructural y Climatización',
        caption: 'Integración de carga solar pasiva, cubiertas aisladas y logística de suministro en Cabo del Este.',
        blueprintVariant: 'cabopulmo',
      },
    ],
  },
];

export const BAJA_HUBS: BajaHub[] = [
  {
    id: 'la-paz',
    name: 'La Paz',
    regionTag: 'Sede Central · Oficina Matriz',
    coordinates: { x: 43, y: 42 },
    summary:
      'Centro operativo de CPlanning desde 2017. Coordinamos dirección de obra, ingeniería de costos, diseño arquitectónico y desarrollo habitacional como Proyecto Tabachines y Restaurante Majagua.',
    engineeringFocus:
      'Control térmico ante temperaturas extremas, cimentación en suelos aluviales y diseño bioclimático orientado a brisas dominantes.',
    typologies: ['Residencial Urbano', 'Comercial y Gastronómico', 'Urbanización'],
    highlightStat: 'Sede Matriz · Blvd. Forjadores',
  },
  {
    id: 'el-sargento',
    name: 'El Sargento & La Ventana',
    regionTag: 'Corredor Mar de Cortés',
    coordinates: { x: 54, y: 46 },
    summary:
      'Zona estratégica de desarrollos turísticos y condominales como Condominios Calypso. Diseñamos para maximizar vistas al mar e integrar amenidades exteriores.',
    engineeringFocus:
      'Resistencia estructural a vientos estacionales fuertes, protección contra corrosión salina y cimentación en terrenos con pendiente.',
    typologies: ['Condominios Costeros', 'Villas Vacacionales', 'Proyectos de Inversión'],
    highlightStat: 'Proyecto Insignia · Calypso',
  },
  {
    id: 'todos-santos',
    name: 'Todos Santos',
    regionTag: 'Corredor Pacífico',
    coordinates: { x: 38, y: 61 },
    summary:
      'Arquitectura residencial boutique y hospitalidad de baja densidad que dialoga con el paisaje agrícola, el desierto costero y la brisa del Océano Pacífico.',
    engineeringFocus:
      'Integración de piedra natural, concreto aparente, carpintería regional y soluciones autónomas de agua y energía.',
    typologies: ['Casas Boutique', 'Hospitalidad Ecológica', 'Estudios Creativos'],
    highlightStat: 'Diseño Orgánico · Pacífico',
  },
  {
    id: 'los-barriles',
    name: 'Los Barriles',
    regionTag: 'Cabo del Este',
    coordinates: { x: 64, y: 65 },
    summary:
      'Desarrollo de residencias frente al mar y complejos de descanso para mercado nacional e internacional con supervisión directa desde nuestra matriz.',
    engineeringFocus:
      'Logística programada de materiales, cubiertas térmicas aisladas y carpintería tratada para clima costero.',
    typologies: ['Residencias Frente al Mar', 'Casas de Descanso', 'Remodelación Integral'],
    highlightStat: 'Gestión Remota Controlada',
  },
  {
    id: 'los-cabos',
    name: 'Los Cabos',
    regionTag: 'San José del Cabo & Cabo San Lucas',
    coordinates: { x: 57, y: 88 },
    summary:
      'Ejecución de obra comercial de alto estándar, clínicas especializadas como Pure Smile San José y residencias premium con estricto apego normativo.',
    engineeringFocus:
      'Normatividad comercial y médica, ingeniería de valor en acabados de lujo y coordinación rigurosa de subcontratistas.',
    typologies: ['Clínicas y Oficinas', 'Residencial Premium', 'Consultoría Inmobiliaria'],
    highlightStat: 'Obra Comercial y Residencial',
  },
];
