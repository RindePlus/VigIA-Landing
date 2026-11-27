// Contenido en español, un objeto por sección (ver doc/landing/ESTRUCTURA_LANDING.md,
// versión 2). Las versiones en inglés y portugués son src/data/vigia.en.js y
// src/data/vigia.pt.js, con las mismas claves: si agregás o cambiás un texto
// acá, hacelo también allá (reglas en doc/landing/TRADUCCION_EN.md y
// TRADUCCION_PT.md). Cada afirmación tiene respaldo en doc/landing/MODULO_VIGIA.md §10:
// balance hídrico FAO-56 por ambiente, DPV contra umbrales por cultivo,
// pronóstico a 14 días y las alertas de alertEngine.ts.
// Reglas (skill vigia-landing-structure): sin IA, satélite, estrés biótico ni
// Herbicidas; acciones genéricas (bioinsumo o riego), sin productos ni marcas.

import { buildWhatsAppUrl } from './social';
import { HA_TOTAL, GRANO_T, CO2_DESTACADO, formateador, filasImpacto } from './impactoDatos';
import imgEstres from '../assets/quehace/picos-maiz-sequia.webp';
import imgSiembra from '../assets/quehace/ciclo-maiz-directa.webp';
import imgAgua from '../assets/quehace/riego-pivote-michigan.webp';
import imgBioinsumos from '../assets/quehace/bioinsumo-pulverizadora-soja.webp';

// Grafía de la marca: "Vig iA", con espacio, como en el logo; completa,
// "Vig iA Bioestrés". Entre "Vig" e "iA" va un espacio duro (\u00A0) para
// que el nombre no se parta en dos renglones. Si cambia la marca, se cambia
// acá (y en vigia.en.js y vigia.pt.js). `VIGIA` es la forma corta, para
// cuando la marca ya se nombró.
export const VIGIA = 'Vig\u00A0iA';
export const MARCA = `${VIGIA} Bioestrés`;

// CTA único de la página: mismo texto en el hero y en el cierre.
// `nota`: aclaración debajo del botón del cierre (vacía en español).
export const CTA = {
  texto: `Contactanos para empezar a usar ${VIGIA}`,
  mensajeWhatsApp: `Hola, quiero empezar a usar ${MARCA}`,
  nota: '',
};

// WhatsApp general (header, footer y botón flotante).
export const WHATSAPP_URL = buildWhatsAppUrl(`Hola, quiero más información sobre ${VIGIA}`);

// Título de la home: la marca y la propuesta, que es lo que se busca
// (con sólo la marca, el título no tenía ninguna palabra de búsqueda).
export const SEO = {
  titulo: `${MARCA} · Alertas de estrés hídrico y térmico`,
  descripcion:
    'Alertas de estrés hídrico y térmico por ambiente, con días de margen para aplicar el bioinsumo o regar. En la plataforma y por WhatsApp.',
};

// 1. Hero
// Copy de las notas de los encargados (2026-11, "Notas Vig iA").
export const HERO = {
  titulo: 'Detectá el estrés en tus cultivos antes de que se convierta en pérdida de rendimiento',
  // Primera línea de la bajada, con estilo de subtítulo (más grande y
  // oscura que el resto de la bajada).
  subtitulo: 'Decisiones con datos.',
  bajada: `Con ${MARCA} realizás un seguimiento de cada ambiente, desde antes de la siembra y durante todo el ciclo de los cultivos extensivos. Con datos actuales y prediciendo el clima futuro, emite alertas antes de que el estrés hídrico y térmico se vea en el campo. Interviniendo en esos momentos, evitás pérdida de rendimiento y calidad.`,
};

