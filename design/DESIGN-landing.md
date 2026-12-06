# saluxly.com — Diseño y especificación de la landing page

> **Rediseño del 6 de diciembre de 2026 (rama `redesign-2026-12`, decisiones de Gus).** La página se reduce a lo que invita a suscribirse: (1) no se menciona PubMed ni de dónde vienen los artículos, ni Scimago, ni los idiomas, ni "the original paper, as the journal published it"; (2) el lema "Let the papers find you." es el titular y el cierre, con "find you." en cursiva ámbar; (3) el impulso recorre la marca de conducción conforme se baja la página; (4) los pasos son Scroll your feed · Tap a paper · Start reading; (5) sección nueva "Not another AI."; (6) precios con dos opciones, Free y Premium anual, y un interruptor discreto Yearly / Monthly que muestra el precio mensual; (7) insignias oficiales de App Store y Google Play y botón "Open web app"; (8) el cambio de idioma queda solo en el pie y desaparece la franja "Ver en español"; (9) "No ads" se menciona en pequeño; (10) el pie ya no lleva la frase de la NLM ni la página dice dónde abren los demás artículos: eso vive en los textos legales. Se quitan las secciones Declaración, Where every paper comes from y Founder. Las secciones 4, 5 y 9 de este documento ya describen el rediseño; los tableros de `reference/` y `screenshots/` siguen mostrando la versión anterior.
>
> **Revisión del 17 de octubre de 2026.** Cambios respecto a la primera entrega: (1) no hay formulario de lista de espera ni servicio externo; en su lugar, botón "Email us" y la invitación a escribir a contact@saluxly.com; (2) la prueba gratuita es la oferta introductoria nativa de la App Store (7 días, en los dos planes), por lo que desaparece "No card needed" y el texto pasa a "Try it free for 7 days"; (3) la app **no** genera resúmenes con IA ni responde preguntas: "Aa" muestra los datos del artículo y el abstract publicado, y "AI" envía el PDF a la app de IA que el usuario elija mediante la hoja de compartir. Se corrigieron el paso 3 de "How it works", el bloque 3 de "Product", la fila de precios y la pantalla `screens/screen-summary@2x.png`. Los párrafos de más abajo ya incorporan estos cambios.

Diseño del 17 de octubre de 2026. Sustituye por completo la página actual de `saluxly-landing`. La referencia visual son los tableros "Landing page, desktop", "Landing page, phone", "Legal page template", "Support and delete account", "Share image" y "Hero after launch" del lienzo de diseño; aquí van en `reference/` como HTML y en `screenshots/` como PNG.

El sitio es estático (GitHub Pages), sin frameworks, sin analítica, sin cookies, en tres idiomas. Debe sentirse como la app: mismo sistema de color, tipografía y motivos.

## 1. Objetivo

Antes del lanzamiento: explicar Saluxly en cinco segundos, generar confianza (procedencia de los artículos, licencias, sin anuncios, sin rastreo) y captar correos para la lista de espera. Después del lanzamiento: lo mismo, con los botones de las tiendas en lugar del formulario. Siempre: cumplir lo que Apple y Google exigen (privacidad, términos, soporte, borrar cuenta).

## 2. Principios de diseño

1. **El papel es el material.** Páginas color crema con la maqueta real de una revista, con sombra, sobre el fondo oscuro cálido. Todo lo demás retrocede.
2. **La fibra conecta.** El motivo de conducción de la marca (nodo → fibras → nodos) une el titular con el producto en el hero y recorre los tres pasos. No es decoración: significa que la señal llega al lugar correcto.
3. **Contención editorial.** Titulares en serif con frases completas, en sentence case. Sin etiquetas en mayúsculas, sin tarjetas idénticas, sin iconos genéricos. Jerarquía por tamaño, medida de línea y líneas finas.
4. **Verdad específica.** Cifras y hechos reales. Lo que no hacemos, dicho claro. Honestidad sobre la IA.
5. **Una sola audacia.** La composición del hero. El resto, disciplinado.

## 3. Sistema

