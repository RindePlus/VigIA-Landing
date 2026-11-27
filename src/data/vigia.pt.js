// Contenido en portugués de Brasil: mismas claves que src/data/vigia.js
// (español, la fuente). Es una adaptación, no una traducción palabra por
// palabra: cada término y frase está explicado en
// doc/landing/TRADUCCION_PT.md (glosario y reglas). En resumen:
// - Portugués de Brasil del agro, tratamiento "você", unidades métricas.
// - "lote" → talhão, "ambiente" → zona de manejo, "agua útil" → água
//   disponível, "etapa" → estádio, "bioinsumo" → bioestimulante (estrés
//   abiótico; "bioinsumo" en Brasil incluye el control biológico de
//   plagas), "secano" → sequeiro, "cultivos de servicio" → plantas de
//   cobertura, "rinde" → produtividade, "campaña" → safra.
// - Las mismas afirmaciones que en español (skill vigia-landing-structure):
//   sin IA, satélite ni estrés biótico; acciones genéricas (bioestimulante o
//   irrigación).

import { buildWhatsAppUrl } from './social';
import { HA_TOTAL, GRANO_T, CO2_DESTACADO, formateador, filasImpacto } from './impactoDatos';
import imgEstres from '../assets/quehace/picos-maiz-sequia.webp';
import imgSiembra from '../assets/quehace/ciclo-maiz-directa.webp';
import imgAgua from '../assets/quehace/riego-pivote-michigan.webp';
import imgBioinsumos from '../assets/quehace/bioinsumo-pulverizadora-soja.webp';

// La marca no se traduce (ver TRADUCCION_PT.md, "Marca"). En portugués
// lleva artículo masculino en la frase: "o Vig iA". Misma grafía que en
// español: "Vig iA" con espacio duro entre "Vig" e "iA".
export const VIGIA = 'Vig\u00A0iA';
export const MARCA = `${VIGIA} Bioestrés`;

// El equipo atiende en español: la nota lo aclara debajo del botón del
// cierre y en el botón flotante, como en inglés (TRADUCCION_PT.md).
export const CTA = {
  texto: `Fale com a gente para começar a usar o ${VIGIA}`,
  mensajeWhatsApp: `Olá, quero começar a usar o ${MARCA}`,
  nota: 'Estamos na Argentina e nossa equipe responde em espanhol.',
};

export const WHATSAPP_URL = buildWhatsAppUrl(`Olá, quero mais informações sobre o ${VIGIA}`);

export const SEO = {
  titulo: `${MARCA} · Alertas de estresse hídrico e térmico`,
  descripcion:
    'Alertas de estresse hídrico e térmico por zona de manejo, com dias de antecedência para aplicar o bioestimulante ou irrigar. Na plataforma e pelo WhatsApp.',
};

// 1. Hero
export const HERO = {
  // "Pérdida" se concreta como perda de produtividade, como en inglés.
  titulo: 'Detecte o estresse nas suas lavouras antes que ele vire perda de produtividade',
  subtitulo: 'Decisões com dados.',
  // "Cultivos extensivos" → grandes culturas.
  bajada: `Com o ${MARCA}, você acompanha cada zona de manejo desde antes do plantio e durante todo o ciclo das grandes culturas. Com dados atuais e a previsão do clima, ele emite alertas antes de o estresse hídrico e térmico aparecer na lavoura. Agindo nesses momentos, você evita perdas de produtividade e de qualidade.`,
};

// 2. El problema
export const PROBLEMA = {
  titulo: 'Quando a lavoura mostra o estresse, a produtividade já foi perdida',
  bajada: 'Se você vê no campo, o dano já está feito.',
  razones: [
    {
      id: 'pronostico',
      titulo: 'A previsão regional não conhece o seu talhão',
      // "Etapa" → estádio (fenológico), el término agronómico en Brasil.
      texto: 'Não sabe quanta água ainda resta no seu solo nem em que estádio está a sua lavoura.',
    },
    {
      id: 'preventivo',
      titulo: 'Ser preventivo para ser eficaz',
      texto: 'Proteger a lavoura com bioestimulantes é prepará-la para atravessar períodos de condições adversas.',
    },
    {
      // "Estado fenológico" → estádio fenológico; "umbral" → limite.
      id: 'umbral',
      titulo: 'Você decide qual é o limite de estresse que a sua lavoura suporta',
      texto: 'Você pode programá-lo de acordo com a necessidade de cada estádio fenológico.',
    },
  ],
};