// 2. El problema. Tres razones: el pronóstico regional, ser preventivo y
// el umbral que decide el usuario (umbral de agua por ambiente y por etapa,
// MODULO_VIGIA §10.2, "Ajustes por ambiente").
export const PROBLEMA = {
  titulo: 'El cultivo muestra el estrés cuando ya perdiste rinde',
  bajada: 'Si lo ves en el campo, el daño ya está hecho.',
  razones: [
    {
      id: 'pronostico',
      titulo: 'El pronóstico regional no conoce tu lote',
      texto: 'No sabe cuánta agua le queda a tu suelo ni en qué etapa está tu cultivo.',
    },
    {
      id: 'preventivo',
      titulo: 'Ser preventivo para ser efectivo',
      texto: 'Proteger al cultivo con bioinsumos es prepararlo para atravesar períodos de condiciones adversas.',
    },
    {
      id: 'umbral',
      titulo: 'Vos decidís cuál es el umbral de estrés que puede soportar tu cultivo',
      texto: 'Podés programarlo en función del requerimiento de cada estado fenológico.',
    },
  ],
};

// 3. Lo que hace VigIA. Las cuatro tarjetas absorben las cuatro alertas del
// motor (hídrico, térmico, combinado, etapa crítica) y sus acciones genéricas
// (alertEngine.ts, MODULO_VIGIA §10.2): qué pasa en la 1, el aviso a 14 días
// en la 2, el riego en la 3 y los bioinsumos en la 4 (decisión 42).
export const QUE_HACE = {
  titulo: `${MARCA} vigila tu cultivo todo el ciclo`,
  // Abarca las cuatro tarjetas: acompaña todo el ciclo (ventana siembra
  // −60 / +150, MODULO_VIGIA §10.2) y la acción es agua o bioinsumo.
  bajada:
    'Sigue cada ambiente desde antes de la siembra hasta el final del ciclo, definiendo la ventana óptima de mitigación.',
  // Cuatro tarjetas con foto. La de los picos de estrés va primera: es lo
  // principal. Fotos reales de campo (decisión 49), elegidas en la revisión
  // de los encargados (decisión 65), con sus créditos al pie
  // (FOOTER.creditosFotos).
  puntos: [
    {
      // Estrés hídrico (déficit hídrico) y térmico (DPV), por etapa.
      id: 'picos',
      titulo: 'Detecta etapas y picos de estrés',
      texto: 'A través del déficit hídrico y el déficit de presión de vapor.',
      imagen: imgEstres,
      alt: 'Maíz en siembra directa con las hojas enrolladas por la sequía',
    },
    {
      // Ventana de siembra −60 / +150 y las etapas críticas.
      id: 'siembra',
      titulo: 'En todo el ciclo de cultivo',
      texto: 'Informa la evolución del agua en el suelo desde antes de sembrar hasta el final del ciclo, permitiendo centrarse en las etapas críticas.',
      imagen: imgSiembra,
      alt: 'Maíz recién nacido en siembra directa sobre rastrojo',
    },
    {
      // Balance por ambiente y la acción "regá" del hídrico y el combinado.
      id: 'agua',
      titulo: 'Facilita las decisiones de riego',
      texto: 'Permite conocer el balance hídrico instantáneo, haciendo eficiente la aplicación de agua suplementaria.',
      imagen: imgAgua,
      alt: 'Equipo de riego por pivote sobre un lote de soja',
    },
    {
      // Las acciones con bioinsumo de las cuatro alertas, sin productos.
      id: 'bioinsumo',
      titulo: 'Un bioinsumo para cada estrés',
      texto: 'Al identificar el tipo y la duración del estrés, permite definir el tipo de mitigador a aplicar.',
      imagen: imgBioinsumos,
      alt: 'Pulverizadora autopropulsada en un lote de soja',
    },
  ],
};