### Color
| Nombre | Valor | Uso |
|---|---|---|
| Fondo | `#17100C` | fondo de página, `theme-color` |
| Superficie | `#221712` | campos, paneles, columna destacada de precios |
| Línea | `#37271F` | todas las líneas de 1 px |
| Texto | `#F6ECE3` | titulares y texto principal |
| Texto 2 | `#BFAEA2` | párrafos |
| Texto 3 | `#9A877B` | notas, pies, metadatos |
| Ámbar | `#D76821` | botones, fibras, borde de la columna destacada |
| Ámbar claro | `#FB9338` | nodos, números de paso, iconos de acción, enlaces |
| Ámbar oscuro | `#AB3402` | solo dentro del gradiente del nodo |
| Tinta | `#1E0E05` | texto sobre botones ámbar |
| Papel | `#F8F6F2` | páginas de PDF |
| Resaltado | `#FFD3A3` | subrayado en la página de PDF |

Sin otros colores. Las "cabeceras" de revista en las miniaturas usan `#1F4E79`, `#1E6B52`, `#7A1F2B`, `#4B3A8C`, `#8A5A12`, como en la app.

### Tipografía
- **Newsreader** (serif, con eje óptico): titulares, títulos de artículo, nombres de revista en cursiva, cifras de precio, cita del fundador. Peso 500 para titulares, 400 para la cita.
- **Hanken Grotesk** (sans): todo lo demás. 400 texto, 500 navegación, 600 énfasis, 700 botones.
- Autoalojar ambas como woff2 con subconjunto latino, con `font-display: swap` y `preload` de los dos archivos principales. Nada de Google Fonts en producción (evita una conexión a terceros y coincide con la política de privacidad).

Escala de escritorio (px / line-height):
- H1 hero 86 / 0.98, letter-spacing −1.5
- H2 sección 46 / 1.1
- H3 bloque de producto 38 / 1.1; paso 28 / 1.15; fila 22–24 / 1.2
- Entradilla 21 / 32 (hero), 18 / 28 (secciones), 17.5 / 27 (bloques)
- Texto 16 / 24; notas 13.5–14 / 20
- Cita del fundador 32 / 1.3

Escala móvil: H1 50 / 0.98; H2 32 / 1.1; H3 28 / 1.1 (producto), 24 (pasos); texto 15–15.5 / 22–23; cita 23 / 1.32.

Medida: párrafos de 440 a 640 px en escritorio, nunca más de 72 caracteres por línea.

### Retícula y espacio
- Escritorio: contenido de 1200 px centrado, márgenes mínimos de 120 px a 1440. A partir de 1600 el contenido no crece; a menos de 1200 los márgenes bajan a 48 px; tableta (≤ 1024) una columna con el móvil como guía; móvil márgenes de 20 px.
- Secciones separadas por una línea de 1 px y 88 px de relleno vertical (44 en móvil).
- Radios: botones y campos 27 px (pastilla); paneles de producto 30 px; teléfono 46 px; chips 17–19 px; columna destacada de precios 16 px.

### Componentes
- **Botón primario:** pastilla ámbar, texto tinta 700. Alturas 44 (nav), 54 (formularios). Hover: ámbar claro. Foco: anillo de 2 px `#FB9338` con 3 px de separación. Sin flechas.
- **Campo de correo:** pastilla de superficie con borde línea; placeholder `you@hospital.org` en Texto 3; foco con borde ámbar.
- **Chips:** 34–38 px, borde línea, texto Texto 2; activo: fondo ámbar y texto tinta.
- **Filas de datos:** sin tarjetas; cada fila con línea superior de 1 px, dos columnas (título serif a la izquierda, texto a la derecha).
- **Teléfono:** marco de 10 px `#0B0705`, radio 46, sombra `0 40px 90px rgba(0,0,0,.6)`. En producción contiene capturas reales de la app; mientras no existan, las imágenes de `screens/`.
- **Página de PDF:** ver `reference/`; en producción es una imagen (PNG 2x o SVG) exportada del tablero, con rotación −7° y sombra `0 30px 60px rgba(0,0,0,.55)`.
- **Hoja en contorno:** la de `design/icons/external-sheet-dark.svg` de la app.
- **Marca de conducción:** SVG vectorial de la app; versión grande y tenue detrás del hero (reposo al 13 %, lo ya encendido al 60 %). La marca viva es `src/partials/pulse.html`: una capa en reposo y una capa encendida cuyos trazos se dibujan según `--p` (0 a 1).

## 4. Estructura y texto (inglés)