// 3. Lo que hace VigIA
export const QUE_HACE = {
  // "Campaña" → safra.
  titulo: `O ${MARCA} monitora a sua lavoura o ciclo inteiro`,
  bajada:
    'Acompanha cada zona de manejo do pré-plantio ao fim do ciclo, definindo a janela ideal para mitigar o estresse.',
  puntos: [
    {
      id: 'picos',
      titulo: 'Detecta estádios e picos de estresse',
      texto: 'Por meio do déficit hídrico e do déficit de pressão de vapor.',
      imagen: imgEstres,
      // "Manchones" → reboleiras, como se dice en la lavoura.
      alt: 'Milho em plantio direto com as folhas enroladas pela seca',
    },
    {
      id: 'siembra',
      titulo: 'Em todo o ciclo da cultura',
      texto: 'Informa a evolução da água no solo desde antes do plantio até o fim do ciclo, permitindo focar nos estádios críticos.',
      imagen: imgSiembra,
      alt: 'Milho recém-emergido em plantio direto sobre palhada',
    },
    {
      id: 'agua',
      titulo: 'Facilita as decisões de irrigação',
      texto: 'Permite conhecer o balanço hídrico em tempo real, tornando eficiente a irrigação suplementar.',
      imagen: imgAgua,
      alt: 'Pivô central irrigando uma lavoura de soja',
    },
    {
      id: 'bioinsumo',
      titulo: 'Um bioestimulante para cada estresse',
      // "Mitigador" → bioestimulante: la acción es genérica (glosario).
      texto: 'Ao identificar o tipo e a duração do estresse, permite definir o tipo de bioestimulante a aplicar.',
      imagen: imgBioinsumos,
      alt: 'Pulverizador autopropelido em uma lavoura de soja',
    },
  ],
};

// Otros módulos, al final de la página (después de las preguntas).
export const MODULOS = {
  titulo: `Mais do ${MARCA}`,
  items: [
    {
      id: 'servicio',
      // "Cultivos de servicio" → plantas de cobertura; "secado" → dessecação.
      pregunta: 'Trabalha com plantas de cobertura?',
      texto: `O ${VIGIA} também acompanha o consumo de água delas frente ao pousio e indica o momento da dessecação.`,
      enlace: { texto: 'Saiba mais sobre plantas de cobertura', href: null },
    },
    {
      id: 'herbicidas',
      pregunta: 'Aplicou herbicidas residuais?',
      texto: 'Com o acompanhamento do carryover de herbicidas, você sabe quando é seguro plantar a cultura seguinte.',
      enlace: { texto: 'Saiba mais sobre carryover de herbicidas', href: null },
    },
  ],
};

// 4. La solución
export const COMO_FUNCIONA = {
  titulo: 'Alertas a tempo de agir',
  bajada: `O ${VIGIA} acompanha cada zona de manejo, todos os dias. Quando prevê estresse, avisa com antecedência e dá a possibilidade de intervir: aplicar o bioestimulante ou irrigar.`,
  canales: [
    {
      id: 'whatsapp',
      titulo: 'No seu WhatsApp',
      texto: 'O alerta é imediato: o aviso chega no celular com a ação sugerida.',
    },
    {
      id: 'plataforma',
      titulo: 'Na plataforma',
      // DPV: misma sigla en portugués (déficit de pressão de vapor).
      texto: 'Cada alerta é explicado pelo balanço hídrico, o DPV e o estádio fenológico.',
    },
  ],
  tituloPasos: 'Como funciona',
  pasos: [
    // "Se cargan tus lotes": voz pasiva neutral, igual que en español
    // (pregunta abierta 1: quién hace el alta).
    { id: 'lotes', titulo: 'Seus talhões são cadastrados', texto: 'Zonas de manejo, solo e cultura. O clima se conecta sozinho.' },
    { id: 'calculo', titulo: 'Calcula todos os dias', texto: 'Balanço hídrico e DPV comparados aos limites da sua cultura.' },
    { id: 'alerta', titulo: 'Avisa a tempo', texto: 'Você registra chuvas e irrigações, e o cálculo se ajusta.' },
  ],
  mensaje: {
    alerta: 'Estresse hídrico em 14 dias',
    lote: 'Talhão 12 · Zona 2',
    accion: 'Planeje irrigação ou bioestimulante.',
    hora: '07:30',
    resuelta: 'Resolvido a tempo',
  },
};

// 5. Frase destacada. Misma lógica de colores: *verde* (a tiempo), _rojo_
// (tarde).
export const FRASE = ['Proteja a sua lavoura.', 'Se o bioestimulante chega *antes* do estresse,', 'a sua lavoura agradece.'];

// 6. Impacto. Mismos números que en español (impactoDatos.js), con formato
// de Brasil (20.000).
const fmt = formateador('pt-BR');
const FILAS = filasImpacto(fmt, { maiz: 'Milho', soja: 'Soja', trigo: 'Trigo' }, 'Total');