// Otros módulos, al final de la página, después de las preguntas (antes
// iban debajo de las tarjetas de Lo que hace; decisión 46). El carry-over de
// herbicidas es parte de Vig iA: sin nombrar a RindePlus. PENDIENTE: las
// URL. Con `href: null` el enlace no se muestra. Sin título a la vista: el
// título queda como nombre accesible de la sección.
export const MODULOS = {
  titulo: `Más de ${MARCA}`,
  items: [
    {
      id: 'servicio',
      pregunta: '¿Hacés cultivos de servicio?',
      texto: `${VIGIA} también sigue su consumo de agua frente al barbecho y te marca el momento de secado.`,
      enlace: { texto: 'Conocé cultivos de servicio', href: null },
    },
    {
      id: 'herbicidas',
      pregunta: '¿Aplicaste herbicidas residuales?',
      texto: 'Con el carry-over de herbicidas sabés cuándo es seguro sembrar el cultivo siguiente.',
      enlace: { texto: 'Conocé carry-over de herbicidas', href: null },
    },
  ],
};

// 4. La solución (cómo funciona: canales y pasos)
export const COMO_FUNCIONA = {
  // Sin nombrar los canales: ya los presentan las dos tarjetas de abajo.
  titulo: 'Te avisa a tiempo para actuar',
  bajada: `${VIGIA} sigue cada ambiente día a día. Cuando predice estrés, te avisa con margen de tiempo, dando la posibilidad de intervenir: aplicar bioinsumo o regar.`,
  // Los dos canales son el valor principal: van primero y grandes.
  canales: [
    {
      id: 'whatsapp',
      titulo: 'En tu WhatsApp',
      texto: 'La alerta es inmediata: el aviso te llega al celular con la acción sugerida.',
    },
    {
      id: 'plataforma',
      titulo: 'En la plataforma',
      texto: 'Se explica la alerta en función del balance hídrico, el DPV y el estado fenológico.',
    },
  ],
  // Subtítulo del bloque de los pasos. Las alertas pasaron a las tarjetas
  // de la sección 3 (decisión 42).
  tituloPasos: 'Cómo lo hace',
  // Cómo lo hace: tres pasos cortos. Paso 1 con redacción neutral ("se
  // cargan") hasta confirmar quién hace el alta de lotes (pregunta abierta 1
  // de ESTRUCTURA_LANDING.md).
  pasos: [
    { id: 'lotes', titulo: 'Se cargan tus lotes', texto: 'Ambientes, suelo y cultivo. El clima se conecta solo.' },
    { id: 'calculo', titulo: 'Calcula cada día', texto: 'Balance hídrico y DPV contra los umbrales de tu cultivo.' },
    { id: 'alerta', titulo: 'Te avisa a tiempo', texto: 'Cargás lluvias y riegos, y el cálculo se ajusta.' },
  ],
  // Mensaje de ejemplo del celular (WhatsAppMock.astro).
  // Simple a propósito: la alerta, dónde y qué hacer.
  mensaje: {
    alerta: 'Estrés hídrico en 14 días',
    lote: 'Lote 12 · Ambiente 2',
    accion: 'Planificá riego o bioinsumo.',
    hora: '07:30',
    // Cierre después del video de resolución (MediaStory `cierre`). Narrativo:
    // no afirma que la plataforma registre la aplicación.
    resuelta: 'Resuelta a tiempo',
  },
};

// 5. Frase destacada: una línea por renglón.
// Palabras resaltadas con los colores de la historia: *verde* (a tiempo) y
// _rojo_ (tarde); la frase de las notas de los encargados sólo resalta
// "antes".
export const FRASE = ['Protegé tu cultivo.', 'Si el bioinsumo llega *antes* que el estrés,', 'tu cultivo lo agradece.'];

// 6. Impacto: resultados medidos en campo. Los números están en
// src/data/impactoDatos.js (compartidos con la versión en inglés).
const fmt = formateador('es-AR');
const FILAS = filasImpacto(fmt, { maiz: 'Maíz', soja: 'Soja', trigo: 'Trigo' }, 'Total');