El texto vigente es el de `src/i18n/en.json`; español (de México) y portugués (de Brasil) lo traducen en `es.json` y `pt.json`. Aquí va lo esencial de cada sección.

### Barra
- Marca (SVG + "Saluxly", con "ly" en ámbar) a la izquierda.
- Enlaces: How it works · Pricing · Questions (anclas). Sin selector de idioma.
- Derecha: botón "Get the app" (ancla `#get`, la sección final con las tres maneras de entrar).
- Al desplazarse 80 px: la barra pasa a 64 px de alto, fondo `#17100C` al 85 % con desenfoque, línea inferior.
- Móvil: marca y botón de menú. El menú es una hoja a pantalla completa con los tres enlaces en serif de 30 px y los botones de tienda.

### Hero
- H1 en dos líneas: **Let the papers** / ***find you.*** (la segunda en cursiva, ámbar claro).
- Entradilla: A daily feed of review articles, chosen for your specialty. Open one and read.
- Insignias oficiales "Download on the App Store" y "Get it on Google Play" (en el idioma de la página, sin redibujar) y botón de contorno "Open web app".
- Nota pequeña: Free to start · 7-day free trial of Premium · No ads.
- Visual: teléfono con el feed; página de PDF inclinada a la que llega la fibra que sale del final del titular (la fibra va anclada a "find you.", en cualquier idioma y tamaño); marca de conducción grande detrás, que se enciende con el primer medio alto de pantalla de desplazamiento.

### How it works
- H2: Three steps. That’s all.
- Escritorio: la marca de conducción a la izquierda, fija mientras pasan los pasos, y el impulso la recorre de nodo sinusal a Purkinje conforme se baja. Móvil: la marca va en una franja fija bajo la barra. Cada paso se aclara al entrar.
  1. **Scroll your feed.** Review articles picked for your specialty, new every day. Visual: dos filas del feed, la segunda desvaneciéndose.
  2. **Tap a paper.** The one that catches your eye. Keep the others for later with a heart. Visual: una fila tocada, con el corazón activo.
  3. **Start reading.** Highlight what matters, add notes, and pick up where you left off. Visual: página de PDF pequeña.

### Not another AI
- H2: Not another AI.
- ChatGPT, Claude and the others already answer questions well. Saluxly does the part that comes first: it puts the right paper in front of you.
- And then, if you want, tap AI and send it to the assistant you already use: for a summary, questions, a quiz, whatever you need.
- Visual: página pequeña → botón "AI" → tres fibras a los chips Summarize it · Ask a question · Quiz me. Solo nombres en texto, sin logotipos de terceros.

### Product
- H2: Built for how you read. Entradilla: Short on time, long on standards.
- Tres bloques alternando visual y texto:
  1. **Chosen for you, not for advertisers.** (pantalla: feed; aquí va "No ads, no sponsors", en texto corrido)
  2. **Read it your way.** Subrayados, notas, retomar donde te quedaste, guardar con un corazón. (pantalla: lector)
  3. **Search that speaks medicine.** (pantalla: buscador; en la captura la etiqueta del segundo resultado dice "Free to read")
- La lectura sin conexión existe pero no se destaca.

### Made for the way you practice
- H2: Made for the way you practice. Entradilla: Physicians, residents, students, dentists, nurses and dietitians. Forty-plus specialties. Pick yours in the first minute and change them whenever you like.
- Chips con las especialidades (la lista real de la app, en orden alfabético) y "and more" / "and 26 more" en móvil. Sin filas por profesión.

### Pricing
- H2: Start free. Go unlimited when you’re ready. Entradilla: Every feature is in the free plan. Premium takes the daily limits away, and your first 7 days are free.
- Dos paneles: **Free** ($0 · No card. No time limit. · 3 articles a day, 3 searches a day, 30 papers in your feed each day, Highlights, notes and send to your AI, No ads · botón de contorno "Get the app") y **Premium**, destacado (borde ámbar; Unlimited articles, Unlimited searches, An endless feed, Everything in Free · botón "Start your free week").
- Sobre los paneles, a la derecha, un interruptor pequeño **Yearly / Monthly** (dos radios y CSS, sin JavaScript), con Yearly elegido. Yearly: "$2.92 a month", "Billed $34.99 once a year, after a 7-day free trial." y la etiqueta "Best value · Save 41%". Monthly: "$4.99 a month", "Billed every month, after a 7-day free trial.", sin etiqueta. El cobro real siempre se dice junto al precio: nada se esconde.
- Nota: Prices in US dollars; local prices and taxes may vary. After the free trial, subscriptions renew automatically until cancelled. Cancel anytime from the App Store, Google Play or your web subscription portal.
- Móvil: Premium primero, Free debajo. Los dos botones llevan a `#get`.

