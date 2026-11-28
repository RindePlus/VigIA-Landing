---
name: vigia-landing-structure
description: Estructura, copy y afirmaciones de la landing de Vig iA Bioestrés. Usala cada vez que agregues, quites, reordenes o redactes una sección, un título, un CTA, una pregunta frecuente o un texto de src/data/vigia.js, y antes de aprobar cualquier copy. En este repo reemplaza la Parte A (estrategia y estructura) de landing-page-design; la Parte B (sistema visual) sigue vigente.
---

# Estructura y contenido de la landing de Vig iA Bioestrés

Esta skill decide **qué dice la página y en qué orden**. Cómo se ve lo deciden `landing-page-design` (Parte B) y las traducciones de `CLAUDE.md` ("Diseño — sistema visual").

## Fuentes de verdad

Leelas antes de tocar contenido, en este orden:

1. [`doc/landing/MODULO_VIGIA.md`](../../../doc/landing/MODULO_VIGIA.md), **sección 10**: qué se puede afirmar del producto y qué no. Si un texto no tiene respaldo ahí, no va.
2. [`doc/landing/ESTRUCTURA_LANDING.md`](../../../doc/landing/ESTRUCTURA_LANDING.md): secciones, orden, copy aprobado, medios y decisiones.
3. `src/data/vigia.js`: el copy implementado. El markup no lleva texto propio.
4. `src/data/vigia.en.js` y [`doc/landing/TRADUCCION_EN.md`](../../../doc/landing/TRADUCCION_EN.md): la versión en inglés (mismas claves) y su glosario y reglas.
5. `src/data/vigia.pt.js` y [`doc/landing/TRADUCCION_PT.md`](../../../doc/landing/TRADUCCION_PT.md): la versión en portugués de Brasil (mismas claves) y su glosario y reglas.

Si el pedido contradice estas fuentes, avisá antes de escribir y proponé actualizar el documento primero.

## La oferta

**Un público, una acción.**

- **Público:** productores (extensivos e intensivos, en secano o bajo riego) y asesores agronómicos.
- **Problema:** el estrés hídrico y térmico se ve a campo cuando el rinde ya está comprometido.
- **Promesa:** Vig iA Bioestrés te avisa con días de margen, por ambiente, para aplicar el bioinsumo o regar a tiempo.
- **Acción única:** **Contactanos para empezar a usar Vig iA**. Abre WhatsApp para agendar una demo de 20 minutos con los lotes del cliente. Mismo texto en el hero y en Preguntas (el cierre).
- **Tipo de página:** relato largo con hero (tipo B de `landing-page-design`): hay que educar sobre el estrés invisible antes de pedir la acción.

## Estructura fija

```
1. Hero (con el carrusel de clientes) · 2. El problema · 3. Lo que hace VigIA · 4. La solución    ← recorrido del mismo lote (.vg-journey)
6. Impacto · 7. Sobre nosotros
8. Preguntas frecuentes + cierre (CTA bajo el título) · 9. Otros módulos · 5. Frase destacada (cierra la página, decisión 65) · Footer
```

| Sección | Trabajo que hace | No hace |
|---|---|---|
| 1. Hero | Resultado + para quién + CTA + gráfico animado. | Listar funciones. |
| 2. El problema | Por qué el estrés se detecta tarde, ser preventivo y el umbral que decide el usuario (tres razones, decisión 65). | Contar funciones del producto más allá del umbral. |
| 3. Lo que hace VigIA | Cuatro tarjetas con foto: etapas y picos de estrés, todo el ciclo, el riego y un bioinsumo para cada estrés. Cuentan también las cuatro alertas y su acción. | Explicar canales o pasos (eso es Cómo funciona). |
| 4. La solución | Canales (plataforma y WhatsApp) y, debajo, cómo lo hace (tres pasos en fila). | Detallar fórmulas. |
| 5. Frase destacada | Una idea en tres renglones, grande. | Llevar botón ni título. |
| 6. Impacto | Datos medidos en campo: cuatro indicadores, con el desglose de grano y carbono por cultivo. | Repetir lo que hace el producto. |
| 7. Sobre nosotros | Las personas detrás del producto, con foto y logo de su empresa. | Inventar cargos o trayectorias. |
| Clientes (en 1) | Carrusel de logos al pie del hero, justo debajo de la primera pantalla (aparece al bajar) y sin título a la vista (decisiones 59 y 62). | Sumar socios (van en Sobre nosotros). |
| 8. Preguntas | Objeciones reales: sensores, carga, cultivos, canales, secano. | Respuestas de más de 40 palabras. |
| Cierre (en 8, bajo el título) | Una línea chica que sigue al título ("¿Te quedó alguna duda? Escribinos.") + el mismo CTA. | Un CTA distinto; volver a ser una sección propia. |
| 9. Otros módulos | Cultivos de servicio y carry-over de herbicidas, al final de la página, sin título a la vista (decisión 65). | Llevar CTA propio. |

