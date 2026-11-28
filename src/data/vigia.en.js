// Contenido en inglés: mismas claves que src/data/vigia.js (español, la
// fuente). Es una adaptación, no una traducción palabra por palabra: cada
// término y frase está explicado en doc/landing/TRADUCCION_EN.md (glosario y
// reglas). En resumen:
// - Inglés de agronegocios internacional (ortografía de EE. UU.), unidades
//   métricas.
// - "lote" → field, "ambiente" → management zone, "agua útil" →
//   plant-available water, "bioinsumo" → biostimulant (estrés abiótico; nunca
//   "biologicals", que incluye control de plagas), "secano" → rainfed,
//   "cultivos de servicio" → cover crops, "DPV" → VPD, "rinde" → yield.
// - Las mismas afirmaciones que en español (skill vigia-landing-structure):
//   sin IA, satélite ni estrés biótico; acciones genéricas (bioestimulante o
//   riego).

import { buildWhatsAppUrl } from './social';
import { HA_TOTAL, GRANO_T, CO2_DESTACADO, formateador, filasImpacto } from './impactoDatos';
import imgEstres from '../assets/quehace/picos-maiz-sequia.webp';
import imgSiembra from '../assets/quehace/ciclo-maiz-directa.webp';
import imgAgua from '../assets/quehace/riego-pivote-michigan.webp';
import imgBioinsumos from '../assets/quehace/bioinsumo-pulverizadora-soja.webp';

// La marca no se traduce (ver TRADUCCION_EN.md, "Marca"). Misma grafía que
// en español: "Vig iA" con espacio duro entre "Vig" e "iA".
export const VIGIA = 'Vig\u00A0iA';
export const MARCA = `${VIGIA} Bioestrés`;

// El equipo atiende en español: la nota lo aclara debajo del botón del
// cierre y en el botón flotante (decisión del usuario, TRADUCCION_EN.md).
export const CTA = {
  texto: `Contact us to get started with ${VIGIA}`,
  mensajeWhatsApp: `Hi, I'd like to get started with ${MARCA}`,
  nota: 'We are based in Argentina and our team replies in Spanish.',
};

export const WHATSAPP_URL = buildWhatsAppUrl(`Hi, I'd like more information about ${VIGIA}`);

export const SEO = {
  titulo: `${MARCA} · Water and heat stress alerts`,
  descripcion:
    'Water and heat stress alerts for every management zone, with days of lead time to apply a biostimulant or irrigate. On the platform and on WhatsApp.',
};

// 1. Hero
export const HERO = {
  // "Pérdida" se concreta como yield loss: "loss" solo queda vago en inglés.
  titulo: 'Catch stress in your crops before it turns into yield loss',
  subtitulo: 'Data-driven decisions.',
  // "Cultivos extensivos" → row crops; "prediciendo el clima futuro" → the
  // weather forecast.
  bajada: `With ${MARCA}, you track every management zone from before planting and throughout the season of your row crops. Using current data and the weather forecast, it sends alerts before water and heat stress shows up in the field. Acting at those moments, you avoid losses in yield and quality.`,
};

// 2. El problema
export const PROBLEMA = {
  titulo: 'By the time the crop shows stress, the yield is already lost',
  bajada: 'If you can see it in the field, the damage is already done.',
  razones: [
    {
      id: 'pronostico',
      titulo: "A regional forecast doesn't know your field",
      texto: "It can't tell how much water is left in your soil or what stage your crop is at.",
    },
    {
      id: 'preventivo',
      titulo: 'Be preventive to be effective',
      texto: 'Protecting your crop with biostimulants gets it ready to get through periods of adverse conditions.',
    },
    {
      // "Estado fenológico" → growth stage (glosario: fenología → crop
      // development / crop stage).
      id: 'umbral',
      titulo: 'You decide how much stress your crop can take',
      texto: 'Set the threshold to match what the crop needs at each growth stage.',
    },
  ],
};

