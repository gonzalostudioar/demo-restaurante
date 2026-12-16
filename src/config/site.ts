/**
 * Configuración central del sitio. Cada proyecto de cliente edita SOLO este archivo
 * para datos de negocio; el diseño vive en los componentes y en src/styles/theme.css.
 */
export const site = {
  name: 'Mantel Largo',
  tagline: 'Bodegón de barrio en Pichincha, Rosario',
  description:
    'Bodegón moderno en Pichincha, Rosario: pastas amasadas cada mañana, milanesas para compartir, parrilla y vermut. Reservá tu mesa o pedí para llevar por WhatsApp.',
  url: process.env.SITE_URL ?? 'https://mantellargo.example.com', // dominio final (sin barra al final)
  lang: 'es',
  locale: 'es_AR',
  /** Si es true, muestra la franja "Proyecto conceptual" y agrega noindex. */
  demo: true,
  /** Color de la barra del navegador en móviles (meta theme-color). */
  themeColor: '#f3ead9',
  fonts: {
    // Familias de Google Fonts (se cargan con display=swap)
    href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&display=swap',
  },
  contact: {
    whatsapp: '5491100000000', // formato internacional sin + ni espacios
    whatsappMessage: '¡Hola Mantel Largo! Quería hacer una consulta.',
    phone: '+54 341 000-0000',
    email: 'mesa@example.com',
    address: 'Jujuy 2140, Barrio Pichincha, Rosario, Santa Fe',
    street: 'Jujuy 2140',
    city: 'Rosario',
    region: 'Santa Fe',
    postalCode: 'S2000',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Barrio+Pichincha+Rosario',
    hours: 'Mar a Dom, mediodía y noche',
  },
  /** Horarios detallados (se usan en la web y en el JSON-LD). */
  schedule: [
    { days: 'Lunes', label: 'Cerrado', spec: null },
    { days: 'Martes a jueves', label: '12 a 15.30 · 20 a 00 h', spec: { d: ['Tu', 'We', 'Th'], open: [['12:00', '15:30'], ['20:00', '23:59']] } },
    { days: 'Viernes y sábado', label: '12 a 16 · 20 a 01 h', spec: { d: ['Fr', 'Sa'], open: [['12:00', '16:00'], ['20:00', '01:00']] } },
    { days: 'Domingo', label: '12 a 16.30 h (solo mediodía)', spec: { d: ['Su'], open: [['12:00', '16:30']] } },
  ],
  social: {
    instagram: '@mantellargo.ros',
    facebook: '',
    linkedin: '',
  },
  form: {
    /** 'web3forms' (gratis, requiere access key), 'formspree' (endpoint) o 'whatsapp' (abre WhatsApp con el mensaje) */
    provider: 'whatsapp' as 'web3forms' | 'formspree' | 'whatsapp',
    key: '',
  },
  /** Datos estructurados schema.org. Cambiar @type según rubro (Dentist, RealEstateAgent, Restaurant, LegalService, ...) */
  schemaType: 'Restaurant',
  cuisine: ['Argentina', 'Bodegón', 'Pastas caseras', 'Parrilla'],
  priceRange: '$$',
};

export type Site = typeof site;

export const waLink = (msg: string = site.contact.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