export const IMPACTO = {
  // El nombre de la sección es el título; la frase que era título queda
  // como bajada.
  titulo: 'Impacto',
  bajada: 'Más grano y más carbono en el suelo',

  // Cuatro indicadores grandes con una línea corta debajo. Los dos últimos
  // abren su tabla por cultivo (un panel centrado debajo, de a uno).
  indicadores: [
    { id: 'hectareas', valor: `+${fmt(HA_TOTAL)}`, unidad: 'ha', texto: 'monitoreadas' },
    { id: 'efectividad', valor: '96', unidad: '%', texto: 'de efectividad en la respuesta del bioinsumo' },
    {
      id: 'grano',
      valor: `+${fmt(GRANO_T)}`,
      unidad: 't',
      // Medido contra lotes que no siguieron las alertas o recomendaciones
      // de VigIA (muchos ensayos distintos, decisión 43). Sin "testigo":
      // se dice lo que significa.
      texto: `de grano recuperado frente a lotes que no siguieron a ${VIGIA}`,
      tabla: {
        titulo: 'Rinde recuperado por cultivo',
        columnas: ['Cultivo', 'Hectáreas', 'kg/ha extra', 'Total'],
        filas: FILAS.grano,
        nota: `Diferencia de rinde entre lotes que aplicaron el bioinsumo según las alertas de ${VIGIA} y lotes que no siguieron sus alertas o recomendaciones.`,
      },
    },
    {
      id: 'carbono',
      valor: `~${fmt(CO2_DESTACADO)}`,
      unidad: 't',
      // Sólo el extra que aporta el rinde recuperado, no el total del lote.
      texto: 'de CO₂ extra capturadas en el suelo',
      tabla: {
        titulo: 'Carbono extra capturado por cultivo (t CO₂)',
        columnas: ['Cultivo', 'Fijado', 'Vuelve al suelo', 'Queda estable'],
        filas: FILAS.carbono,
        // El grano se cosecha y su carbono vuelve a la atmósfera; lo que
        // puede quedar es el del rastrojo y las raíces.
        nota: 'Es el carbono extra del rinde recuperado. Equivale a neutralizar las emisiones de unos 750 autos por año. El carbono que queda es el del rastrojo y las raíces; las raíces aportan el más estable.',
      },
    },
  ],
  // Aviso que aparece una sola vez, cuando la sección entra en pantalla.
  pista: 'Tocá un indicador para ver el detalle',
  // Nota fija bajo los indicadores: de dónde salen las cifras y que no se
  // garantizan en otro lote. Antes estaba en los términos, que salieron de
  // la landing (ADR 0011); junto a las cifras es donde la ve quien las lee.
  aviso:
    'Resultados de rinde medidos a campo durante cinco campañas; el carbono es una estimación. Cada lote responde distinto según su ambiente, su manejo y el clima del año.',
  cerrar: 'Cerrar detalle',
};

// 7. Sobre nosotros (reemplaza a "Para quién es", decisión 21). Las personas,
// con foto y logo, están en src/data/equipo.js.
// PENDIENTE: revisar la bajada con el equipo.
export const NOSOTROS = {
  titulo: `Las personas detrás de ${MARCA}`,
  bajada: 'Un equipo que reúne tecnología agrícola, asesoramiento agronómico y bioinsumos.',
  // Línea chica sobre el logo de cada tarjeta: dice qué es el logo (sin
  // inventar cargos; cuando estén confirmados, pueden ir en su lugar).
  representa: 'En representación de',
};

// 8. Clientes (el carrusel está en src/data/clientes.js), debajo de Sobre
// nosotros y sin título a la vista: el título queda como nombre accesible.
export const CLIENTES = { titulo: 'Confían en nosotros' };