// 3. Lo que hace VigIA
export const QUE_HACE = {
  // "Campaña" → season (growing season); "campaign" no se usa en el agro.
  titulo: `${MARCA} watches your crop all season long`,
  bajada:
    'It tracks every management zone from before planting to the end of the season, pinpointing the best window to mitigate stress.',
  puntos: [
    {
      id: 'picos',
      titulo: 'Spots stress stages and peaks',
      texto: 'Through the water deficit and the vapor pressure deficit (VPD).',
      imagen: imgEstres,
      alt: 'No-till corn with leaves rolled up by drought',
    },
    {
      id: 'siembra',
      titulo: 'Across the whole crop cycle',
      texto: 'Reports how soil water evolves from before planting to the end of the season, so you can focus on the critical stages.',
      imagen: imgSiembra,
      alt: 'Corn seedlings no-tilled into crop residue',
    },
    {
      id: 'agua',
      titulo: 'Easier irrigation decisions',
      texto: 'See the water balance in real time and make supplemental irrigation more efficient.',
      imagen: imgAgua,
      alt: 'Center pivot irrigation system over a soybean field',
    },
    {
      id: 'bioinsumo',
      titulo: 'A biostimulant for every stress',
      // "Mitigador" → biostimulant: la acción es genérica (glosario).
      texto: 'By identifying the type and duration of the stress, it helps you choose the type of biostimulant to apply.',
      imagen: imgBioinsumos,
      alt: 'Self-propelled sprayer in a soybean field',
    },
  ],
};

// Otros módulos, al final de la página (después de las preguntas).
export const MODULOS = {
  titulo: `More from ${MARCA}`,
  items: [
    {
      id: 'servicio',
      // "Cultivos de servicio" → cover crops; "secado" → termination.
      pregunta: 'Growing cover crops?',
      texto: `${VIGIA} also tracks their water use against fallow and tells you when to terminate them.`,
      enlace: { texto: 'Learn about cover crops', href: null },
    },
    {
      id: 'herbicidas',
      pregunta: 'Used residual herbicides?',
      texto: 'With herbicide carryover tracking, you know when it is safe to plant the next crop.',
      enlace: { texto: 'Learn about herbicide carryover', href: null },
    },
  ],
};

// 4. La solución
export const COMO_FUNCIONA = {
  titulo: 'Alerts in time to act',
  bajada: `${VIGIA} tracks every management zone, every day. When it predicts stress, it alerts you with enough lead time to step in: apply a biostimulant or irrigate.`,
  canales: [
    {
      id: 'whatsapp',
      titulo: 'On WhatsApp',
      texto: 'The alert is instant: it reaches your phone with a suggested action.',
    },
    {
      id: 'plataforma',
      titulo: 'On the platform',
      // DPV → VPD (vapor pressure deficit), la sigla que usa el inglés.
      texto: 'Each alert is explained by the water balance, VPD and crop stage.',
    },
  ],
  tituloPasos: 'How it works',
  pasos: [
    // "Se cargan tus lotes": voz pasiva neutral, igual que en español
    // (pregunta abierta 1: quién hace el alta).
    { id: 'lotes', titulo: 'Your fields are set up', texto: 'Management zones, soil and crop. Weather data connects automatically.' },
    { id: 'calculo', titulo: 'Daily calculations', texto: 'Water balance and VPD against your crop thresholds.' },
    { id: 'alerta', titulo: 'Timely alerts', texto: 'Log rainfall and irrigation, and the calculation adjusts.' },
  ],
  mensaje: {
    alerta: 'Water stress in 14 days',
    lote: 'Field 12 · Zone 2',
    accion: 'Plan irrigation or a biostimulant.',
    hora: '07:30',
    resuelta: 'Resolved in time',
  },
};

// 5. Frase destacada. Misma lógica de colores: *verde* (a tiempo), _rojo_
// (tarde).
export const FRASE = ['Protect your crop.', 'When the biostimulant gets there *before* stress,', 'your crop thanks you.'];

// 6. Impacto. Mismos números que en español (impactoDatos.js), con formato
// en inglés (20,000).
const fmt = formateador('en-US');
const FILAS = filasImpacto(fmt, { maiz: 'Corn', soja: 'Soybean', trigo: 'Wheat' }, 'Total');