### Questions
- H2: Questions, answered. Acordeón con `<details>`/`<summary>`, el primero abierto, icono "+" en ámbar claro que gira 45° al abrir.
- Siete preguntas: textbook or clinical reference · how the free trial works · how to cancel · which devices · does Saluxly use AI · hospital or university login · what we do with your data. Ninguna explica de dónde vienen los artículos ni los idiomas.

### Final (`#get`)
- Marca de conducción centrada, que se enciende al entrar en pantalla; el lema repetido como H2; entradilla "Free to start. Set up in a minute."; las dos insignias y "Open web app".

### Footer
- Marca; texto: Saluxly is a reading tool for health professionals. It is not a medical device and does not provide medical advice. © 2026 Saluxly, Inc.
- Enlaces: Privacy policy · Terms of service · Support · Delete your account. Correo contact@saluxly.com. Debajo, pequeño: English · Español · Português (el único cambio de idioma del sitio).

## 5. Comportamiento

### Contacto (sustituye al formulario de lista de espera)
- No hay formulario ni servicio externo de formularios. Los dos lugares (hero y cierre) muestran el botón "Email us" (`mailto:contact@saluxly.com?subject=Saluxly%20launch`) y el texto que invita a escribir a contact@saluxly.com. Nada se envía desde la página; no hay endpoint, ni campo trampa, ni estados de envío.

### Idiomas
- Tres páginas estáticas generadas desde una plantilla y tres diccionarios JSON: `/` (en), `/es/` y `/pt/`. `hreflang` cruzado y `x-default` en las tres, `lang` correcto en `<html>`, `canonical` por idioma.
- Sin redirección automática y sin franja de oferta de idioma. El cambio de idioma son tres enlaces pequeños en el pie; la página no menciona los idiomas en ningún otro lugar.
- El enlace conserva la sección (ancla) al cambiar de idioma y recuerda la elección (localStorage).

### Movimiento
- Una sola secuencia al cargar el hero, en CSS: la fibra se dibuja (stroke-dashoffset, 900 ms) y la página de PDF entra deslizándose 24 px con un fundido (500 ms, retraso 500 ms).
- **El impulso sigue al desplazamiento.** Cada marca viva lleva `--p` de 0 a 1 (`src/site.js`): la del hero con el primer medio alto de pantalla, la de los tres pasos mientras pasan, la del cierre al entrar. Los tramos de cada fibra son los de la tabla de conducción de la app (sinusal → aurículas → nodo AV → His → ramas → Purkinje). Sin JavaScript todas las marcas están completas.
- Movimiento que responde al usuario: apertura del acordeón, hoja del menú, desplazamiento suave a las anclas.
- `prefers-reduced-motion: reduce` desactiva todo lo anterior salvo los cambios de estado: las marcas se muestran completas y los pasos a plena opacidad.

### Móvil
- Barra fija de 64 px.
- Objetivos táctiles mínimos de 44 px. Sin desplazamiento horizontal a 360 px.

### Después del lanzamiento
- Un indicador en la configuración (`LAUNCHED = true`) cambia los dos bloques de contacto por los botones de tienda: "Download on the App Store" (y "Get it on Google Play" cuando Android esté publicado), con los recursos oficiales de Apple y Google sin redibujar, y un código QR al enlace de la App Store solo en escritorio. Ver el tablero "Hero after launch".
- La nota del hero es "Free to start · 7-day free trial of Premium · No ads". Las insignias están en `assets/img/app-store-badge-{en,es,pt}.svg` y `google-play-badge-{en,es,pt}.png`, tal como las entregan Apple y Google.
- Después, con reseñas reales en las tiendas, se puede añadir una franja de citas con permiso; nunca testimonios inventados.

## 6. Páginas