export const IMPACTO = {
  titulo: 'Impacto',
  bajada: 'Mais grãos e mais carbono no solo',
  indicadores: [
    { id: 'hectareas', valor: `+${fmt(HA_TOTAL)}`, unidad: 'ha', texto: 'monitorados' },
    { id: 'efectividad', valor: '96', unidad: '%', texto: 'de efetividade na resposta ao bioestimulante' },
    {
      id: 'grano',
      valor: `+${fmt(GRANO_T)}`,
      unidad: 't',
      // "Grano recuperado": produção que se preservó (no se perdió), como en
      // inglés. "Lotes que no siguieron a VigIA": se dice lo que significa.
      texto: `de grãos preservados frente a talhões que não seguiram o ${VIGIA}`,
      tabla: {
        titulo: 'Produtividade preservada por cultura',
        columnas: ['Cultura', 'Hectares', 'kg/ha a mais', 'Total'],
        filas: FILAS.grano,
        nota: `Diferença de produtividade entre talhões que aplicaram o bioestimulante seguindo os alertas do ${VIGIA} e talhões que não seguiram seus alertas ou recomendações.`,
      },
    },
    {
      id: 'carbono',
      valor: `~${fmt(CO2_DESTACADO)}`,
      unidad: 't',
      texto: 'de CO₂ a mais capturadas no solo',
      tabla: {
        titulo: 'Carbono extra capturado por cultura (t CO₂)',
        columnas: ['Cultura', 'Fixado', 'Volta ao solo', 'Fica estável'],
        filas: FILAS.carbono,
        // "Rastrojo" → palhada.
        nota: 'É o carbono extra da produtividade preservada. Equivale a neutralizar as emissões de cerca de 750 carros por ano. O carbono que fica é o da palhada e das raízes; as raízes contribuem com a parte mais estável.',
      },
    },
  ],
  pista: 'Toque em um indicador para ver o detalhe',
  aviso:
    'Resultados de produtividade medidos em campo ao longo de cinco safras; o carbono é uma estimativa. Cada talhão responde de forma diferente conforme suas zonas de manejo, o manejo e o clima do ano.',
  cerrar: 'Fechar detalhe',
};

// 7. Sobre nosotros
export const NOSOTROS = {
  titulo: `As pessoas por trás do ${MARCA}`,
  bajada: 'Uma equipe que reúne tecnologia agrícola, consultoria agronômica e bioestimulantes.',
  representa: 'Representando',
};

// 8. Clientes
export const CLIENTES = { titulo: 'Quem confia em nós' };

// 9. Preguntas frecuentes
export const PREGUNTAS = {
  // "Lo que suelen preguntarnos": el literal suena forzado como título.
  titulo: 'Dúvidas frequentes',
  // Línea chica sobre el CTA, debajo del título (ahí va el cierre): sigue
  // al título de la sección.
  cierre: 'Ficou com alguma dúvida? Fale com a gente.',
  items: [
    {
      pregunta: 'Preciso de sensores ou estações no campo?',
      respuesta: `Não. O ${VIGIA} usa os dados de clima nas coordenadas de cada talhão. Se você mede chuva ou água no solo, pode registrar e o cálculo se ajusta.`,
    },
    {
      pregunta: 'O que eu preciso cadastrar?',
      respuesta:
        'No início, seus talhões, zonas de manejo e solo são cadastrados. Depois, você só registra os dados de chuvas e irrigações quando acontecem.',
    },
    {
      pregunta: 'Quais culturas ele acompanha?',
      // Grupo de madurez → grupo de maturidade relativa (GMR); centeno,
      // cebada y vicia → centeio, cevada e ervilhaca.
      respuesta:
        'Soja (com a fenologia ajustada por latitude e grupo de maturidade relativa) e plantas de cobertura: centeio, cevada e ervilhaca.',
    },
    {
      pregunta: 'Como recebo os alertas?',
      respuesta: 'Na plataforma (no painel de cada talhão) e pelo WhatsApp, sem precisar entrar no sistema.',
    },
    {
      // Secano → sequeiro.
      pregunta: 'Funciona em sequeiro?',
      respuesta:
        'Sim. No sequeiro, avisa a tempo de aplicar o bioestimulante. Em áreas irrigadas, também monta um plano mensal de irrigação com o custo.',
    },
  ],
};

// "Educación" → Conteúdos: así se llama la sección en los sitios de producto
// de Brasil ("Educação" suena a institución educativa).
export const EDUCACION = {
  titulo: 'Conteúdos',
  bajada: `Estamos preparando conteúdos sobre estresse hídrico e térmico, bioestimulantes e uso da água, para você aproveitar melhor o ${MARCA}.`,
  volver: 'Voltar ao início',
};

export const PRECIOS = {
  titulo: 'Preços',
  bajada: `Estamos definindo os planos do ${MARCA}. Fale com a gente e contamos mais.`,
  boton: 'Consultar preços',
  mensajeWhatsApp: `Olá, quero conhecer os preços do ${MARCA}`,
};