Cambiar el orden, sumar o quitar una sección es una **decisión de estructura**: se acuerda con el usuario y se registra en `ESTRUCTURA_LANDING.md` (tabla "Decisiones") antes de tocar código.

## Reglas de contenido

**Nunca:**
- Inteligencia artificial: "IA", "modelos", "algoritmos", "machine learning". "Vig iA" es sólo marca.
- Imágenes satelitales, índices espectrales (NDVI, NDRE, NDWI), drones.
- Estrés biótico: plagas, enfermedades, fungicidas, insecticidas. Tampoco estrés nutricional.
- Mapas, "diagnóstico", "prescripción", "manejo variable".
- Herbicidas. Única excepción: el carry-over de herbicidas en los otros módulos del final de la página, como módulo de Vig iA y con enlace, sin nombrar a RindePlus (decisiones 46 y 65).
- Que Vig iA Bioestrés es parte, producto o "una solución" de Rinde Plus: la plataforma tiene otros socios. Rinde Plus se nombra como lugar para buscar otros servicios (decisión 40).
- Productos o marcas de insumos. Las acciones son genéricas: bioinsumo o riego.
- Números que no salgan del motor. Sí valen: 4 días, 14 días, 210 días, USD/mm. Excepción: los resultados medidos en campo de la sección Impacto, siempre con fuente (decisión 19).

**Siempre:**
- **Vig iA Bioestrés** en títulos, SEO y cierre; "Vig iA" solo cuando ya se nombró. Con espacio, como en el logo (decisión 65). En `src/data/` se escribe con las constantes `MARCA` y `VIGIA`, que llevan un espacio duro entre "Vig" e "iA"; nunca "VigIA", "VigiA" ni "Vigia" en el copy.
- Alertas en dos canales: la plataforma y WhatsApp, presentado como disponible.
- "Por ambiente" cuando hables de precisión dentro del lote.
- Voseo rioplatense, frases cortas, beneficio primero y después la prueba.
- Sin guiones dentro de las frases. Sin exclamaciones. Mayúscula sólo al inicio de los títulos.

**Ante una afirmación nueva:** buscala en MODULO_VIGIA §10.2 (capacidades) y §10.4 (copy revisado). ✅ va tal cual, ⚠️ va con la redacción indicada, ❌ no va. Si no está, preguntá.

## Presupuesto de texto

| Elemento | Máximo |
|---|---|
| Título del hero | 10 palabras |
| Bajada del hero | 35 palabras |
| Título de sección | 8 palabras |
| Bajada de sección | 30 palabras |
| Tarjeta, paso o ítem | 20 palabras |
| Ítems por lista | 3 o 4 |
| Respuesta de FAQ | 40 palabras |

Si un texto no entra, se recorta la idea, no la letra. Excepción: el copy que viene de las notas de los encargados (decisión 65) va tal cual, aunque pase el máximo.

## Medios

- **Interfaz en código** (gráficos, alertas, celular): SVG y CSS dentro de `MediaStory.astro`.
- **Campo en video:** sólo en El problema (`problema.mp4`) y Cómo funciona (`resolucion.mp4`). El hero no lleva video.
- Un medio por sección, sin texto dentro del video, sin drones ni HUD.
- Nuevos clips: el proceso está en `media-src/PROMPTS_VIDEOS.md` y `media-src/PROMPTS_IMAGENES.md`, junto con el material crudo (todo fuera del repo).

## Cómo trabajar un cambio de contenido

1. Ubicá la sección en `ESTRUCTURA_LANDING.md` y el respaldo en MODULO_VIGIA §10.
2. Si cambia el copy aprobado, actualizá primero el documento y después `src/data/vigia.js`.
3. Hacé el mismo cambio en `src/data/vigia.en.js` y `src/data/vigia.pt.js`, adaptado (no literal) con el glosario de `TRADUCCION_EN.md` y `TRADUCCION_PT.md`. Si aparece un término o una frase nueva que no va literal, sumala al documento con el porqué.
4. El markup (`src/views/HomePage.astro`) sólo lee de `src/data/`.
5. SEO: si cambia el hero o las preguntas, revisá `<title>`, la meta description y el JSON-LD `FAQPage` (en los tres idiomas).
6. Cerrá con `self-review-checklist`.

## Checklist de contenido

- [ ] Cada afirmación tiene respaldo en MODULO_VIGIA §10.
- [ ] Sin IA, satélite, biótico, mapas, Herbicidas ni marcas de insumos.
- [ ] Un solo CTA principal, con el mismo texto en el hero y en el cierre (en Preguntas).
- [ ] Presupuesto de texto respetado.
- [ ] "Vig iA Bioestrés" en títulos, SEO y cierre.
- [ ] Copy en `src/data/`, no en el markup.
- [ ] El cambio está también en `vigia.en.js` y `vigia.pt.js`, adaptado según `TRADUCCION_EN.md` y `TRADUCCION_PT.md` y con las mismas afirmaciones.
- [ ] `ESTRUCTURA_LANDING.md` refleja lo implementado.