| Ruta | Contenido | Idiomas |
|---|---|---|
| `/`, `/es/`, `/pt/` | landing | 3 |
| `/privacy.html` | política de privacidad, plantilla "Legal page" | inglés |
| `/terms.html` | términos de servicio, misma plantilla | inglés |
| `/support.html` (+ `/es/`, `/pt/`) | soporte y borrar cuenta, tablero "Support" | 3 |
| `/delete-account.html` | redirección permanente a `/support.html#delete` (Google Play pide una dirección estable; conservar la actual) | — |
| `/404.html` | marca, "This page isn't here." y enlace a la portada | inglés |

Las páginas legales se publican con el texto final de los documentos "Saluxly Privacy Policy" y "Saluxly Terms of Service"; hasta entonces, la plantilla con el texto actual de esos documentos marcado como borrador no se publica (la página vieja de Termly se queda hasta tener el texto final). Las páginas legales llevan índice lateral fijo, "At a glance" en un panel, tablas con el estilo de filas del sitio y fecha de vigencia.

## 7. Metadatos y SEO
- `<title>`: "Saluxly — Let the papers find you" (en); "Saluxly — Que los artículos te encuentren" (es, revisar con Gus); "Saluxly — Deixe os artigos encontrarem você" (pt, revisar).
- `<meta name="description">` por idioma, 150–160 caracteres, a partir de la entradilla del hero.
- Open Graph y Twitter Card con `og/og-image.png` (1200 × 630, exportado del tablero "Share image"); `theme-color` `#17100C`.
- JSON-LD: `Organization` (Saluxly, Inc., contact@saluxly.com) y `SoftwareApplication` (categoría MedicalApplication, sistemas iOS, Android y Web, precio desde 0 USD).
- `sitemap.xml`, `robots.txt`, favicon SVG + PNG 32/180/512 a partir de la marca de conducción, `manifest.webmanifest` mínimo.

## 8. Rendimiento y accesibilidad
- Presupuesto: HTML + CSS + JS < 120 KB; imágenes del hero < 400 KB en total (WebP con PNG de respaldo, 2x solo donde se ve). Sin librerías externas. Lighthouse ≥ 95 en las cuatro categorías, en móvil.
- Contraste AA en todo: Texto 2 sobre fondo ≈ 9:1, Texto 3 ≈ 5.6:1, tinta sobre ámbar ≈ 7:1.
- Enlace "Skip to content", landmarks (`header`, `main`, `nav`, `footer`), encabezados en orden, foco visible, acordeón accesible por teclado, sin formularios.
- Sin analítica, sin cookies, sin fuentes ni scripts de terceros. Por eso no hay banner de cookies.

## 9. Lo que no debe aparecer
- PubMed, PubMed Central, NLM, NIH o Scimago: ni logotipos ni menciones en la landing. La procedencia, las licencias y la frase de cortesía viven en los textos legales y en la pantalla Data sources de la app.
- Los idiomas de la app, "the original paper, as the journal published it" o dónde abren los artículos que no están en la app.
- Logotipos de ChatGPT, Claude u otras IA: solo sus nombres en texto.
- Precios escondidos: el cobro real (anual o mensual) siempre junto a la cifra.
- Testimonios, cifras de usuarios o reseñas inventadas.
- Botones de tienda antes de que la app esté publicada.
- Precios distintos de $4.99 al mes y $34.99 al año.

## 10. Archivos de este paquete
- `reference/*.html`: los seis tableros, listos para abrir en un navegador.
- `screenshots/*.png`: los tableros renderizados.
- `screens/screen-*@2x.png`: las cuatro pantallas de la app (feed, lector, resumen, buscador) a 780 × 1600, para usar dentro del marco de teléfono hasta tener capturas reales.
- `og/og-image.png`: imagen para compartir, 1200 × 630.

## 11. Repositorio
- Se eliminan: `paywall*.html`, `fix_heart.sh`, `heart_anatomy.png`, `.DS_Store`, las capturas que se cargaban de Google Play y el formulario antiguo. `heart_saluxly.png` se sustituye por el SVG de la marca.
- Se conservan: `CNAME`, `saluxly-logo.svg` (si coincide con la marca de la app; si no, se exporta de nuevo), la ruta `/delete-account.html`.
- Estructura sugerida: `src/` (plantilla, diccionarios, estilos, scripts), `build.py` o `build.mjs` que genera la raíz publicable, `assets/`. GitHub Pages sigue sirviendo la raíz del repositorio.