export const FOOTER = {
  // Footer simple (logo y redes arriba, pie abajo). Rinde Plus va como
  // enlace junto a las redes, sin decir que VigIA es de Rinde Plus: la
  // plataforma tiene otros socios.
  rindeplus: { enlace: 'Visite a Rinde Plus', href: 'https://rindeplus.com' },
  ubicacion: 'Localização',
  navLegales: 'Legal',
  // Ruta en español: el footer le suma /pt.
  legales: [{ texto: 'Política de privacidade', href: '/privacidad/' }],
  pie: 'Todos os direitos reservados.',
  // Créditos de las fotos reales de "Lo que hace VigIA" (Wikimedia
  // Commons): los piden sus licencias Creative Commons.
  creditosFotos: {
    // En el pie va un solo renglón: los autores enlazan a la ficha de cada
    // foto (con su licencia exacta, que queda anotada abajo) y las
    // licencias se nombran una vez al final.
    prefijo: 'Fotos:',
    sufijo: '(CC BY e CC BY-SA, via Wikimedia Commons)',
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
  saltar: 'Pular para o conteúdo',
  inicio: 'início',
  menu: [
    {
      label: 'Produto',
      href: '/pt/#problema',
      hijos: [
        { label: 'Início', href: '/pt/#inicio' },
        { label: 'O problema', href: '/pt/#problema' },
        { label: 'O que monitora', href: '/pt/#que-hace' },
        // Os alertas: "Como te avisa" mezcla el te con el você del sitio.
        { label: 'Os alertas', href: '/pt/#como-funciona' },
      ],
    },
    { label: 'Impacto', href: '/pt/#impacto' },
    { label: 'Quem somos', href: '/pt/#nosotros' },
    // Contacto lleva a Preguntas, que abre con el CTA y sigue con el footer
    // de contacto: las dos son "Contacto" en el menú.
    { label: 'Contato', href: '/pt/#preguntas' },
    { label: 'Conteúdos', href: '/pt/educacion/' },
  ],
  header: {
    idioma: 'Idioma',
    modoClaro: 'Modo claro',
    modoOscuro: 'Modo escuro',
    activarClaro: 'Ativar modo claro',
    activarOscuro: 'Ativar modo escuro',
    cambiarTema: 'Alternar entre modo claro e escuro',
    whatsapp: 'Fale com a gente pelo WhatsApp',
    ingresar: 'Entrar',
    ingresarLabel: 'Entrar na plataforma',
    abrirMenu: 'Abrir menu',
    cerrarMenu: 'Fechar menu',
  },
  widget: {
    saludo: 'Olá',
    saludoLabel: 'aceno',
    pregunta: 'Como podemos ajudar?',
    boton: 'Fale com a gente pelo WhatsApp',
    nota: 'Nossa equipe responde em espanhol.',
  },
  graficos: {
    conVigia: {
      titulo: 'Água no solo · Talhão 12',
      descripcion:
        `A água disponível no solo cai dia a dia. A previsão mostra que ela vai cruzar o limite da cultura em 14 dias, e o ${VIGIA} envia o alerta antes.`,
      pronostico: 'Previsão',
      umbral: 'Limite da cultura',
      aguaUtil: 'Água disponível',
      hoy: 'Hoje',
      porWhatsApp: 'Pelo WhatsApp',
      // "Alerta" es masculino en portugués.
      alertaEnviada: 'Alerta enviado',
      alerta: 'Estresse hídrico em 14 dias',
    },
    sinVigia: {
      titulo: `Água no solo · sem ${VIGIA}`,
      descripcion:
        'Sem previsão nem alertas, a água disponível cruza o limite da cultura sem ninguém avisar. O estresse é percebido no campo seis dias depois.',
      umbral: 'Limite da cultura',
      aguaUtil: 'Água disponível',
      rindePerdido: 'Produtividade perdida',
      loVesACampo: 'Você vê no campo',
      tarde: 'Aparece no campo 6 dias tarde',
      tardeTexto: 'O bioestimulante já não chega a tempo.',
    },
  },
  chat: {
    label: `Exemplo de alerta do ${VIGIA} no WhatsApp`,
    estado: 'Alertas dos seus talhões',
    escribiendo: 'digitando…',
    hoy: 'Hoje',
    mensaje: 'Mensagem',
  },
  videos: {
    problema: 'Sem alerta · o dano aparece no campo',
    resolucion: 'Com o alerta · aplicado a tempo',
  },
  soloEspanol: 'Somente em espanhol',
};

export const NO_ENCONTRADA = {
  titulo: 'Página não encontrada',
  texto: 'A página que você procura não existe.',
  volver: 'Voltar ao início',
};