// 9. Preguntas frecuentes (también van como JSON-LD FAQPage).
export const PREGUNTAS = {
  titulo: 'Lo que suelen preguntarnos',
  // Línea chica sobre el CTA, debajo del título (ahí va el cierre): sigue
  // al título de la sección.
  cierre: '¿Te quedó alguna duda? Escribinos.',
  items: [
    {
      pregunta: '¿Necesito sensores o estaciones en el campo?',
      respuesta: `No. ${VIGIA} toma el clima en las coordenadas de cada lote. Si medís lluvias o agua útil, las cargás y el cálculo se ajusta.`,
    },
    {
      pregunta: '¿Qué tengo que cargar yo?',
      // Redacción neutral hasta confirmar quién hace el alta de lotes.
      respuesta:
        'Al empezar se cargan tus lotes, ambientes y suelo. Después sólo sumás datos de lluvias y riegos cuando suceden.',
    },
    {
      pregunta: '¿Qué cultivos sigue?',
      respuesta:
        'Soja (con la fenología ajustada por latitud y grupo de madurez) y cultivos de servicio: centeno, cebada y vicia.',
    },
    {
      pregunta: '¿Cómo me llegan las alertas?',
      respuesta: 'En la plataforma (en el panel de cada lote) y por WhatsApp, sin necesidad de ingresar al sistema.',
    },
    {
      pregunta: '¿Sirve en secano?',
      respuesta:
        'Sí. En secano te avisa a tiempo para el bioinsumo. Bajo riego, además, te arma un plan mensual con su costo.',
    },
  ],
};


// Página /educacion (src/views/EducacionPage.astro), enlazada al final del menú.
// PENDIENTE: contenido definitivo. Por ahora, una página provisoria.
export const EDUCACION = {
  titulo: 'Educación',
  bajada: `Estamos preparando contenidos sobre estrés hídrico y térmico, bioinsumos y uso del agua, para sacarle más provecho a ${MARCA}.`,
  volver: 'Volver al inicio',
};

// Página /pricing (src/views/PricingPage.astro). PENDIENTE: el modelo de
// precios propio de VigIA.
export const PRECIOS = {
  titulo: 'Precios',
  bajada: `Estamos definiendo los planes de ${MARCA}. Escribinos y te contamos.`,
  boton: 'Consultar',
  mensajeWhatsApp: `Hola, quiero conocer los precios de ${MARCA}`,
};

