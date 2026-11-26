export type CatalogCategory =
  | 'todos'
  | 'tickets-nacionales'
  | 'tickets-internacionales'
  | 'servicios';

export type RouteScope = 'nacional' | 'internacional';

export interface SponsorAirline {
  id: string;
  name: string;
  coverage: string;
  badge: string;
  description: string;
}

export interface RoutePreview {
  id: string;
  scope: RouteScope;
  originCode: string;
  originCity: string;
  destinationCode: string;
  destinationCity: string;
  duration: string;
  frequency: string;
  launchPrice: number;
  regularPrice: number;
  cabin: string;
  flightCode: string;
  airlineName: string;
  dateLabel: string;
}

export interface BenefitItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconKey: 'sustainability' | 'craft' | 'punctuality' | 'priority';
}

export interface CatalogOffering {
  id: string;
  category: Exclude<CatalogCategory, 'todos'>;
  categoryLabel: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  priceUnit: string;
  isPerLeg?: boolean;
  highlightNote?: string;
  destinations?: string[];
  defaultRouteId?: string;
  features: string[];
  ctaLabel: string;
}

export interface LaunchMetric {
  value: string;
  label: string;
  detail: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export function formatCOP(amount: number): string {
  return `$${amount.toLocaleString('es-CO')}`;
}

export const NAV_LINKS = [
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Lanzamiento', href: '#producto-destacado' },
  { label: 'Tickets y Servicios', href: '#catalogo' },
  { label: 'Sobre Avioqen', href: '#nosotros' },
  { label: 'Reservar', href: '#conversion' },
];

export const SPONSOR_AIRLINES: SponsorAirline[] = [
  {
    id: 'avianca',
    name: 'Avianca',
    coverage: 'Nacional e Internacional',
    badge: 'Aerolínea Patrocinadora',
    description: 'Cobertura líder en Colombia y conexiones directas hacia América y Europa.',
  },
  {
    id: 'latam',
    name: 'LATAM Airlines',
    coverage: 'Nacional e Internacional',
    badge: 'Aerolínea Patrocinadora',
    description: 'Frecuencias diarias nacionales, Suramérica, Caribe y Estados Unidos.',
  },
  {
    id: 'wingo',
    name: 'Wingo',
    coverage: 'Nacional y Turismo Caribe',
    badge: 'Aerolínea Patrocinadora',
    description: 'Rutas prácticas en Colombia y destinos de playa como Cancún y Punta Cana.',
  },
  {
    id: 'iberia',
    name: 'Iberia',
    coverage: 'Internacional · Europa',
    badge: 'Aerolínea Patrocinadora',
    description: 'Vuelos de largo alcance hacia Madrid, París, Roma y principales capitales europeas.',
  },
];

export const INAUGURAL_ROUTES: RoutePreview[] = [
  // Rutas Nacionales (Colombia)
  {
    id: 'bog-ctg',
    scope: 'nacional',
    originCode: 'BOG',
    originCity: 'Bogotá',
    destinationCode: 'CTG',
    destinationCity: 'Cartagena',
    duration: '1h 30m · Directo',
    frequency: 'Reserva nacional · 14 Dic 2026',
    launchPrice: 249000,
    regularPrice: 340000,
    cabin: 'Tarifa Esencial',
    flightCode: 'AV 9542',
    airlineName: 'Avianca',
    dateLabel: '14 DIC 2026 · 09:30',
  },
  {
    id: 'mde-adz',
    scope: 'nacional',
    originCode: 'MDE',
    originCity: 'Medellín',
    destinationCode: 'ADZ',
    destinationCity: 'San Andrés',
    duration: '1h 55m · Directo',
    frequency: 'Reserva nacional · 18 Dic 2026',
    launchPrice: 319000,
    regularPrice: 430000,
    cabin: 'Tarifa Flexible',
    flightCode: 'LA 4118',
    airlineName: 'LATAM Airlines',
    dateLabel: '18 DIC 2026 · 11:15',
  },
  {
    id: 'clo-smr',
    scope: 'nacional',
    originCode: 'CLO',
    originCity: 'Cali',
    destinationCode: 'SMR',
    destinationCity: 'Santa Marta',
    duration: '1h 35m · Directo',
    frequency: 'Reserva nacional · 20 Dic 2026',
    launchPrice: 229000,
    regularPrice: 310000,
    cabin: 'Tarifa Esencial',
    flightCode: 'P5 7206',
    airlineName: 'Wingo',
    dateLabel: '20 DIC 2026 · 15:40',
  },
  // Destinos Internacionales de Turismo
  {
    id: 'bog-cun',
    scope: 'internacional',
    originCode: 'BOG',
    originCity: 'Bogotá',
    destinationCode: 'CUN',
    destinationCity: 'Cancún',
    duration: '3h 40m · Directo',
    frequency: 'Turismo internacional · 22 Dic 2026',
    launchPrice: 1290000,
    regularPrice: 1690000,
    cabin: 'Tarifa Turística',
    flightCode: 'P5 7502',
    airlineName: 'Wingo',
    dateLabel: '22 DIC 2026 · 07:45',
  },
  {
    id: 'bog-mad',
    scope: 'internacional',
    originCode: 'BOG',
    originCity: 'Bogotá',
    destinationCode: 'MAD',
    destinationCity: 'Madrid',
    duration: '9h 45m · Directo',
    frequency: 'Turismo internacional · 26 Dic 2026',
    launchPrice: 2890000,
    regularPrice: 3650000,
    cabin: 'Tarifa Turística Plus',
    flightCode: 'IB 6586',
    airlineName: 'Iberia',
    dateLabel: '26 DIC 2026 · 21:30',
  },
  {
    id: 'bog-mia',
    scope: 'internacional',
    originCode: 'BOG',
    originCity: 'Bogotá',
    destinationCode: 'MIA',
    destinationCity: 'Miami',
    duration: '3h 45m · Directo',
    frequency: 'Turismo internacional · 28 Dic 2026',
    launchPrice: 1680000,
    regularPrice: 2150000,
    cabin: 'Tarifa Turística Plus',
    flightCode: 'AV 008',
    airlineName: 'Avianca',
    dateLabel: '28 DIC 2026 · 10:20',
  },
  {
    id: 'bog-puj',
    scope: 'internacional',
    originCode: 'BOG',
    originCity: 'Bogotá',
    destinationCode: 'PUJ',
    destinationCity: 'Punta Cana',
    duration: '2h 50m · Directo',
    frequency: 'Turismo internacional · 29 Dic 2026',
    launchPrice: 1450000,
    regularPrice: 1890000,
    cabin: 'Tarifa Turística',
    flightCode: 'AV 118',
    airlineName: 'Avianca',
    dateLabel: '29 DIC 2026 · 13:10',
  },
  {
    id: 'bog-cdg',
    scope: 'internacional',
    originCode: 'BOG',
    originCity: 'Bogotá',
    destinationCode: 'CDG',
    destinationCity: 'París',
    duration: '10h 30m · Directo',
    frequency: 'Turismo internacional · 04 Ene 2027',
    launchPrice: 3290000,
    regularPrice: 4150000,
    cabin: 'Tarifa Turística Plus',
    flightCode: 'IB 3420',
    airlineName: 'Iberia',
    dateLabel: '04 ENE 2027 · 22:15',
  },
  {
    id: 'bog-gig',
    scope: 'internacional',
    originCode: 'BOG',
    originCity: 'Bogotá',
    destinationCode: 'GIG',
    destinationCity: 'Río de Janeiro',
    duration: '6h 10m · Directo',
    frequency: 'Turismo internacional · 06 Ene 2027',
    launchPrice: 1890000,
    regularPrice: 2420000,
    cabin: 'Tarifa Turística Plus',
    flightCode: 'LA 8084',
    airlineName: 'LATAM Airlines',
    dateLabel: '06 ENE 2027 · 08:50',
  },
];

export const HERO_METRICS: LaunchMetric[] = [
  {
    value: '4',
    label: 'Aerolíneas patrocinadoras',
    detail: 'Avianca, LATAM Airlines, Wingo e Iberia',
  },
  {
    value: '12+',
    label: 'Rutas nacionales y turísticas',
    detail: 'Colombia, Caribe, Norteamérica y Europa',
  },
  {
    value: '$0 COP',
    label: 'Gestión de primer cambio',
    detail: 'Sin recargo administrativo de Avioqen',
  },
  {
    value: '24/7',
    label: 'Asesoría humana en Colombia',
    detail: 'Soporte por llamada y WhatsApp',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'consciente',
    number: '01.',
    title: 'Aerolíneas aliadas certificadas',
    description:
      'Comparamos y emitimos tus tickets directamente con aerolíneas patrocinadoras reconocidas en rutas nacionales e internacionales.',
    iconKey: 'sustainability',
  },
  {
    id: 'cuidado',
    number: '02.',
    title: 'Reserva y gestión sin enredos',
    description:
      'Elige ida y regreso, escoge la aerolínea de tu preferencia y recibe tu itinerario confirmado en minutos sin tarifas ocultas.',
    iconKey: 'craft',
  },
  {
    id: 'puntualidad',
    number: '03.',
    title: 'Precios transparentes en COP',
    description:
      'Todas nuestras reservas de lanzamiento se liquidan en pesos colombianos (COP) para darte total claridad desde el primer clic.',
    iconKey: 'punctuality',
  },
  {
    id: 'cercania',
    number: '04.',
    title: 'Acompañamiento cercano',
    description:
      'Asesores reales en Colombia disponibles antes, durante y después de tu viaje para ayudarte con cambios, equipaje o check-in.',
    iconKey: 'priority',
  },
];

export const FEATURED_OFFERING = {
  kicker: 'Edición Limitada de Lanzamiento · Reserva Nacional Colombia',
  title: 'Pase Avioqen Inaugural',
  subtitle: 'Reserva flexible ida o regreso con aerolíneas patrocinadoras y acceso lounge.',
  description:
    'Ideal para asegurar tus próximos tiquetes por Colombia con tarifa congelada en COP durante 12 meses. Tú eliges la aerolínea patrocinadora de tu preferencia (Avianca, LATAM, Wingo o Iberia), con equipaje facturado incluido y asesoría prioritaria.',
  price: 389000,
  originalPrice: 520000,
  savingsLabel: 'Ahorro de lanzamiento: $131.000 COP por trayecto',
  included: [
    'Emisión de ticket en ruta colombiana con aerolínea patrocinadora a elección',
    'Equipaje de mano 10 kg + maleta facturada de 23 kg gestionada en reserva',
    'Acceso a sala de espera aliada previa al abordaje en terminales principales',
    'Primer cambio de fecha de salida o regreso con $0 COP de comisión Avioqen',
  ],
};

export const CATALOG_OFFERINGS: CatalogOffering[] = [
  {
    id: 'ticket-nacional-esencial',
    category: 'tickets-nacionales',
    categoryLabel: 'Ticket Nacional · Colombia',
    name: 'Ticket Directo Nacional',
    tagline: 'Reserva ágil entre las principales ciudades y playas de Colombia.',
    description:
      'Compra tu tiquete ida o ida y regreso en rutas nacionales con nuestras aerolíneas patrocinadoras, incluyendo artículo personal, equipaje de mano de 10 kg y check-in asistido.',
    price: 249000,
    priceUnit: 'COP por trayecto',
    isPerLeg: true,
    highlightNote: 'Tarifa nacional',
    destinations: ['Cartagena', 'San Andrés', 'Santa Marta', 'Medellín', 'Cali', 'Bogotá'],
    defaultRouteId: 'bog-ctg',
    features: [
      'Elige volar con Avianca, LATAM Airlines o Wingo',
      'Equipaje de mano 10 kg + artículo personal',
      'Confirmación inmediata con código de reserva',
    ],
    ctaLabel: 'Reservar Ticket',
  },
  {
    id: 'ticket-nacional-flexible',
    category: 'tickets-nacionales',
    categoryLabel: 'Ticket Nacional · Colombia',
    name: 'Ticket Flexible Nacional',
    tagline: 'Para agendas dinámicas dentro del país con cambios sin penalidad.',
    description:
      'Reserva tu silla preferente con maleta de 23 kg y flexibilidad para modificar fechas de salida o regreso el mismo día con la aerolínea patrocinadora seleccionada.',
    price: 389000,
    priceUnit: 'COP por trayecto',
    isPerLeg: true,
    highlightNote: 'Más elegido en Colombia',
    destinations: ['San Andrés', 'Cartagena', 'Bogotá', 'Medellín', 'Santa Marta'],
    defaultRouteId: 'mde-adz',
    features: [
      'Selección anticipada de silla + maleta de 23 kg',
      'Gestión prioritaria de cambios de salida o regreso',
      'Soporte directo en línea y aeropuerto',
    ],
    ctaLabel: 'Reservar Ticket',
  },
  {
    id: 'ticket-turismo-caribe-usa',
    category: 'tickets-internacionales',
    categoryLabel: 'Ticket Internacional · Turismo',
    name: 'Ticket Caribe & Norteamérica',
    tagline: 'Reserva tus vacaciones hacia los destinos más visitados del continente.',
    description:
      'Emitimos tus tiquetes internacionales ida y regreso desde Colombia con aerolíneas patrocinadoras hacia playas y centros turísticos favoritos, pagando en COP.',
    price: 1290000,
    priceUnit: 'COP por trayecto',
    isPerLeg: true,
    highlightNote: 'Alta demanda turística',
    destinations: ['Cancún', 'Punta Cana', 'Miami', 'Ciudad de México', 'Orlando'],
    defaultRouteId: 'bog-cun',
    features: [
      'Destinos: Cancún, Punta Cana, Miami y Ciudad de México',
      'Opera con Avianca, LATAM Airlines o Wingo según ruta',
      'Tarifa fijada en COP sin cobros sorpresa por tasa de cambio',
    ],
    ctaLabel: 'Elegir Destino',
  },
  {
    id: 'ticket-turismo-europa-sur',
    category: 'tickets-internacionales',
    categoryLabel: 'Ticket Internacional · Turismo',
    name: 'Ticket Europa & Suramérica',
    tagline: 'Grandes capitales culturales e íconos del turismo mundial.',
    description:
      'Gestionamos tu reserva de largo alcance en tarifa turística plus hacia Europa y Suramérica con nuestras aerolíneas patrocinadoras, con equipaje de 23 kg incluido.',
    price: 2890000,
    priceUnit: 'COP por trayecto',
    isPerLeg: true,
    highlightNote: 'Largo alcance',
    destinations: ['Madrid', 'París', 'Roma', 'Río de Janeiro', 'Buenos Aires'],
    defaultRouteId: 'bog-mad',
    features: [
      'Opera con Iberia, Avianca o LATAM Airlines según destino',
      'Maleta facturada 23 kg + equipaje de mano 10 kg',
      'Asesoría documental y check-in internacional incluido',
    ],
    ctaLabel: 'Elegir Destino',
  },
  {
    id: 'servicio-lounge',
    category: 'servicios',
    categoryLabel: 'Servicio de Viaje',
    name: 'Experiencia Lounge & Traslado',
    tagline: 'Complementa tu ticket con traslado privado y sala VIP en Colombia.',
    description:
      'Servicio adicional compatible con cualquier aerolínea patrocinadora: vehículo eléctrico privado hasta la terminal, paso rápido y acceso a sala de descanso.',
    price: 165000,
    priceUnit: 'COP por pasajero',
    isPerLeg: false,
    defaultRouteId: 'bog-ctg',
    features: [
      'Vehículo eléctrico privado hasta la terminal',
      'Fast-track en filtros de seguridad',
      'Acceso ilimitado a barra orgánica y zona de trabajo',
    ],
    ctaLabel: 'Agregar Servicio',
  },
  {
    id: 'servicio-corporativo',
    category: 'servicios',
    categoryLabel: 'Servicio de Viaje',
    name: 'Pase Corporativo Colombia',
    tagline: 'Gestión integral de tiquetes para empresas y equipos en movimiento.',
    description:
      'Bloque de 4 tramos nacionales transferibles emitidos con nuestras aerolíneas aliadas en Colombia, con asistencia dedicada y facturación electrónica consolidada.',
    price: 1390000,
    priceUnit: 'COP paquete 4 tramos',
    isPerLeg: false,
    highlightNote: 'Cupos empresariales',
    defaultRouteId: 'bog-ctg',
    features: [
      '4 tramos nacionales transferibles entre colaboradores',
      'Combina rutas de Avianca, LATAM Airlines y Wingo',
      'Asesor asignado para cambios de salida o regreso',
    ],
    ctaLabel: 'Solicitar o Comprar',
  },
];

export const TESTIMONIAL: TestimonialItem = {
  quote:
    '“Pasamos de cotizar tiquetes por separado en distintas páginas y sufrir recargos imprevistos a centralizar todas nuestras reservas nacionales e internacionales en COP con Avioqen, eligiendo siempre la aerolínea que mejor horario nos ofrece.”',
  author: 'Camila Restrepo Montoya',
  role: 'Directora de Operaciones Regionales',
  organization: 'Andina Arquitectura Sostenible · Colombia',
  outcome: '32% menos tiempo gestionando reservas aéreas durante el piloto inaugural',
};

export const EVENT_SCHEDULE = [
  {
    time: '18:30 h',
    title: 'Recepción y acreditación',
    detail: 'Registro presencial en Hangar Norte Bogotá y apertura de sala virtual.',
  },
  {
    time: '19:15 h',
    title: 'Presentación de plataforma y aerolíneas patrocinadoras',
    detail: 'Alianza oficial con Avianca, LATAM Airlines, Wingo e Iberia para reservas en COP.',
  },
  {
    time: '20:00 h',
    title: 'Apertura de tarifas de lanzamiento',
    detail: 'Reserva prioritaria de tickets nacionales y turísticos para asistentes registrados.',
  },
];