export const IMPACTO = {
  titulo: 'Impact',
  bajada: 'More grain, more carbon in the soil',
  indicadores: [
    { id: 'hectareas', valor: `+${fmt(HA_TOTAL)}`, unidad: 'ha', texto: 'monitored' },
    { id: 'efectividad', valor: '96', unidad: '%', texto: 'biostimulant response effectiveness' },
    {
      id: 'grano',
      valor: `+${fmt(GRANO_T)}`,
      unidad: 't',
      // "Grano recuperado": yield que se protegió, no grano "recuperado"
      // de algún lado.
      // "Lotes que no siguieron a VigIA" en vez de "check plots": se dice
      // lo que significa, igual que en español.
      texto: `of grain yield protected vs. fields that didn't follow ${VIGIA}`,
      tabla: {
        titulo: 'Yield protected by crop',
        columnas: ['Crop', 'Hectares', 'Extra kg/ha', 'Total'],
        filas: FILAS.grano,
        nota: `Yield difference between fields that applied biostimulants following ${VIGIA} alerts and fields that didn't follow its alerts or recommendations.`,
      },
    },
    {
      id: 'carbono',
      valor: `~${fmt(CO2_DESTACADO)}`,
      unidad: 't',
      texto: 'of extra CO₂ stored in the soil',
      tabla: {
        titulo: 'Extra carbon captured by crop (t CO₂)',
        columnas: ['Crop', 'Fixed', 'Returned to soil', 'Stays stable'],
        filas: FILAS.carbono,
        nota: 'This is the extra carbon from the protected yield. Equivalent to offsetting the emissions of about 750 cars a year. The carbon that stays comes from crop residue and roots, and roots provide the most stable share.',
      },
    },
  ],
  pista: 'Tap an indicator to see the details',
  aviso:
    'Yield results measured in the field over five seasons; carbon figures are estimates. Each field responds differently depending on its management zones, how it is managed and the year’s weather.',
  cerrar: 'Close details',
};

// 7. Sobre nosotros
export const NOSOTROS = {
  titulo: `The people behind ${MARCA}`,
  bajada: 'A team that brings together ag technology, agronomic advice and biostimulants.',
  representa: 'Representing',
};

// 8. Clientes
export const CLIENTES = { titulo: 'Trusted by' };

// 9. Preguntas frecuentes
export const PREGUNTAS = {
  titulo: 'Common questions',
  // Línea chica sobre el CTA, debajo del título (ahí va el cierre): sigue
  // al título de la sección.
  cierre: 'Still have questions? Message us.',
  items: [
    {
      pregunta: 'Do I need sensors or weather stations in the field?',
      respuesta: `No. ${VIGIA} pulls weather data for the coordinates of each field. If you measure rainfall or soil water, you can log it and the calculation adjusts.`,
    },
    {
      pregunta: 'What do I need to enter?',
      respuesta:
        'At the start, your fields, management zones and soil are set up. After that, you just log rainfall and irrigation data as they happen.',
    },
    {
      pregunta: 'Which crops does it cover?',
      // Grupo de madurez → maturity group; centeno/cebada/vicia → cereal
      // rye, barley y vetch.
      respuesta:
        'Soybean (with crop development adjusted for latitude and maturity group) and cover crops: cereal rye, barley and vetch.',
    },
    {
      pregunta: 'How do I get the alerts?',
      respuesta: 'On the platform (in each field dashboard) and on WhatsApp, with no need to log in to the system.',
    },
    {
      // Secano → rainfed (más internacional que el "dryland" de EE. UU.).
      pregunta: 'Does it work in rainfed fields?',
      respuesta:
        'Yes. In rainfed fields it alerts you in time to apply a biostimulant. Under irrigation, it also builds a monthly irrigation plan with its cost.',
    },
  ],
};


export const EDUCACION = {
  titulo: 'Learn',
  bajada: `We are preparing content on water and heat stress, biostimulants and water use, to help you get more out of ${MARCA}.`,
  volver: 'Back to home',
};

export const PRECIOS = {
  titulo: 'Pricing',
  bajada: `We are defining the ${MARCA} plans. Get in touch and we'll tell you more.`,
  boton: 'Ask about pricing',
  mensajeWhatsApp: `Hi, I'd like to know the pricing for ${MARCA}`,
};