// Footer (src/components/Footer.astro): logo, redes y acceso a Rinde Plus;
// abajo, copyright, legales y créditos de las fotos.
export const FOOTER = {
  // Footer simple (logo y redes arriba, pie abajo). Rinde Plus va como
  // enlace junto a las redes, sin decir que VigIA es de Rinde Plus: la
  // plataforma tiene otros socios.
  rindeplus: { enlace: 'Visitá Rinde Plus', href: 'https://rindeplus.com' },
  ubicacion: 'Ubicación',
  navLegales: 'Legales',
  // Sólo la política de privacidad del sitio: los términos y la política
  // de la plataforma se ven desde el login (ADR 0011). Ruta en español: el
  // footer le suma el prefijo del idioma. Textos en src/data/legal.js (y
  // legal.en.js, legal.pt.js).
  legales: [{ texto: 'Política de privacidad', href: '/privacidad/' }],
  pie: 'Todos los derechos reservados.',
  // Créditos de las fotos reales de "Lo que hace VigIA" (Wikimedia
  // Commons): los piden sus licencias Creative Commons. Van al pie, junto
  // al copyright, no en el medio de la página.
  creditosFotos: {
    // En el pie va un solo renglón: los autores enlazan a la ficha de cada
    // foto (con su licencia exacta, que queda anotada abajo) y las
    // licencias se nombran una vez al final.
    prefijo: 'Fotos:',
    sufijo: '(CC BY y CC BY-SA, vía Wikimedia Commons)',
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

// Textos de la interfaz que no son de una sección: header, botón de
// WhatsApp, gráficos, chat de ejemplo y rótulos de los videos.
export const UI = {
  saltar: 'Saltar al contenido',
  inicio: 'inicio',
  menu: [
    // Desplegable con las secciones del recorrido (se abre al dejar el
    // cursor encima); el título lleva al problema. "Inicio" vuelve arriba de
    // todo (el hero no tiene título propio): más a mano que el logo. Los
    // nombres dicen qué hay en cada sección, no repiten sus títulos
    // (decisión 61).
    {
      label: 'Producto',
      href: '/#problema',
      hijos: [
        { label: 'Inicio', href: '/#inicio' },
        { label: 'El problema', href: '/#problema' },
        { label: 'Qué vigila', href: '/#que-hace' },
        { label: 'Cómo te avisa', href: '/#como-funciona' },
      ],
    },
    { label: 'Impacto', href: '/#impacto' },
    { label: 'Nosotros', href: '/#nosotros' },
    // Contacto lleva a Preguntas, que abre con el CTA y sigue con el footer
    // de contacto: las dos son "Contacto" en el menú.
    { label: 'Contacto', href: '/#preguntas' },
    // Página propia (no una sección de la home): va al final.
    { label: 'Educación', href: '/educacion/' },
  ],
  header: {
    idioma: 'Idioma',
    modoClaro: 'Modo claro',
    modoOscuro: 'Modo oscuro',
    activarClaro: 'Activar modo claro',
    activarOscuro: 'Activar modo oscuro',
    cambiarTema: 'Cambiar entre modo claro y oscuro',
    whatsapp: 'Escribinos por WhatsApp',
    ingresar: 'Ingresar',
    ingresarLabel: 'Ingresar a la plataforma',
    abrirMenu: 'Abrir menú',
    cerrarMenu: 'Cerrar menú',
  },
  widget: {
    saludo: 'Hola',
    saludoLabel: 'saludo',
    pregunta: '¿En qué podemos ayudarte?',
    boton: 'Escribinos por WhatsApp',
    nota: '',
  },
  graficos: {
    conVigia: {
      titulo: 'Agua del suelo · Lote 12',
      descripcion: `El agua útil del suelo baja día a día. El pronóstico muestra que va a cruzar el umbral del cultivo en 14 días, y ${VIGIA} envía la alerta antes.`,
      pronostico: 'Pronóstico',
      umbral: 'Umbral del cultivo',
      aguaUtil: 'Agua útil',
      hoy: 'Hoy',
      porWhatsApp: 'Por WhatsApp',
      alertaEnviada: 'Alerta enviada',
      alerta: 'Estrés hídrico en 14 días',
    },
    sinVigia: {
      titulo: `Agua del suelo · sin ${VIGIA}`,
      descripcion:
        'Sin pronóstico ni alertas, el agua útil cruza el umbral del cultivo sin que nadie avise. El estrés se detecta a campo seis días después.',
      umbral: 'Umbral del cultivo',
      aguaUtil: 'Agua útil',
      rindePerdido: 'Rinde perdido',
      loVesACampo: 'Lo ves a campo',
      tarde: 'Se ve a campo 6 días tarde',
      tardeTexto: 'El bioinsumo ya no llega a tiempo.',
    },
  },
  chat: {
    label: `Ejemplo de alerta de ${VIGIA} por WhatsApp`,
    estado: 'Alertas de tus lotes',
    escribiendo: 'escribiendo…',
    hoy: 'Hoy',
    mensaje: 'Mensaje',
  },
  // Rótulo de capítulo sobre cada video (MediaStory).
  videos: {
    problema: 'Sin aviso · el daño se ve a campo',
    resolucion: 'Con el aviso · se aplica a tiempo',
  },
  // Aviso junto a enlaces a páginas que no existen en este idioma (vacío
  // en español: todas existen).
  soloEspanol: '',
};

// Página 404 (única: GitHub Pages sirve un solo 404.html).
export const NO_ENCONTRADA = {
  titulo: 'Página no encontrada',
  texto: 'La página que buscás no existe.',
  volver: 'Volver al inicio',
};