export const FOOTER = {
  // Footer simple (logo y redes arriba, pie abajo). Rinde Plus va como
  // enlace junto a las redes, sin decir que VigIA es de Rinde Plus: la
  // plataforma tiene otros socios.
  rindeplus: { enlace: 'Visit Rinde Plus', href: 'https://rindeplus.com' },
  ubicacion: 'Location',
  navLegales: 'Legal',
  // Ruta en español: el footer le suma /en.
  legales: [{ texto: 'Privacy policy', href: '/privacidad/' }],
  pie: 'All rights reserved.',
  // Créditos de las fotos reales de "Lo que hace VigIA" (Wikimedia
  // Commons): los piden sus licencias Creative Commons. Van al pie, junto
  // al copyright, no en el medio de la página.
  creditosFotos: {
    // En el pie va un solo renglón: los autores enlazan a la ficha de cada
    // foto (con su licencia exacta, que queda anotada abajo) y las
    // licencias se nombran una vez al final.
    prefijo: 'Photos:',
    sufijo: '(CC BY and CC BY-SA, via Wikimedia Commons)',
    fotos: [
      // Maíz en directa con las hojas enrolladas por la sequía (Kennebec, Dakota del Sur).
      { autor: 'USDA NRCS South Dakota', licencia: 'CC BY-SA 2.0', href: 'https://commons.wikimedia.org/wiki/File:2017_Kennebec,_SD_No_Till_Corn_-_39856821764.jpg' },
      // Maíz en V3 en siembra directa (Arapuá, Minas Gerais).
      { autor: 'Tiago Firmino Boaventura', licencia: 'CC BY 3.0', href: 'https://commons.wikimedia.org/wiki/File:Milho_transg%C3%AAnico_(Bt)_em_est%C3%A1gio_de_desenvolvimento_V3,_no_Sistema_de_Plantio_direto_(SPD),_na_regi%C3%A3o_do_Alto_Parana%C3%ADba_no_munic%C3%ADpio_de_Arapu%C3%A1_MG_-_panoramio.jpg' },
      // Pivote central sobre soja (Summerfield Township, Michigan).
      { autor: 'Dwight Burdette', licencia: 'CC BY 3.0', href: 'https://commons.wikimedia.org/wiki/File:Soy_Bean_Field_with_Central_Pivot_Irrigation_Sprinkler_Summerfield_Township_Michigan.JPG' },
      // Pulverizadora sobre soja. El autor pide este crédito exacto.
      { autor: 'United Soybean Board / Soybean Checkoff', licencia: 'CC BY 2.0', href: 'https://commons.wikimedia.org/wiki/File:20160728-13_sprayer-b-roll-3840_(33187494068).jpg' },
    ],
  },
};

export const UI = {
  saltar: 'Skip to content',
  inicio: 'home',
  menu: [
    {
      label: 'Product',
      href: '/en/#problema',
      hijos: [
        { label: 'Home', href: '/en/#inicio' },
        { label: 'The problem', href: '/en/#problema' },
        { label: 'What it watches', href: '/en/#que-hace' },
        { label: 'How it alerts you', href: '/en/#como-funciona' },
      ],
    },
    { label: 'Impact', href: '/en/#impacto' },
    { label: 'About us', href: '/en/#nosotros' },
    // Contacto lleva a Preguntas, que abre con el CTA y sigue con el footer
    // de contacto: las dos son "Contacto" en el menú.
    { label: 'Contact', href: '/en/#preguntas' },
    { label: 'Learn', href: '/en/educacion/' },
  ],
  header: {
    idioma: 'Language',
    modoClaro: 'Light mode',
    modoOscuro: 'Dark mode',
    activarClaro: 'Switch to light mode',
    activarOscuro: 'Switch to dark mode',
    cambiarTema: 'Toggle light and dark mode',
    whatsapp: 'Message us on WhatsApp',
    ingresar: 'Log in',
    ingresarLabel: 'Log in to the platform',
    abrirMenu: 'Open menu',
    cerrarMenu: 'Close menu',
  },
  widget: {
    saludo: 'Hi',
    saludoLabel: 'wave',
    pregunta: 'How can we help?',
    boton: 'Message us on WhatsApp',
    nota: 'Our team replies in Spanish.',
  },
  graficos: {
    conVigia: {
      titulo: 'Soil water · Field 12',
      descripcion:
        `Plant-available water drops day by day. The forecast shows it will cross the crop threshold in 14 days, and ${VIGIA} sends the alert ahead of time.`,
      pronostico: 'Forecast',
      umbral: 'Crop threshold',
      aguaUtil: 'Available water',
      hoy: 'Today',
      porWhatsApp: 'Via WhatsApp',
      alertaEnviada: 'Alert sent',
      alerta: 'Water stress in 14 days',
    },
    sinVigia: {
      titulo: `Soil water · without ${VIGIA}`,
      descripcion:
        'With no forecast or alerts, plant-available water crosses the crop threshold unnoticed. The stress is spotted in the field six days later.',
      umbral: 'Crop threshold',
      aguaUtil: 'Available water',
      rindePerdido: 'Yield lost',
      loVesACampo: 'Seen in the field',
      tarde: 'Seen in the field 6 days late',
      tardeTexto: 'Too late for the biostimulant to help.',
    },
  },
  chat: {
    label: `Example of a ${VIGIA} alert on WhatsApp`,
    estado: 'Alerts for your fields',
    escribiendo: 'typing…',
    hoy: 'Today',
    mensaje: 'Message',
  },
  videos: {
    problema: 'No alert · damage shows in the field',
    resolucion: 'With the alert · applied in time',
  },
  soloEspanol: 'Spanish only',
};

export const NO_ENCONTRADA = {
  titulo: 'Page not found',
  texto: "The page you're looking for doesn't exist.",
  volver: 'Back to home',
};
