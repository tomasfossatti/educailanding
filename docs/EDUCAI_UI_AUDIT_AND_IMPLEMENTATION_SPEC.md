# Educai: auditoría de UI/UX y especificación de implementación del rediseño

| | |
|---|---|
| Versión | 1.0 |
| Fecha | 30 de noviembre de 2026 |
| Alcance | Sitio público: Inicio, Resultados, Funcionamiento técnico, Quién soy y página 404 |
| Código auditado | `main` @ `b00a979` (es el commit publicado en producción, ver 0.1) |
| Sitio auditado | https://educaiapp.vercel.app |
| Capturas de referencia ("antes") | `docs/auditoria-ui/capturas/` |
| Destinatario | La IA que va a implementar el rediseño, y quien la supervise |

---

## 0. Cómo usar este documento

### 0.0 Reglas para quien implementa

1. Este documento es la fuente de verdad visual. Si algo del código actual contradice una decisión de acá, gana el documento; si el documento no dice nada sobre un detalle, se conserva lo que hay en `main`.
2. **No se cambia ningún texto de `content/`**. Las únicas cadenas nuevas permitidas son las de interfaz listadas en 7.3 (botón de menú y aviso de pestaña nueva).
3. Las recomendaciones de estructura o contenido están separadas en el **Anexo A** con identificadores `E-n`. No se implementan salvo que el usuario las apruebe de forma explícita.
4. Todo color, tamaño, espacio, radio, sombra y duración sale de los tokens de la Sección 4. En `app/globals.css` no puede quedar ningún valor hexadecimal fuera de los bloques de tokens.
5. Las medidas son exactas. Se tolera ±1 px por redondeo del navegador.
6. Se respeta `CLAUDE.md`: textos en español rioplatense con voseo, contenidos en `content/`, tokens en `app/globals.css`, entrega por pull request a `main` y `npm run build` sin errores antes de abrirlo.
7. No se agregan dependencias a `package.json`. La única incorporación es una familia tipográfica de Google Fonts cargada con `next/font/google`, que ya forma parte de Next.

### 0.1 Verificación de la versión publicada

Antes de comparar código y sitio se verificó qué versión está en producción, usando la API de Vercel y el historial del repositorio.

| Dato | Valor verificado |
|---|---|
| Dominio indicado por el usuario | `educaiapp.vercel.app` |
| Proyecto de Vercel que lo sirve | `educai-sitio` (dominios: `educaiapp.vercel.app` y `educai-sitio.vercel.app`) |
| Deployment de producción vigente | `dpl_76nHtekUBGKZ7aRCvBYJFQmcAAbT`, creado el 19/11/2026 a las 21:03 UTC |
| Origen del deployment | Git, rama `main`, commit `b00a979` ("Merge pull request #3") |
| `educai-sitio.vercel.app` | Responde `308` y redirige a `educaiapp.vercel.app` |

**Discrepancia del README.** El README de `main` ya indica `https://educaiapp.vercel.app` como producción y aclara que la dirección anterior sigue funcionando. La referencia a `https://educai-sitio.vercel.app` como producción aparece en versiones viejas del README (commits `68502a8` y `4cc0642`), que siguen vigentes en las ramas `claude/new-session-ea49n7`, `claude/fervent-maxwell-u9zynq` y `claude/blissful-cray-4aao3k`. Los dos dominios pertenecen al mismo proyecto y sirven el mismo deployment, de modo que la diferencia se explica por ramas que nunca recibieron la actualización del README.

**Estado de las ramas.**

| Rama | Estado | Relación con producción |
|---|---|---|
| `main` (`b00a979`) | Vigente | Es lo publicado. **Esta especificación se basa en esta rama.** |
| `claude/practical-keller-m4fv44` | Fusionada (PR #2 y #3) | Ya está en `main` |
| `claude/new-session-ea49n7` | Fusionada (PR #1) | Versión original violeta, reemplazada |
| `claude/fervent-maxwell-u9zynq` | PR #4 abierto | Especificación "el cuaderno del docente". Parte de `4cc0642`, anterior al rediseño monocromático de `main` |
| `claude/blissful-cray-4aao3k` | PR #5 abierto | Implementación de esa especificación. Parte de `4cc0642`: no contiene `lib/`, `content/seo.ts`, `llms.txt`, las fotos `.webp` ni los datos estructurados. Fusionarlo hoy revertiría trabajo publicado |
| `claude/sleepy-mccarthy-erd735` | Rama de esta auditoría | Se adelantó a `b00a979` (fast-forward) y suma solo este documento y las capturas |

La decisión sobre los PR #4 y #5 le corresponde al usuario y está planteada como `E-0` en el Anexo A.

### 0.2 Método y limitaciones

**Método.**

- Capturas con Chromium (Playwright) en modo headless, viewport de 900 px de alto y anchos de 1440, 1280, 768 y 390 px, densidad 1, página completa, modo claro. En modo oscuro se capturó la primera pantalla de cada página a 1440 y 390 px.
- Mediciones con `getComputedStyle` y `getBoundingClientRect`: tamaños de letra efectivos, altura de header y de cada sección, posición del CTA, áreas táctiles y desborde horizontal.
- Contrastes calculados con la fórmula de luminancia relativa de WCAG 2.2.
- Recorrido de teclado en Inicio: orden de foco y visibilidad del anillo.
- Maqueta descartable (fuera del repositorio) con los tokens propuestos, para validar la dirección en 1440, 768 y 390 px y en modo oscuro (3.9).
- Lectura completa de `app/`, `components/`, `content/`, `lib/`, `app/globals.css`, `package.json`, `README.md` y `CLAUDE.md` en `b00a979`. `npm run typecheck` y `npm run build` pasan sin errores en ese commit.

**Limitaciones (lo que no se pudo inspeccionar).**

- Solo se probó en Chromium. No hubo pruebas en Safari, Firefox ni dispositivos físicos.
- No se usó un lector de pantalla real (VoiceOver o NVDA). La semántica se revisó en el código.
- El formulario del piloto es un Google Form externo (`forms.gle`). Su interfaz queda fuera del alcance.
- El video de YouTube, Instagram y el sitio personal son externos y no se auditaron.
- No hay analítica disponible. Las observaciones sobre conversión son de criterio profesional, sin datos de uso que las respalden.
- Los estados `hover` y `active` se revisaron en el CSS. Solo se capturó el hover del CTA principal y el foco por teclado.
- El sitio no tiene formularios, acordeones, carruseles ni menús desplegables propios, así que esos componentes se especifican desde cero donde el rediseño los necesita.

### 0.3 Convenciones de identificadores

| Prefijo | Significado |
|---|---|
| `P-nn` | Problema del inventario (Sección 2) |
| `I-n`, `R-n`, `T-n`, `Q-n`, `N-n` | Sección de Inicio, Resultados, Funcionamiento técnico, Quién soy y 404 (Sección 5) |
| `C-nn` | Componente compartido (Sección 6) |
| `F-n` | Fase del plan de implementación (Sección 8) |
| `E-n` | Recomendación de estructura o contenido que requiere aprobación (Anexo A) |

Medidas de grilla usadas en todo el documento (con los tokens nuevos de la Sección 4):

| Rango | Ancho útil | Columnas | Separación | Ancho de columna | Spans frecuentes |
|---|---|---|---|---|---|
| Escritorio (≥1280 px) | 1200 px | 12 | 24 px | 78 px | 4 col = 384 · 5 = 486 · 6 = 588 · 7 = 690 · 8 = 792 · 9 = 894 |
| Escritorio chico (1024–1279 px) | viewport − 64 | 12 | 24 px | variable | — |
| Tablet (640–1023 px; referencia 768) | 704 px | 6 | 20 px | ≈100,7 px | 2 col = 221 · 3 = 342 · 4 = 463 |
| Celular (<640 px; referencia 390) | 350 px | 4 | 16 px | 75,5 px | 2 col = 167 |

---

## SECCIÓN 1. Resumen ejecutivo

### 1.1 Diagnóstico general

El sitio está bien construido y es honesto con los datos, pero visualmente no tiene identidad propia. En la PR #2 se reemplazó la primera versión violeta por un sistema monocromático cuyos valores (`#0a0a0a`, `#171717`, `#ededed`, `#a1a1a1` y el azul de foco `#0068d6` / `#52a8ff`) son los grises y el azul del sistema Geist de Vercel, y la tipografía también es Geist. El resultado se lee como una plantilla de producto para desarrolladores. Nada en la superficie visual remite a educación, a docentes ni a Educai, y eso se nota justo en un sitio que tiene que convencer a docentes e instituciones de sumarse a un piloto.

El segundo problema es de jerarquía. Las diez secciones de Inicio usan el mismo patrón (título a la izquierda, texto gris de 16 px, filetes de 1 px), así que el ojo no distingue el problema, la evidencia ni el pedido de acción. El dato más fuerte del sitio, "+11 aprobados", se muestra a 40 px, más chico que los datos de contexto ("25 de 29" a 54,72 px). El cierre, que es el momento de conversión, tiene el mismo fondo blanco que una pregunta frecuente.

El tercero es de adaptación: el header ocupa 137 px en un celular de 390 px, con "Quién soy" solo en una segunda línea; una clase de grilla inexistente (`t-4`) rompe tres composiciones en tablet; y las páginas llegan a 11.352 px de alto en celular sin un header fijo que mantenga visible el CTA.

### 1.2 Fortalezas que hay que conservar

- **Arquitectura limpia.** Todo el texto vive en `content/`, los tokens están en `:root` de `app/globals.css`, los componentes son chicos y no hay librerías de UI (solo `next`, `react` y `react-dom`).
- **Grilla y escala de espacio ya formalizadas.** 12, 6 y 4 columnas con clases `d-*` y `t-*`, y una escala de 4 px (`--space-1` a `--space-32`) que el código respeta.
- **Visualización de datos rigurosa.** Las barras usan escalas comunes (0 a 47 estudiantes, 0 a 100 %), muestran el valor en texto, no dependen solo del color y tienen equivalente textual para lectores de pantalla.
- **Honestidad explícita.** "Observación sin grupo control", "Todavía no implementado" y "Especificado, todavía no construido" son activos de credibilidad poco comunes en el sector.
- **Base accesible.** Enlace para saltar al contenido, foco visible de 2 px con contraste 5,31:1, `lang="es-AR"`, jerarquía de encabezados correcta y soporte de `prefers-reduced-motion`.
- **SEO y GEO completos.** Metadatos por página, JSON-LD, `llms.txt`, imágenes Open Graph generadas con el mismo sistema.
- **Rendimiento.** Páginas estáticas, imágenes con `next/image` y fuentes con `next/font`.

### 1.3 Debilidades principales

| # | Debilidad | Evidencia |
|---|---|---|
| 1 | Identidad visual prestada | Paleta y tipografía del sistema Geist de Vercel; `--accent` es igual a `--text-primary` |
| 2 | Jerarquía plana | 10 secciones con el mismo patrón; "+11" a 40 px contra "25 de 29" a 54,72 px; H1 de internas (52 px) igual al H2 de cierre |
| 3 | Énfasis que no sigue a la narrativa | La explicación del producto va en gris a 16 px y la historia personal en negro a 21 px; el problema, la evidencia y el pedido de acción comparten el mismo patrón visual |
| 4 | Conversión débil | CTA negro igual a cualquier otro botón; cierre sin contenedor; header no fijo en páginas de hasta 11.352 px |
| 5 | Adaptación deficiente | Header de 137 px a 390 px; clase `t-4` inexistente; flujo de datos que se corta en tres renglones en celular |
| 6 | Accesibilidad mejorable | Áreas táctiles de 18 a 26 px; serie gris de las barras a 2,84:1; enlaces que abren pestaña nueva sin aviso |

### 1.4 Oportunidades

1. **Una identidad que nace del aula.** El verde pizarrón como color de marca, la tiza amarilla como único resaltado y el papel cálido como fondo convierten al sitio en algo reconocible sin caer en lo escolar.
2. **La evidencia como protagonista visual.** El sitio ya tiene datos bien construidos; con una escala de cifras y un resaltado único, "+11 aprobados" puede ser la imagen central de Inicio y de Resultados.
3. **Voz humana con tipografía editorial.** Una serif contemporánea para títulos y citas acompaña el tono personal del texto ("Soy estudiante, hijo y nieto de docentes") y la seriedad de un trabajo presentado en congreso.
4. **Conversión sin agregar texto.** Header fijo, CTA con color propio y un panel de cierre diferenciado mejoran el recorrido hacia el formulario sin tocar una palabra.

### 1.5 Magnitud del cambio

Se reescribe el bloque de tokens y buena parte de `app/globals.css`, se modifica el marcado de 6 componentes (`Header`, `Footer`, `Button`, `Section`, `Closing`, `Codes`), se reestilizan otros 4 solo con CSS (`ProductView`, `Sequence`, `Bars`, `PhotoFrame`), se crean 2 componentes chicos (`Wordmark`, `Icons`), se ajustan las 4 páginas y la 404, y se recolorean el ícono, el logo y las imágenes Open Graph. No cambia la arquitectura, no cambia el contenido y no se agregan dependencias.

---

## SECCIÓN 2. Inventario de problemas

Prioridad: **Alta** (afecta identidad, conversión o rompe la composición), **Media** (degrada claridad o accesibilidad), **Baja** (refinamiento o deuda técnica). Las capturas están en `docs/auditoria-ui/capturas/`.

| ID | Ubicación | Problema | Impacto | Solución propuesta | Prioridad |
|---|---|---|---|---|---|
| P-01 | Global, `app/globals.css` `:root` | La paleta repite los valores del sistema Geist de Vercel (`#0a0a0a`, `#171717`, `#ededed`, `#a1a1a1`, foco `#0068d6`). No hay color de marca: `--accent: var(--text-primary)`. Captura: `antes-inicio-1440-pantalla1.jpg` | El sitio se percibe como plantilla de producto para desarrolladores; no hay recuerdo de marca; el CTA no se distingue de otros elementos negros | Paleta "Pizarrón" de 4.1: marca `#1D4A39`, resaltado `#F2C94C`, neutros cálidos | Alta |
| P-02 | Global, tipografía | Una sola familia (Geist) para títulos, cuerpo y datos, con tracking de −0,045em en el display | Sin voz propia; idéntico a plantillas de Next.js | Newsreader para H1, H2, citas y cierre; Geist para interfaz y datos; Geist Mono para etiquetas (4.2) | Alta |
| P-03 | Inicio I-5 y Resultados R-1, `.delta__value` | "+11" usa `--type-section` (40 px a 1440) y los datos secundarios usan `--type-stat` (54,72 px). Captura: `antes-resultados-1440.jpg` | El resultado principal del test pierde contra la duración y la cantidad de estudiantes | Nuevo `--type-stat-hero` (56→96 px) para el delta y `--type-stat` reducido a 40→64 px | Alta |
| P-04 | Resultados, Funcionamiento técnico, `Closing` | El H2 del cierre usa `.title` (52 px), el mismo tamaño que el H1 de esas páginas | Dos títulos compiten como principales | El título de cierre pasa a `.h2` dentro de un panel de contraste (C-13) | Media |
| P-05 | Global, separación entre secciones | Algunas secciones llevan filete (`.rule`: borde + 64 px) y otras solo 96 px vacíos. En Inicio, "Producto" → "Ciclo" no tiene filete y "Modelo" → "Por qué me importa" sí | Ritmo irregular; parece que faltan o sobran divisiones | Regla automática de separación (5.0.1) y eliminación de `.rule` a nivel página | Media |
| P-06 | Global, `.label` | Etiquetas a 14 px, peso 500, gris `#5c5c5c`, en minúscula: "Para el estudiante", "Lo que ve el docente" | Las etiquetas se confunden con leyendas y no ordenan la lectura | Etiqueta en Geist Mono 13 px, peso 500, color de marca (C-06) | Media |
| P-07 | Global, cuerpo de texto | La explicación del producto va en gris a 16 px (`.secondary`) y la historia personal en negro a 21 px (`.prose--lede`) | El énfasis está invertido respecto de la decisión que tiene que tomar el docente | Cuerpo a 17 px; las dos audiencias del producto en texto primario dentro de tarjetas (I-4) | Media |
| P-08 | Header, todas las páginas | El header no es fijo. Altura de página a 1440: Inicio 6.996 px, Técnico 6.477, Quién soy 5.506, Resultados 3.142; a 390: 10.523, 11.352, 7.526 y 4.632 | El CTA "Sumarme al piloto 2027" sale de la vista después de la primera pantalla | Header fijo de 64 px (≥1024) y 56 px (<1024) con fondo translúcido (C-01) | Alta |
| P-09 | Header ≤860 px | El header pasa a dos renglones: 106 px de alto a 768 y 137 px a 390 (15 % de una pantalla de 900). A 390, "Quién soy" queda solo en un renglón. Captura: `antes-inicio-390-pantalla1.jpg` | Ocupa espacio de la primera pantalla y se ve roto | Menú desplegable por debajo de 1024 px (C-03) | Alta |
| P-10 | Header, enlaces | Enlaces de navegación de 26 px de alto; marca "Educai" de 53 × 18 px | Por debajo de los 44 px recomendados para uso táctil | Áreas de 44 px de alto mínimo (C-01, C-02) | Media |
| P-11 | Footer | Enlaces de 18 a 23 px de alto; sin separador superior; una sola línea gris de 14 px | Cierre de página pobre y difícil de tocar en celular | Footer con filete, dos filas y enlaces de 44 px (C-24) | Media |
| P-12 | Botones, `.button` | El botón principal y el de la navegación son `#171717`; el hover es `opacity: 0.86`; no hay estado `active`; el borde del secundario (`#e0e0e0`) tiene 1,32:1 sobre blanco. Captura: `antes-hover-cta-1440.jpg` | El CTA no se jerarquiza; el secundario parece deshabilitado; no hay respuesta al presionar | Botón principal verde con hover, active y foco definidos; secundario con borde de 3,37:1 (C-04) | Alta |
| P-13 | Botones y enlaces externos | El formulario, YouTube y el sitio personal abren pestaña nueva (`target="_blank"`) sin aviso visual ni textual | Desorienta, en especial a usuarios de lector de pantalla | Ícono ↗ y texto oculto "(se abre en una pestaña nueva)" (C-04, C-05) | Media |
| P-14 | Grilla tablet, `.t-4` | `t-4` se usa en `app/resultados/page.tsx` (figura de aprobados) y dos veces en `app/quien-soy/page.tsx` (foto de apertura y foto TEDx), pero no existe en el CSS. Capturas: `antes-quien-soy-768.jpg`, `antes-resultados-768.jpg` | A 768 px la foto de apertura de Quién soy mide 720 × 900 px; en Resultados, "+11" queda apretado en 2 columnas con 4 vacías al lado | Definir `.t-1` a `.t-6` (4.9) y ajustar spans por página | Alta |
| P-15 | Global, media queries | Cortes en 640/641, 760, 860 y 1024/1025 px | Comportamientos que cambian en anchos distintos según el componente | Tres rangos: <640, 640–1023 y ≥1024, más 1280 para gutter (4.9) | Baja |
| P-16 | Gráficos, `--chart-muted` | La serie de contexto `#8f8f8f` sobre la pista `#f0f0f0` da 2,84:1 | No cumple WCAG 1.4.11 (3:1 para objetos gráficos) | `--chart-muted: #6E7B74` sobre `--chart-track: #ECE8DF` = 3,62:1 | Media |
| P-17 | Inicio I-1, `ProductView` | La vista de producto es gris sobre gris, sin marca, y se percibe como wireframe. Es la única representación del producto en el sitio | No transmite que hay un producto funcionando | Panel elevado con burbuja del estudiante en verde y barras en color de marca (C-14) | Alta |
| P-18 | Inicio I-1, H1 | El título se parte por la coma en dos `span` de bloque, pero a 1280 y 1440 el primero se corta y quedan tres renglones ("Si la IA ya lo / sabe todo, / ¿para qué ir a clase?") | Corte poco cuidado en la primera línea | `text-wrap: balance` en cada `span` (I-1) | Baja |
| P-19 | Inicio I-2, tensión | En celular, "Docentes" y "Nosotros, los estudiantes" se repiten cuatro veces cada uno en gris de 14 px; las dos voces no se diferencian | Lectura monótona; cuesta seguir quién habla | Marcadores de voz con color y fichas por par (I-2) | Media |
| P-20 | Inicio I-3, cita | La única franja de contraste es `#0a0a0a`; en modo oscuro se invierte a `#ededed`. Captura: `antes-oscuro-inicio-1440-cita.jpg` | En oscuro, la franja aparece como un bloque claro que encandila | Franja verde `#1D4A39` en ambos modos (C-11) | Media |
| P-21 | Inicio I-4, producto | Las dos audiencias (estudiante y docente) y las cuatro reglas tienen el mismo peso visual | El corazón de la propuesta no se distingue de sus principios | Audiencias en tarjetas elevadas; reglas con filete (I-4) | Media |
| P-22 | Inicio I-5, ciclo | El "Aporte innovador" solo se marca con un filete superior de 2 px | El diferencial del método pasa desapercibido | Panel de lectura clave con fondo `--surface-highlight` (C-15) | Media |
| P-23 | Inicio I-7, modelo | La nota "Todavía no implementado" va con un borde gris de 2 px a la izquierda | La advertencia más importante del modelo de negocio es poco visible | Nota en panel con fondo secundario y borde izquierdo de 3 px (C-08) | Baja |
| P-24 | Inicio I-8 e I-9; Quién soy Q-2 | Bloques de dos columnas con el H2 solo a la izquierda: a 1440 queda una columna vacía de 400 a 1.000 px de alto | Composición desbalanceada; el título desaparece al leer la columna derecha | H2 fijo (`position: sticky`) en la columna izquierda desde 1024 px (5.0.4) | Media |
| P-25 | Inicio I-9, preguntas frecuentes | Siete respuestas siempre abiertas: 1.200 px a 1440 y 1.632 px a 390 (la sección más alta de Inicio en celular) | Alarga la página y dificulta escanear las preguntas | Acordeón con `<details>` y `<summary>` (C-22) | Media |
| P-26 | Cierre de las 4 páginas, `Closing` | El cierre tiene el mismo fondo que el resto, separado por un filete | El pedido de acción tiene el mismo peso que una sección informativa | Panel de contraste verde con radio de 20 px (C-13) | Alta |
| P-27 | Resultados R-1, contexto | En celular, los tres datos ("2 meses", "47", "20") se apilan y ocupan unos 450 px | Mucho desplazamiento para tres cifras de contexto | Filas compactas: cifra a la izquierda, etiqueta y detalle a la derecha (R-1) | Baja |
| P-28 | Resultados R-4, límites | "Lo que todavía no podemos afirmar" se presenta como texto suelto | Pierde fuerza el bloque que más credibilidad construye | Panel con fondo secundario y dos columnas internas (R-4) | Media |
| P-29 | Técnico T-1, ciclo de 9 pasos | En celular cada paso ocupa unos 166 px: el ciclo suma cerca de 1.500 px | Recorrido largo para pasos de una línea | Lista compacta con índice en columna fija (T-1) | Media |
| P-30 | Técnico T-5, recorrido de los datos | En celular los 7 nodos se reparten en 3 renglones y las flechas "→" quedan al final de renglón apuntando a nada. Captura: `antes-funcionamiento-tecnico-390.jpg` | Se pierde la lectura de flujo, que es el argumento de privacidad | Flujo vertical con flechas ↓ por debajo de 640 px (C-20) | Media |
| P-31 | Técnico T-1, "Construido con" | La tecnología se muestra como un párrafo corrido | Dato técnico poco escaneable | Fila de chips en Geist Mono (C-10) | Baja |
| P-32 | Técnico T-6 y T-7 | Lo especificado y lo pendiente se ve igual que lo construido, salvo la insignia de estado arriba de la sección | Riesgo de leer como existente algo que no lo es | Codificación consistente: filete punteado y círculo vacío para lo no construido; filete sólido y tilde para lo que funciona (C-21) | Media |
| P-33 | Quién soy Q-4, TEDx | Texto en 5 columnas y foto desde la columna 9: quedan 3 columnas vacías entre texto y foto | Composición desbalanceada | Texto en 6 columnas; foto en 4 columnas desde la 9; en tablet, 4 + 2 columnas (Q-4) | Baja |
| P-34 | Fotos | Radio de 6 px en fotos y 12 px en paneles | Inconsistencia de formas | Fotos y paneles con `--radius` (12 px) | Baja |
| P-35 | Iconografía | No hay sistema de íconos; las flechas son caracteres sueltos ("→") | Recursos gráficos improvisados | Cuatro íconos lineales en SVG propio (C-25) | Baja |
| P-36 | Microinteracciones | Solo cambios de opacidad o color en 120 ms; nada responde al presionar ni a la entrada en pantalla | Interfaz estática | Estados de botón, flecha de enlace, acordeón y entrada del menú (4.10, 6) | Baja |
| P-37 | Marca: `app/icon.svg`, `public/logo.png`, `lib/og.tsx` | Íconos e imágenes para compartir en `#171717` y blanco | Al aplicar la nueva paleta quedarían desalineados | Recolorear con los valores de 4.1 (F-7) | Media |
| P-38 | Modo oscuro | La franja de contraste se invierte; la burbuja del estudiante pasa a gris claro | Pierde coherencia con el modo claro | Tokens oscuros de 4.1 | Baja |
| P-39 | Código | `Header` arma el CTA con `<a className="button">` en lugar de `<Button>`; `Closing` crea su propio `<section>`; la marca "Educai" está duplicada en `Header` y `Footer`; `.mono` y `.numeric` no se usan | Duplicación y deuda menor | Refactor de 7.1 | Baja |
| P-40 | `README.md` | "Dónde cambiar cada cosa" describe el sistema monocromático | Queda desactualizado con el rediseño | Actualizar en F-7 | Baja |
| P-41 | Contenido | El CTA del header dice "Sumarme al piloto 2027" y el del cuerpo "Sumate al piloto 2027" | Dos textos para la misma acción | Ver `E-1` (requiere aprobación) | Baja |
| P-42 | Inicio, credibilidad | TEDx, Innova Educa 21, Feria21 y Endeavor aparecen solo en Quién soy y en una respuesta de las preguntas frecuentes | El docente no ve señales de respaldo en la primera mitad de Inicio | Ver `E-2` (requiere aprobación) | Media |

---

## SECCIÓN 3. Dirección visual seleccionada: "Pizarrón y evidencia"

### 3.1 Fundamentos

1. **El producto produce evidencia y el sitio ya la muestra bien.** Educai convierte conversaciones en patrones para que el docente decida; el sitio lo demuestra con escalas comunes, umbrales y límites explícitos, y los resultados se presentaron como póster en un congreso. La dirección toma el registro de una publicación académica accesible: datos limpios, tipografía editorial, mucho aire.
2. **El público son docentes e instituciones.** El lenguaje visual actual está calibrado para desarrolladores. Docentes universitarios y de secundaria, y responsables académicos, reconocen mejor códigos del aula y de lo editorial que los de una consola de despliegue.
3. **El color sale del aula argentina.** El pizarrón verde es un objeto común en las aulas del país y no remite a ninguna empresa de IA. La tiza amarilla funciona como único resaltado. El papel cálido reemplaza al blanco puro y acompaña textos largos.
4. **Diferenciación de categoría.** En productos de IA y edtech predominan el violeta, el azul eléctrico y los gradientes sobre fondo oscuro. Un verde profundo con serif editorial se separa de esa convención sin perder seriedad.
5. **Semántica de datos.** El verde funciona como serie destacada ("con Educai disponible", "aprobados") con connotación positiva. Un rojo de marca, en cambio, pintaría las barras de aprobados con el color de la corrección y del error.
6. **Coherencia con el contenido.** El texto es personal y en primera persona en varios tramos (la abuela con guardapolvo, la madre preparando clases). La serif le da a esos pasajes una voz humana y la sans mantiene la precisión en datos e interfaz.

### 3.2 Personalidad gráfica

Rigurosa, cálida, legible y sobria. En la práctica:

- **Un color de marca y un resaltado.** Verde `#1D4A39` para acción, serie destacada de datos y superficies de contraste. Amarillo tiza `#F2C94C` solo como marca no textual o sobre verde, como máximo una vez por pantalla.
- **Tres familias con roles fijos.** Newsreader para la voz (H1, H2, citas, título de cierre y marca); Geist para la interfaz, el cuerpo y las cifras; Geist Mono para etiquetas, índices y códigos técnicos.
- **Filetes antes que tarjetas.** La estructura editorial con líneas finas se conserva. Las tarjetas elevadas quedan reservadas para cuatro casos: vista de producto, audiencias del producto, panel de menú y panel de cierre.
- **Profundidad mínima.** Sombra solo en la vista de producto y en el panel del menú.
- **Datos protagonistas.** La cifra principal de cada página tiene el tamaño más grande después del H1.

### 3.3 Proporción de uso del color

| Uso | Proporción aproximada de superficie |
|---|---|
| Papel (`--surface-primary`) y tinta (`--text-primary`) | 80 % |
| Neutros secundarios, bordes y franja secundaria | 15 % |
| Verde de marca (botones, serie destacada, franja de cita, panel de cierre) | 4 % |
| Tiza (`--highlight`) y su versión diluida | ≤1 % |

### 3.4 Composición

Se formaliza la grilla editorial asimétrica que el sitio ya insinúa: título en 4 o 5 columnas y texto en 6 o 7 desde la columna 6 o 7. Las secciones de datos usan 7 columnas para el gráfico y 4 para las cifras. El ritmo entre secciones pasa a ser automático (5.0.1).

### 3.5 Superficies y profundidad

| Nivel | Superficie | Uso |
|---|---|---|
| 0 · Plano | `--surface-primary` (papel) | Fondo de todas las páginas |
| 0 · Hundido | `--surface-secondary` | Franjas secundarias, notas, panel de límites |
| 1 · Elevado | `--surface-raised` + `--border-default` (+ `--shadow-raised` en dos casos) | Vista de producto, tarjetas de audiencia, panel de menú, chips |
| 2 · Contraste | `--surface-contrast` (verde) | Franja de la cita en Inicio y panel de cierre en las cuatro páginas |

### 3.6 Recursos gráficos

- **Fotografía.** Solo las fotos reales que ya están en `public/photos/`. Sin bancos de imágenes ni ilustraciones generadas.
- **Íconos.** Cuatro íconos lineales propios en SVG (flecha, flecha externa, tilde y más), trazo de 1,5 px (C-25).
- **Visualizaciones.** Las barras, el rango de valoración, el umbral y el flujo de datos son el recurso gráfico principal y reciben el color de marca.
- **Marca.** Se conserva el ícono actual (cuadrado redondeado con la "E" geométrica) recoloreado en verde. La palabra "Educai" pasa a Newsreader.

### 3.7 Consistencia entre páginas

| Tipo de bloque | Tratamiento en las cuatro páginas |
|---|---|
| Apertura | H1 (display en Inicio y Quién soy; title en internas), bajada `.lede`, metadato en `--text-tertiary` |
| Explicación con título lateral | Dos columnas: H2 fijo a la izquierda y texto a la derecha |
| Lista de conceptos | Ítems con filete superior de 1 px (`.peer--rule`) |
| Lo no construido o pendiente | Filete superior punteado y círculo vacío |
| Lo que funciona | Filete sólido y tilde en verde |
| Cifra principal | `--type-stat-hero` en verde con subrayado de tiza |
| Cifras de contexto | `--type-stat` en `--text-primary` |
| Advertencia o límite | Panel hundido con borde izquierdo de 3 px |
| Lectura clave positiva | Panel con `--surface-highlight` |
| Cita de voz | Newsreader itálica |
| Cierre | Panel verde con un solo botón |

### 3.8 Alternativas evaluadas y descartadas

| Alternativa | Qué proponía | Por qué no se recomienda |
|---|---|---|
| A. Refinar el monocromo actual | Mantener Geist y los grises, ajustar escala y espacios | Es la opción de menor costo, pero deja intacto el problema principal (P-01): el sitio seguiría pareciendo una plantilla de Vercel y el CTA seguiría siendo negro como todo lo demás |
| B. Estética oscura con violeta o gradientes | Fondo oscuro, acentos violetas, brillos | La primera versión del sitio fue violeta (`#5B3FD0`) y se reemplazó en la PR #2. Es el código más común de los productos de IA, no comunica educación y el fondo oscuro dificulta los textos largos (Funcionamiento técnico mide 11.352 px en celular) |
| C. "El cuaderno del docente" (PR #4 y #5) | Papel, birome azul, lápiz rojo, resaltador, renglones, marcas a mano y Fraunces | Tiene calidez, pero los recursos de cuaderno (marcas a mano, resaltador, renglones) empujan hacia un registro escolar que choca con "tecnológico y sofisticado"; usa rojo, que en educación y en datos significa error; suma 12 componentes nuevos; y su implementación parte de una base anterior a `main`. Se conserva una idea: el fondo de papel cálido |
| D. Azul de confianza estilo SaaS | Azul medio, tarjetas con sombra, íconos en círculos | Es indistinguible de la mayoría de las plataformas educativas y de software corporativo; no aporta personalidad |
| E. Serif editorial en todo, sin sans | Newsreader también en cuerpo e interfaz | Pierde la precisión tabular de las cifras (Geist tiene números tabulares) y la sensación tecnológica que el producto necesita |


### 3.9 Maqueta de referencia

Para validar la dirección antes de especificarla se armó una maqueta descartable en HTML, fuera del repositorio, con el bloque de tokens de 4.12 tal cual y las fuentes reales. Sus capturas quedan en `docs/auditoria-ui/referencia/`:

| Archivo | Contenido |
|---|---|
| `maqueta-inicio-claro-1440.jpg` | Header, I-1, inicio de I-2, I-3, I-6, I-10 y footer a 1440 px |
| `maqueta-inicio-claro-768.jpg` | Lo mismo a 768 px (vista de producto con paneles lado a lado) |
| `maqueta-inicio-claro-390.jpg` | Lo mismo a 390 px (header con menú, botones a todo el ancho) |
| `maqueta-inicio-oscuro-1440.jpg` | Modo oscuro a 1440 px |

Sirven para mostrar el carácter de la dirección: proporción de color, combinación de familias, peso de la cifra principal y del panel de cierre. **No son la especificación**: cubren solo una parte de Inicio, simplifican el footer, omiten los marcadores de voz en celular y no incluyen estados ni animaciones. Ante cualquier diferencia, mandan las Secciones 4 a 6.

Comprobaciones hechas sobre la maqueta: los tokens fluidos devuelven los valores de 4.2.2 (72, 56, 44, 40, 96 y 64 px a 1440; 44, 36, 30, 26, 56 y 40 px a 390), Newsreader carga con `opsz` e itálica, y no hay desborde horizontal a 390, 768 ni 1440 px.
---

## SECCIÓN 4. Design system

Los nombres siguen la convención que ya usa el proyecto (`--surface-*`, `--text-*`, `--border-*`, `--chart-*`, `--type-*`, `--space-*`, `--radius*`). Se conservan los nombres existentes cuando el significado no cambia, para que los componentes sigan funcionando, y se agregan los nuevos. Los tokens retirados están en 4.13.

### 4.1 Color

#### 4.1.1 Tokens de color

| Token | Claro | Oscuro | Uso | Contraste verificado |
|---|---|---|---|---|
| `--surface-primary` | `#FAF8F4` | `#0E1512` | Fondo de página (papel) | — |
| `--surface-raised` | `#FFFFFF` | `#141D19` | Vista de producto, tarjetas de audiencia, chips, panel de menú, botón secundario en hover | — |
| `--surface-secondary` | `#F2EEE6` | `#111916` | Franja secundaria, notas, panel de límites, panel del estudiante en la vista de producto | — |
| `--surface-contrast` | `#1D4A39` | `#1D4A39` | Franja de cita y panel de cierre | — |
| `--surface-brand-tint` | `#E3EDE7` | `#1B2A23` | Fondo de códigos técnicos (`DRAFT`, `NO_DATA`) | Texto de marca encima: 8,39:1 / 8,42:1 |
| `--surface-highlight` | `#FBEFC2` | `#3A3215` | Panel de lectura clave ("Aporte innovador") y marcador del umbral | Texto primario encima: 14,37:1 / 10,99:1 |
| `--surface-header` | `rgb(250 248 244 / 0.88)` | `rgb(14 21 18 / 0.88)` | Fondo del header fijo | — |
| `--text-primary` | `#16211C` | `#ECEFEA` | Texto principal | 15,61:1 / 15,95:1 sobre papel |
| `--text-secondary` | `#47534D` | `#AAB5AE` | Texto secundario | 7,58:1 sobre papel; 6,95:1 sobre secundario / 8,75:1 |
| `--text-tertiary` | `#5E6963` | `#8D9992` | Metadatos, leyendas, escalas de gráficos | 5,38:1 sobre papel; 4,94:1 sobre secundario / 6,26:1 |
| `--text-brand` | `#1D4A39` | `#8FD0AE` | Etiquetas, índices, enlace en hover | 9,47:1 sobre papel / 10,40:1 |
| `--text-on-contrast` | `#F7F4EC` | `#F7F4EC` | Texto sobre verde | 9,14:1 |
| `--text-on-contrast-secondary` | `#C9DDD2` | `#C9DDD2` | Texto secundario sobre verde | 7,06:1 |
| `--border-subtle` | `#E8E3DA` | `#1F2A25` | Filetes entre secciones, filas de listas | Decorativo |
| `--border-default` | `#D8D2C6` | `#2C3832` | Bordes de paneles, filetes de ítems, chips | Decorativo |
| `--border-strong` | `#8C877C` | `#5D6B63` | Borde del botón secundario, línea del ciclo, filete punteado | 3,37:1 sobre papel; 3,58:1 sobre blanco / 3,30:1 |
| `--border-on-contrast` | `#446959` | `#446959` | Filetes dentro de superficies verdes | Decorativo |
| `--brand` | `#1D4A39` | `#8FD0AE` | Fondo del botón principal, serie destacada | Blanco encima: 10,04:1 / texto `#0E1512` encima: 10,40:1 |
| `--brand-hover` | `#163A2D` | `#A6DCC0` | Hover del botón principal | 12,52:1 / 12,00:1 |
| `--brand-active` | `#102B21` | `#7BC39D` | Botón presionado | — |
| `--on-brand` | `#FFFFFF` | `#0E1512` | Texto sobre `--brand` | ver `--brand` |
| `--highlight` | `#F2C94C` | `#F2C94C` | Tiza: subrayado de la cifra principal, marcas sobre verde, foco sobre verde | 6,33:1 sobre verde. Sobre papel 1,5:1: **prohibido para texto** |
| `--focus` | `#1D4A39` | `#8FD0AE` | Anillo de foco | 9,47:1 / 10,40:1 |
| `--chart-strong` | `#1D4A39` | `#8FD0AE` | Serie destacada | 7,71:1 sobre la pista / 8,33:1 |
| `--chart-muted` | `#6E7B74` | `#71837A` | Serie de contexto | 3,62:1 sobre la pista; 4,17:1 sobre papel / 3,69:1 |
| `--chart-track` | `#ECE8DF` | `#1F2A25` | Pista de barras | — |

Alias que se conservan para no romper componentes:

| Alias | Valor |
|---|---|
| `--accent` | `var(--brand)` |
| `--accent-hover` | `var(--brand-hover)` |
| `--accent-active` | `var(--brand-active)` |
| `--on-accent` | `var(--on-brand)` |

#### 4.1.2 Redefinición dentro de superficies de contraste

Dentro de `.band--contrast` y `.closing` (fondo verde) se redefinen estos tokens. El patrón ya existe en `main` para `.band--contrast` y se extiende al cierre:

```css
.band--contrast,
.closing {
  background: var(--surface-contrast);
  color: var(--text-on-contrast);
  --text-primary: var(--text-on-contrast);
  --text-secondary: var(--text-on-contrast-secondary);
  --text-tertiary: var(--text-on-contrast-secondary);
  --text-brand: var(--highlight);
  --border-default: var(--border-on-contrast);
  --border-subtle: var(--border-on-contrast);
  --accent: var(--text-on-contrast);
  --accent-hover: var(--on-contrast-button-hover);
  --accent-active: var(--on-contrast-button-active);
  --on-accent: var(--on-contrast-button-text);
  --focus: var(--highlight);
}
```

Los tres tokens `--on-contrast-button-*` están declarados en `:root` (4.12) y no cambian en modo oscuro, porque la superficie verde tampoco cambia.

#### 4.1.3 Reglas de uso del color

1. `--brand` como fondo solo en: botón principal, burbuja del estudiante en la vista de producto, nodo final del flujo de datos y superficies de contraste.
2. `--highlight` nunca como color de texto sobre papel. Usos permitidos: subrayado de la cifra principal (`.delta__value`), marcador de voz de estudiantes en I-2, barra de 48 × 4 px sobre la cita en I-3, etiquetas y foco dentro de superficies verdes.
3. `--surface-highlight` solo en el "Aporte innovador" (I-5) y en el marcador del umbral (T-3).
4. Ningún estado se comunica solo por color: cada uno lleva texto o forma (tilde, círculo vacío, filete punteado).

### 4.2 Tipografía

#### 4.2.1 Familias y pesos

| Rol | Familia | Carga | Pesos usados | Uso |
|---|---|---|---|---|
| Display | Newsreader (variable, ejes `opsz` y `wght`) | `next/font/google`, `subsets: ["latin"]`, `style: ["normal", "italic"]`, `axes: ["opsz"]`, `variable: "--font-newsreader"`, `display: "swap"` | 500 normal, 400 itálica, 600 en la marca | H1, H2, título de cierre, citas, marca "Educai" |
| Sans | Geist (ya cargada) | Sin cambios | 400, 500, 600 | Cuerpo, interfaz, H3, H4, cifras |
| Mono | Geist Mono (ya cargada) | Sin cambios | 400, 500 | Etiquetas (`.label`), índices de pasos, códigos técnicos, chips de tecnología |

Código para `app/layout.tsx` (se suma a las fuentes existentes):

```ts
import { Geist, Geist_Mono, Newsreader } from "next/font/google";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

// <html className={`${geist.variable} ${geistMono.variable} ${newsreader.variable}`}>
```

`font-optical-sizing: auto` (valor por defecto) hace que Newsreader use el corte óptico de display en tamaños grandes. No hay que fijarlo a mano.

#### 4.2.2 Escala tipográfica

Escala fluida entre 390 y 1440 px de viewport. Fórmula de cada `clamp`: mínimo a 390 px, máximo a 1440 px, interpolación lineal.

| Token | 390 px | 1440 px | Valor | Familia y peso | Interlineado | Tracking | Uso |
|---|---|---|---|---|---|---|---|
| `--type-display` | 44 | 72 | `clamp(2.75rem, 2.1rem + 2.667vw, 4.5rem)` | Newsreader 500 | `--leading-display` 1,04 | −0,02em | H1 de Inicio y Quién soy |
| `--type-title` | 36 | 56 | `clamp(2.25rem, 1.786rem + 1.905vw, 3.5rem)` | Newsreader 500 | 1,08 | −0,018em | H1 de Resultados, Funcionamiento técnico y 404 |
| `--type-section` | 30 | 44 | `clamp(1.875rem, 1.55rem + 1.333vw, 2.75rem)` | Newsreader 500 | 1,12 | −0,012em | H2 de sección y título de cierre |
| `--type-quote` | 26 | 40 | `clamp(1.625rem, 1.3rem + 1.333vw, 2.5rem)` | Newsreader 400 itálica | 1,25 | −0,01em | Cita de I-3 |
| `--type-stat-hero` | 56 | 96 | `clamp(3.5rem, 2.571rem + 3.81vw, 6rem)` | Geist 600, números tabulares | 1 | −0,035em | "+11" en I-6 y R-1 |
| `--type-stat` | 40 | 64 | `clamp(2.5rem, 1.943rem + 2.286vw, 4rem)` | Geist 600, números tabulares | 1 | −0,035em | Cifras de contexto |
| `--type-subsection` | 20 | 22 | `clamp(1.25rem, 1.204rem + 0.19vw, 1.375rem)` | Geist 600 | 1,3 | −0,01em | H3 |
| `--type-card-title` | 18 | 18 | `1.125rem` | Geist 600 | 1,4 | −0,005em | H4, título de ítem y de pregunta |
| `--type-lede` | 18 | 21 | `clamp(1.125rem, 1.055rem + 0.286vw, 1.3125rem)` | Geist 400 | 1,5 | 0 | Bajadas y prosa destacada |
| `--type-body` | 17 | 17 | `1.0625rem` | Geist 400 | 1,6 | 0 | Cuerpo |
| `--type-small` | 15 | 15 | `0.9375rem` | Geist 400 | 1,55 | 0 | Leyendas de gráficos, texto de chat, enlaces del footer |
| `--type-label` | 13 | 13 | `0.8125rem` | Geist Mono 500 | 1,4 | 0,02em | Etiquetas, índices, chips |
| `--type-meta` | 13 | 13 | `0.8125rem` | Geist 400 | 1,4 | 0 | "Actualizado en…", escalas de gráficos, nota de la vista de producto |

Tamaños fijos de interfaz que no son tokens de escala: marca 22 px (C-02), botón por defecto 15 px y grande 17 px (C-04), enlace de navegación 15 px (C-01).

#### 4.2.3 Reglas tipográficas

1. La familia se asigna por clase. `h1`, `h2`, `h3` y `h4` reciben `font-family: var(--font-sans)` y `font-weight: 600` como base, y las clases `.display`, `.title`, `.h2`, `.quote` y `.closing__title` cambian a `var(--font-display)` con peso 500. Así un `<h2 className="h3">` sigue en Geist.
2. `text-wrap: balance` en `.display`, `.title`, `.h2`, `.h3`, `.quote` y en cada `span` del H1 de Inicio. `text-wrap: pretty` en `p`.
3. Longitud de línea: prosa con `max-width: var(--measure)` (40em ≈ 68 caracteres a 17 px), bajadas con `--measure-lede` (36em), leyendas con `--measure-caption` (44em).
4. Todas las cifras (`.stat__value`, `.delta__value`, `.bars__value`, escalas, índices) con `font-variant-numeric: tabular-nums`.
5. No se usan mayúsculas sostenidas en ningún elemento.
6. Itálica solo en `.quote` y en el `blockquote` del ejemplo de T-3.

### 4.3 Espaciado

Base de 4 px. Se conservan los tokens existentes y se agregan dos.

| Token | Valor | Uso principal |
|---|---|---|
| `--space-1` | 4px | Separación etiqueta–valor mínima |
| `--space-2` | 8px | Etiqueta → título, ícono → texto |
| `--space-3` | 12px | Entre botones, padding vertical de chips grandes |
| `--space-4` | 16px | Párrafo → párrafo, título → bajada de sección |
| `--space-5` | 20px | Padding superior de ítems con filete |
| `--space-6` | 24px | Padding de paneles chicos, separación entre filas de barras |
| `--space-8` | 32px | Título → contenido dentro de bloques, bajada → botones |
| `--space-10` | 40px | Separación vertical de filas de la grilla, padding de tarjetas grandes |
| `--space-12` | 48px | Encabezado de sección → contenido |
| `--space-14` | 56px | **Nuevo.** Padding del panel de cierre en tablet |
| `--space-16` | 64px | Subbloques dentro de una sección, padding del panel de cierre en escritorio |
| `--space-20` | 80px | **Nuevo.** `--section-y` en escritorio |
| `--space-24` | 96px | `--section-y-band` en escritorio |
| `--space-32` | 128px | Reservado |

Tokens de ritmo:

| Token | <640 px | 640–1023 px | ≥1024 px | Uso |
|---|---|---|---|---|
| `--section-y` | 48px | 64px | 80px | Padding vertical de secciones sin franja. Entre dos secciones lisas consecutivas queda 2 × `--section-y` con un filete al medio |
| `--section-y-band` | 64px | 80px | 96px | Padding vertical de franjas (`.band`) y de la sección de cierre |
| `--section-head-gap` | 32px | 40px | 48px | Distancia entre el encabezado de sección y su contenido |
| `--header-height` | 56px | 56px | 64px | Alto del header; también base de `scroll-padding-top` y del `top` de los títulos fijos |

### 4.4 Radios

| Token | Valor | Uso |
|---|---|---|
| `--radius-data` | 3px | Barras, pistas y tramos del rango de valoración |
| `--radius-small` | 6px | Chips, nodos del flujo, códigos técnicos, enlace para saltar al contenido |
| `--radius-control` | 8px | Botones, botón de menú, panel del menú |
| `--radius` | 12px | Tarjetas de audiencia, notas, panel de límites, panel de lectura clave, fotos, burbujas del chat |
| `--radius-large` | 20px | Vista de producto y panel de cierre |
| `--radius-pill` | 999px | Insignia de estado (`.status`) |

### 4.5 Bordes

| Token | Valor | Uso |
|---|---|---|
| `--border-width` | 1px | Filetes y bordes por defecto |
| `--border-width-strong` | 2px | Anillo de foco, línea de la nota de ejemplo en T-3 |
| `--border-width-accent` | 3px | Borde izquierdo de notas (`.note`) |
| `--border-width-data` | 4px | Estados del umbral (T-3), subrayado de tiza (equivale a 0,08em de la cifra a 56 px) |

Estilos: sólido para todo lo construido o vigente; `dashed` (1 px, `--border-strong`) solo para lo especificado y no construido (T-6, T-7).

### 4.6 Sombras

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--shadow-raised` | `0 1px 2px rgb(22 33 28 / 0.06), 0 12px 32px -16px rgb(22 33 28 / 0.22)` | `none` | Vista de producto (C-14) |
| `--shadow-menu` | `0 16px 32px -12px rgb(22 33 28 / 0.25)` | `0 0 0 1px #2c3832` | Panel del menú (C-03) |

En modo oscuro la profundidad se marca con `--border-default`.

### 4.7 Opacidades

| Token | Valor | Uso |
|---|---|---|
| `--opacity-header` | 0.88 | Opacidad del fondo del header fijo, ya aplicada dentro de `--surface-header` |

No se usan opacidades sobre texto. Se evaluó atenuar los ítems "Todavía falta" de T-7 con opacidad 0,72 sobre `--text-secondary` y el contraste efectivo cae a 3,78:1, por debajo de 4,5:1, así que esos ítems usan `--text-secondary` sin opacidad y se diferencian con el ícono de círculo vacío.

### 4.8 Anchos máximos

| Token | Valor | Uso |
|---|---|---|
| `--container` | 1200px | Ancho útil máximo |
| `--gutter` | 20px (<640) · 32px (640–1023) · 32px (1024–1279) · 40px (≥1280) | Margen lateral del contenedor |
| `--column-gap` | 16px (<640) · 20px (640–1023) · 24px (≥1024) | Separación de columnas |
| `--measure` | 40em | Prosa |
| `--measure-lede` | 36em | Bajadas |
| `--measure-caption` | 44em | Leyendas |
| `--measure-quote` | 22em | Cita de I-3 |
| `--measure-stat` | 22em | Detalle bajo una cifra |

`.container` mantiene `max-width: calc(var(--container) + 2 * var(--gutter))`.

### 4.9 Breakpoints y grilla

Las media queries no aceptan variables, así que los valores se escriben literales y se documentan acá:

| Nombre | Media query | Columnas | Clases activas |
|---|---|---|---|
| Celular | `(max-width: 639px)` | 4 | Todo ocupa `1 / -1` |
| Tablet | `(min-width: 640px)` | 6 | `.t-1` a `.t-6` (span 1 a 6) |
| Escritorio | `(min-width: 1024px)` | 12 | `.d-3` a `.d-12` y `.d-from-6` a `.d-from-9` (se conservan) |
| Escritorio ancho | `(min-width: 1280px)` | 12 | Solo cambia `--gutter` a 40px |

Reemplazos obligatorios: `641px` → `640px`; `1025px` → `1024px`; `(max-width: 640px)` → `(max-width: 639px)`; `(max-width: 760px)` (umbral) → `(max-width: 639px)`; `(max-width: 860px)` (header) → `(max-width: 1023px)`; `(max-width: 1024px)` (secuencia) → `(max-width: 1023px)`.

Clases de tablet a agregar dentro de `@media (min-width: 640px)`:

```css
.grid > .t-1 { grid-column: span 1; }
.grid > .t-2 { grid-column: span 2; }
.grid > .t-3 { grid-column: span 3; }
.grid > .t-4 { grid-column: span 4; }
.grid > .t-5 { grid-column: span 5; }
.grid > .t-6 { grid-column: 1 / -1; }
```

### 4.10 Movimiento y transiciones

| Token | Valor | Uso |
|---|---|---|
| `--duration-fast` | 120ms | Color de fondo y borde en botones, color de enlaces |
| `--duration-base` | 200ms | Flecha de enlace, ícono del acordeón, apertura del menú |
| `--duration-slow` | 600ms | Crecimiento de barras al entrar en pantalla |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Estados de interfaz |
| `--ease-emphasized` | `cubic-bezier(0.16, 1, 0.3, 1)` | Barras y menú |

Reglas:

1. Todas las animaciones van dentro de `@media (prefers-reduced-motion: no-preference)`. El bloque `prefers-reduced-motion: reduce` existente se conserva.
2. **Las barras no se animan.** La primera versión de esta especificación proponía hacerlas crecer con `animation-timeline: view()`. Al implementarla, las capturas de página completa mostraron las barras vacías o a medio llenar, porque la animación las deja en cero mientras están fuera de la vista. Como son la evidencia principal del sitio, tienen que verse completas en cualquier captura, impresión o render estático, así que la animación se descartó.
3. No hay animaciones de aparición de texto ni de secciones.

### 4.11 Capas (z-index)

| Token | Valor | Uso |
|---|---|---|
| `--z-header` | 50 | Header fijo y su panel de menú |
| `--z-skip` | 60 | Enlace "Saltar al contenido" |

### 4.12 Bloque de tokens completo

Reemplaza las líneas 1 a 107 de `app/globals.css` (bloques `:root`, `@media (prefers-color-scheme: dark)` y `@media (max-width: 640px)` iniciales).

```css
/* ==========================================================================
   Tokens. Todo color, tamaño de letra, espacio, radio, sombra y duración
   sale de acá. Dirección visual: "Pizarrón y evidencia"
   (docs/EDUCAI_UI_AUDIT_AND_IMPLEMENTATION_SPEC.md, sección 4).
   ========================================================================== */
:root {
  /* Superficies */
  --surface-primary: #faf8f4;
  --surface-raised: #ffffff;
  --surface-secondary: #f2eee6;
  --surface-contrast: #1d4a39;
  --surface-brand-tint: #e3ede7;
  --surface-highlight: #fbefc2;
  --surface-header: rgb(250 248 244 / 0.88);

  /* Texto */
  --text-primary: #16211c;
  --text-secondary: #47534d;
  --text-tertiary: #5e6963;
  --text-brand: #1d4a39;
  --text-on-contrast: #f7f4ec;
  --text-on-contrast-secondary: #c9ddd2;

  /* Bordes */
  --border-subtle: #e8e3da;
  --border-default: #d8d2c6;
  --border-strong: #8c877c;
  --border-on-contrast: #446959;

  /* Marca y acción */
  --brand: #1d4a39;
  --brand-hover: #163a2d;
  --brand-active: #102b21;
  --on-brand: #ffffff;
  --highlight: #f2c94c;
  --accent: var(--brand);
  --accent-hover: var(--brand-hover);
  --accent-active: var(--brand-active);
  --on-accent: var(--on-brand);
  --focus: var(--brand);

  /* Botón claro sobre superficies verdes */
  --on-contrast-button-hover: #ffffff;
  --on-contrast-button-active: #e9e4d8;
  --on-contrast-button-text: #1d4a39;

  /* Datos */
  --chart-strong: var(--brand);
  --chart-muted: #6e7b74;
  --chart-track: #ece8df;

  /* Tipografía */
  --font-display: var(--font-newsreader), "Newsreader", Georgia, "Times New Roman", serif;
  --font-sans: var(--font-geist), "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), "Geist Mono", ui-monospace, monospace;

  --type-display: clamp(2.75rem, 2.1rem + 2.667vw, 4.5rem);
  --type-title: clamp(2.25rem, 1.786rem + 1.905vw, 3.5rem);
  --type-section: clamp(1.875rem, 1.55rem + 1.333vw, 2.75rem);
  --type-quote: clamp(1.625rem, 1.3rem + 1.333vw, 2.5rem);
  --type-stat-hero: clamp(3.5rem, 2.571rem + 3.81vw, 6rem);
  --type-stat: clamp(2.5rem, 1.943rem + 2.286vw, 4rem);
  --type-subsection: clamp(1.25rem, 1.204rem + 0.19vw, 1.375rem);
  --type-card-title: 1.125rem;
  --type-lede: clamp(1.125rem, 1.055rem + 0.286vw, 1.3125rem);
  --type-body: 1.0625rem;
  --type-small: 0.9375rem;
  --type-label: 0.8125rem;
  --type-meta: 0.8125rem;

  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;

  --leading-display: 1.04;
  --leading-title: 1.08;
  --leading-section: 1.12;
  --leading-quote: 1.25;
  --leading-subsection: 1.3;
  --leading-card: 1.4;
  --leading-lede: 1.5;
  --leading-body: 1.6;
  --leading-small: 1.55;
  --leading-compact: 1.4;

  --tracking-display: -0.02em;
  --tracking-title: -0.018em;
  --tracking-section: -0.012em;
  --tracking-tight: -0.01em;
  --tracking-stat: -0.035em;
  --tracking-label: 0.02em;

  /* Espacios */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-14: 56px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
  --space-32: 128px;

  --section-y: var(--space-20);
  --section-y-band: var(--space-24);
  --section-head-gap: var(--space-12);
  --header-height: 64px;

  /* Formas */
  --radius-data: 3px;
  --radius-small: 6px;
  --radius-control: 8px;
  --radius: 12px;
  --radius-large: 20px;
  --radius-pill: 999px;

  --border-width: 1px;
  --border-width-strong: 2px;
  --border-width-accent: 3px;
  --border-width-data: 4px;

  --shadow-raised: 0 1px 2px rgb(22 33 28 / 0.06), 0 12px 32px -16px rgb(22 33 28 / 0.22);
  --shadow-menu: 0 16px 32px -12px rgb(22 33 28 / 0.25);

  --opacity-header: 0.88;

  /* Grilla y medidas */
  --container: 1200px;
  --gutter: 32px;
  --column-gap: 24px;
  --measure: 40em;
  --measure-lede: 36em;
  --measure-caption: 44em;
  --measure-quote: 22em;
  --measure-stat: 22em;

  /* Movimiento */
  --duration-fast: 120ms;
  --duration-base: 200ms;
  --duration-slow: 600ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-emphasized: cubic-bezier(0.16, 1, 0.3, 1);

  /* Capas */
  --z-header: 50;
  --z-skip: 60;

  color-scheme: light dark;
}

@media (prefers-color-scheme: dark) {
  :root {
    --surface-primary: #0e1512;
    --surface-raised: #141d19;
    --surface-secondary: #111916;
    --surface-brand-tint: #1b2a23;
    --surface-highlight: #3a3215;
    --surface-header: rgb(14 21 18 / 0.88);

    --text-primary: #ecefea;
    --text-secondary: #aab5ae;
    --text-tertiary: #8d9992;
    --text-brand: #8fd0ae;

    --border-subtle: #1f2a25;
    --border-default: #2c3832;
    --border-strong: #5d6b63;

    --brand: #8fd0ae;
    --brand-hover: #a6dcc0;
    --brand-active: #7bc39d;
    --on-brand: #0e1512;
    --focus: #8fd0ae;

    --chart-muted: #71837a;
    --chart-track: #1f2a25;

    --shadow-raised: none;
    --shadow-menu: 0 0 0 1px #2c3832;
  }
}

@media (min-width: 1280px) {
  :root {
    --gutter: 40px;
  }
}

@media (max-width: 1023px) {
  :root {
    --column-gap: 20px;
    --section-y: var(--space-16);
    --section-y-band: var(--space-20);
    --section-head-gap: var(--space-10);
    --header-height: 56px;
  }
}

@media (max-width: 639px) {
  :root {
    --gutter: 20px;
    --column-gap: 16px;
    --section-y: var(--space-12);
    --section-y-band: var(--space-16);
    --section-head-gap: var(--space-8);
  }
}
```

`--surface-contrast` no cambia en modo oscuro: la franja verde se mantiene como superficie de contraste en los dos modos, y sus textos (`--text-on-contrast*`) tampoco cambian.

### 4.13 Tokens retirados o renombrados

| Token actual | Destino |
|---|---|
| `--radius` (12px) | Se conserva con el mismo valor |
| `--radius-small` (6px) | Se conserva |
| `--leading-*` existentes | Se conservan los nombres con los valores nuevos de 4.12 |
| `--type-subsection` (1.25rem fijo) | Pasa a fluido (20→22 px) |
| `--type-label` (14 px) | 13 px en Geist Mono |
| `--type-body` (16 px) | 17 px |
| Clases `.mono` y `.numeric` | Se eliminan (no se usan) |
| Valores `#0a0a0a`, `#171717`, `#ededed`, `#a1a1a1`, `#5c5c5c`, `#0068d6`, `#52a8ff`, `#8f8f8f`, `#f0f0f0` | No deben quedar en `app/`, `components/` ni `lib/` |

---

## SECCIÓN 5. Especificaciones por página

Cada sección se describe con diez campos: estado actual, problema, diseño propuesto, estructura, dimensiones, tipografía, colores, espaciado, componentes y responsive. Las medidas de escritorio corresponden a ≥1280 px (ancho útil de 1200 px); las de tablet, a 768 px; las de celular, a 390 px.

### 5.0 Reglas globales de página

#### 5.0.1 Ritmo y separación entre secciones

Reemplaza las reglas `.section`, `.section + .section:not(.band)`, `.section.band + .section` y `.rule` a nivel página.

```css
.section {
  padding-block: var(--section-y);
}

.section.band,
.section--closing {
  padding-block: var(--section-y-band);
}

.section--closing {
  padding-top: var(--section-y);
}

/* Dos secciones lisas seguidas: filete al medio y 2 × --section-y de aire. */
.section:not(.band) + .section:not(.band):not(.section--closing):not(.section--no-rule) {
  padding-top: 0;
}

.section:not(.band) + .section:not(.band):not(.section--closing):not(.section--no-rule) > .container::before {
  content: "";
  display: block;
  height: var(--border-width);
  background: var(--border-subtle);
  margin-bottom: var(--section-y);
}

.section--opening {
  padding-top: var(--space-16);
}

@media (max-width: 1023px) {
  .section--opening { padding-top: var(--space-10); }
}

@media (max-width: 639px) {
  .section--opening { padding-top: var(--space-8); }
}
```

Resultado esperado en escritorio: entre dos secciones lisas hay 80 px, un filete de 1 px en `--border-subtle` y otros 80 px. Después de una franja, la sección siguiente arranca con 80 px sin filete. El cierre (`.section--closing`) nunca lleva filete porque su panel ya marca el límite.

Se eliminan de las páginas las clases `rule` en estas líneas de `main`: `app/page.tsx:172` y `:189`; `app/funcionamiento-tecnico/page.tsx:76` y `:151` (en esta última se elimina el `div` envolvente); `app/quien-soy/page.tsx:41` y `:55` (en esta última se elimina el `div` envolvente); `app/resultados/page.tsx:119`. Se **conservan** las de `app/quien-soy/page.tsx:105` y `:127`, que separan subbloques dentro de una misma franja; para ellas `.rule` pasa a `border-top: var(--border-width) solid var(--border-default); padding-top: var(--space-16);`.

#### 5.0.2 Franjas

| Clase | Fondo | Bordes | Texto | Uso máximo |
|---|---|---|---|---|
| `.band--secondary` | `--surface-secondary` | `border-block: 1px solid var(--border-subtle)` | Normal | Las que hay hoy (Inicio I-6; Resultados R-2; Técnico T-3 y T-6; Quién soy Q-4) |
| `.band--contrast` | `--surface-contrast` | Ninguno | Redefinido según 4.1.2 | Solo Inicio I-3 |

#### 5.0.3 Encabezado de sección

`SectionHead`: H2 (`.h2`) en 8 columnas (`d-8`; con `wide`, `d-9`), bajada opcional debajo con 16 px de separación, y `margin-bottom: var(--section-head-gap)` (48 / 40 / 32 px).

#### 5.0.4 Bloques de dos columnas con título lateral fijo

Nueva clase `.split__aside` para el elemento que contiene el H2 en los bloques "título a la izquierda, texto a la derecha" (I-8, I-9, Q-2):

```css
@media (min-width: 1024px) {
  .split__aside {
    position: sticky;
    top: calc(var(--header-height) + var(--space-8));
    align-self: start;
  }
}
```

Por debajo de 1024 px el título va arriba del texto, sin fijar, con 32 px de separación.

#### 5.0.5 Desplazamiento con header fijo

```css
html {
  scroll-padding-top: calc(var(--header-height) + var(--space-4));
}
```

Garantiza que el enlace "Saltar al contenido" y cualquier ancla queden debajo del header fijo.

#### 5.0.6 Fondo y texto base

`body`: fondo `--surface-primary`, color `--text-primary`, `font-family: var(--font-sans)`, `font-size: var(--type-body)`, `line-height: var(--leading-body)`.

---

### 5.1 Inicio (`app/page.tsx`, `content/inicio.ts`)

Header y footer: ver C-01 y C-24.

#### I-1 Apertura

- **Estado actual.** H1 en Geist 600 de 72 px, tracking −0,045em, en 7 columnas; a 1440 se ve en 3 renglones porque el primer `span` se corta. Bajada de 21 px en gris. Botón principal negro de 48 px y secundario con borde `#e0e0e0`. A la derecha, `ProductView` gris en 5 columnas, centrado verticalmente. A 390 px el header mide 137 px y el CTA aparece a 456 px del borde superior. Capturas: `antes-inicio-1440-pantalla1.jpg`, `antes-inicio-390-pantalla1.jpg`.
- **Problema.** P-01, P-02, P-12, P-17, P-18: el primer impacto no tiene identidad, el CTA no se distingue y la vista de producto parece un boceto.
- **Diseño propuesto.** H1 en Newsreader con la pregunta en un renglón propio, bajada en gris, CTA verde con ícono de pestaña nueva y vista de producto como panel elevado con la conversación arriba y lo que ve el docente abajo.
- **Estructura.** Se conserva `grid opening`: texto en `d-7` (columnas 1 a 7) y `ProductView` en `d-from-8` (columnas 8 a 12), con `align-items: center`. Orden interno del texto: H1, bajada, acciones.
- **Dimensiones.** Columna de texto: 690 px. Vista de producto: 486 px de ancho; alto resultante aproximado de 470 px. Cada `span` del H1 en `display: block` con `text-wrap: balance`. Resultado esperado: 3 renglones a ≥1024 px ("Si la IA ya lo / sabe todo, / ¿para qué ir a clase?") y 2 a 768 px; el tercer `span` nunca se corta a ≥1024 px. Si se corta, bajar el máximo de `--type-display` de a 2 px hasta que entre.
- **Tipografía.** H1: `.display` (Newsreader 500, `--type-display`, 44→72 px, interlineado 1,04, tracking −0,02em). Bajada: `.lede` (Geist 400, `--type-lede`, 18→21 px, interlineado 1,5, `max-width: var(--measure-lede)`). Botones: grande, 17 px, peso 600.
- **Colores.** H1 en `--text-primary`; bajada en `--text-secondary`; botón principal `--brand` con texto `--on-brand`; botón secundario transparente con borde `--border-strong` y texto `--text-primary`.
- **Espaciado.** `padding-top` de la sección: 64 / 40 / 32 px. H1 → bajada: 24 px. Bajada → acciones: 32 px. Entre botones: 12 px.
- **Componentes.** C-04 Button (`primary` + `large` con ícono externo; `secondary` + `large`), C-14 ProductView.
- **Responsive.**
  - 640–1023 px: texto en `t-6`, vista de producto en `t-6` debajo con 40 px de separación y sus dos paneles lado a lado (C-14).
  - <640 px: todo apilado; `.actions` en columna con botones de `width: 100%`; vista de producto debajo con 32 px de separación y paneles apilados.

#### I-2 Docentes y estudiantes, fila por fila

- **Estado actual.** H2 y una grilla de 2 columnas con encabezados H3 ("Docentes", "Nosotros, los estudiantes") y 4 filas con filete. En celular cada frase lleva su etiqueta repetida en gris de 14 px.
- **Problema.** P-19, P-07: las dos voces no se distinguen y en celular se lee como una lista larga sin pausas.
- **Diseño propuesto.** Cada voz tiene un marcador cuadrado de color: verde para docentes, tiza para estudiantes. En celular, cada par docente/estudiante forma un bloque con las dos frases y sus marcadores.
- **Estructura.** `SectionHead` + `.pairs` (2 columnas). Se agregan modificadores: `pairs__head--teachers`, `pairs__head--students`, `pairs__who--teachers`, `pairs__who--students` en `app/page.tsx` (encabezados y `TensionRow`).
- **Dimensiones.** Columnas de 588 px. Marcador: 10 × 10 px, radio 2 px, a 10 px del texto, alineado al centro de la primera línea.
- **Tipografía.** Encabezados: `.h3` (Geist 600, 20→22 px). Frases: 17 px, Geist 400, interlineado 1,6. Etiquetas en celular: `.label` (Geist Mono 500, 13 px).
- **Colores.** Marcador docentes: `--brand`. Marcador estudiantes: `--highlight`. Frases en `--text-primary`. Filetes en `--border-default`.
- **Espaciado.** Encabezado de sección → tabla: `--section-head-gap`. Encabezados de columna: `padding-bottom: 16px`. Filas: `padding-block: 20px`.
- **Componentes.** `.pairs` (CSS de página) y C-06 Label.
- **Responsive.**
  - ≥640 px: dos columnas como hoy.
  - <640 px: una columna; encabezados ocultos; cada par separado por un filete de 1 px en `--border-default` con 24 px arriba y abajo; dentro del par, 12 px entre la frase docente y la estudiante; etiqueta arriba de cada frase con su marcador.

#### I-3 Cita

- **Estado actual.** Franja negra a todo el ancho con la cita en Geist 500 de 43,68 px, ancho máximo 24em. En modo oscuro la franja pasa a `#ededed`.
- **Problema.** P-20, P-02.
- **Diseño propuesto.** Franja verde pizarrón en ambos modos, cita en Newsreader itálica, una barra de tiza de 48 × 4 px arriba de la cita como única marca.
- **Estructura.** `Section band="contrast"` con `blockquote.quote`. La barra es un `::before` del `blockquote`.
- **Dimensiones.** Cita con `max-width: var(--measure-quote)` (22em ≈ 880 px a 40 px), alineada a la izquierda del contenedor.
- **Tipografía.** `.quote`: Newsreader 400 itálica, `--type-quote` (26→40 px), interlineado 1,25, tracking −0,01em, `text-wrap: balance`.
- **Colores.** Fondo `--surface-contrast`; texto `--text-on-contrast`; barra `--highlight`.
- **Espaciado.** `padding-block: var(--section-y-band)` (96 / 80 / 64 px). Barra → cita: 32 px.
- **Componentes.** C-11 Section (franja de contraste), C-26 Quote.
- **Responsive.** Solo cambian los tamaños fluidos y el padding; en celular la barra mide 40 × 4 px y la separación baja a 24 px.

#### I-4 Producto: un tutor para el estudiante y evidencia para el docente

- **Estado actual.** H2, dos audiencias en 6 columnas cada una (etiqueta, H3 y texto gris) y cuatro reglas en 3 columnas cada una con filete.
- **Problema.** P-21, P-07: lo central (qué recibe cada audiencia) pesa lo mismo que los principios.
- **Diseño propuesto.** Las dos audiencias en tarjetas elevadas con texto primario. Las cuatro reglas debajo, con filete, como hoy.
- **Estructura.** `SectionHead`; `.grid` con 2 tarjetas (`d-6 t-3`, clase `card`); el `h3.visually-hidden` existente se mantiene; `ul.grid` con 4 ítems `d-3 t-3 peer peer--rule`.
- **Dimensiones.** Tarjetas de 588 px de ancho con alto igualado por la grilla (`align-items: stretch`). Ítems de regla de 282 px.
- **Tipografía.** Etiqueta `.label`; título de tarjeta `.h3` (20→22 px, Geist 600); texto de tarjeta 17 px Geist 400. Ítems de regla: `.h4` (18 px, Geist 600) y texto 17 px.
- **Colores.** Tarjeta: fondo `--surface-raised`, borde `--border-default`. Etiqueta `--text-brand`. Texto de tarjeta `--text-primary`. Texto de reglas `--text-secondary`.
- **Espaciado.** Padding de tarjeta: 32 px (≥1024) y 24 px (<1024). Etiqueta → título: 12 px. Título → texto: 8 px. Tarjetas → reglas: 64 px (`mt-16`). Fila de reglas: `row-gap` 32 px.
- **Componentes.** C-09 Card y Peer, C-06 Label.
- **Responsive.**
  - 640–1023 px: tarjetas lado a lado (`t-3`, 342 px); reglas en 2 × 2.
  - <640 px: todo apilado; 16 px entre tarjetas; reglas con 24 px de `row-gap`.

#### I-5 El ciclo que probamos en clase

- **Estado actual.** `Sequence` horizontal de 5 pasos con puntos negros de 9 px sobre una línea gris; índice gris de 13 px; "Aporte innovador" con filete superior de 2 px desde el paso 4; enlace subrayado en gris.
- **Problema.** P-22, P-35: el diferencial del método casi no se ve.
- **Diseño propuesto.** Línea y nodos en verde, índices en mono verde, "Aporte innovador" en panel de lectura clave y enlace con flecha.
- **Estructura.** Sin cambios en el marcado de `Sequence`. El cuerpo de la anotación se convierte en panel (C-15).
- **Dimensiones.** 5 columnas de 240 px (texto útil de 216 px). Nodos de 11 px con un anillo de 3 px del color de fondo (`box-shadow: 0 0 0 3px var(--surface-primary)`). Panel de anotación: desde el paso 4 hasta el final (480 px).
- **Tipografía.** Índice: `.label` (Geist Mono 500, 13 px). Título de paso: `.h4` 18 px. Texto: 17 px. Anotación: etiqueta `.label` y texto `.h3` (Geist 600, 20→22 px).
- **Colores.** Línea `--border-strong`; nodos `--brand`; índices `--text-brand`; panel `--surface-highlight` con texto `--text-primary` y etiqueta `--text-brand`.
- **Espaciado.** Nodo → índice: 24 px. Índice → título: 8 px. Título → texto: 4 px. Pasos → anotación: 32 px. Padding del panel: 24 px. Anotación → enlace: 40 px.
- **Componentes.** C-15 Sequence, C-05 TextLink.
- **Responsive.** Por debajo de 1024 px la secuencia es vertical (como hoy): línea a la izquierda, nodos alineados con el índice, 24 px entre pasos; la anotación ocupa todo el ancho.

#### I-6 Resultados del test (franja secundaria)

- **Estado actual.** H2; figura en 7 columnas con "+11" a 40 px, barras de 28 px y leyenda; a la derecha, "25 de 29" y "3–4" a 54,72 px y un botón secundario.
- **Problema.** P-03, P-16: la cifra principal es más chica que las secundarias y la serie gris no llega a 3:1.
- **Diseño propuesto.** "+11" como cifra principal en verde con subrayado de tiza; barras con serie destacada verde; cifras de contexto más chicas y en texto primario.
- **Estructura.** `SectionHead`; `.grid` con `figure.d-7` (delta, barras, leyenda) y columna `d-from-9` con las dos cifras y el botón. Las dos cifras se envuelven en `div.stats-pair` para poder ponerlas en dos columnas en tablet.
- **Dimensiones.** Figura: 690 px. Columna de cifras: 384 px. Pista de barras: 32 px de alto en ≥640 y 28 px en <640, radio `--radius-data`. Subrayado de tiza: `text-decoration-thickness: 0.08em; text-underline-offset: 0.08em`.
- **Tipografía.** `.delta__value`: `--type-stat-hero` (56→96 px), Geist 600, números tabulares, tracking −0,035em. Texto del delta: `--type-lede`. Etiquetas de barra: 17 px; la serie destacada en peso 600. Valores de barra: 17 px, peso 500, tabulares. Leyenda: `--type-small`. Cifras de contexto: `--type-stat` (40→64 px).
- **Colores.** Delta en `--brand` con subrayado `--highlight`; texto del delta `--text-secondary`. Barras: `--chart-strong` y `--chart-muted` sobre `--chart-track`. Leyenda `--text-tertiary`. Cifras de contexto `--text-primary`.
- **Espaciado.** Delta → barras: 40 px. Filas de barras: 24 px. Barras → escala: 8 px. Escala → leyenda: 20 px. Entre cifras de contexto: 32 px. Última cifra → botón: 32 px.
- **Componentes.** C-18 Stat y Delta, C-16 Bars, C-04 Button (`secondary`).
- **Responsive.**
  - 640–1023 px: figura en `t-6`; columna de cifras en `t-6` con `.stats-pair` en 2 columnas (`t-3` cada una) y el botón debajo.
  - <640 px: todo apilado; delta y su texto en bloque (texto debajo de la cifra, 8 px).

#### I-7 Modelo en construcción

- **Estado actual.** Indicador de estado con círculo vacío, H2, texto gris, tres actores con filete y una nota con borde izquierdo gris de 2 px.
- **Problema.** P-23: la advertencia "Todavía no implementado" es poco visible.
- **Diseño propuesto.** Indicador de estado como insignia; nota como panel hundido con borde izquierdo.
- **Estructura.** Se conserva el marcado; `.note` cambia de estilo (C-08).
- **Dimensiones.** Insignia de 28 px de alto. Nota con `max-width: var(--measure-caption)`.
- **Tipografía.** Insignia 13 px Geist 500. H2 `.h2`. Texto `.prose--lede` (`--type-lede`). Actores: `.h4` y 17 px. Nota: etiqueta `.label` y texto 17 px.
- **Colores.** Insignia: fondo `--surface-raised`, borde `--border-default`, texto `--text-secondary`. Nota: fondo `--surface-secondary`, borde izquierdo de 3 px `--border-strong`, etiqueta `--text-primary`, texto `--text-secondary`.
- **Espaciado.** Insignia → H2: 16 px. Encabezado → actores: `--section-head-gap`. Actores → nota: 48 px. Padding de nota: 20 px 24 px.
- **Componentes.** C-07 StatusBadge, C-08 Note, C-09 Peer.
- **Responsive.** Actores: 3 columnas en ≥1024, 3 columnas (`t-2`) en tablet, apilados en celular.

#### I-8 Por qué me importa

- **Estado actual.** Filete superior; H2 en 5 columnas a la izquierda y prosa de 21 px en las columnas 7 a 12. La columna izquierda queda vacía en unos 520 px de alto.
- **Problema.** P-24.
- **Diseño propuesto.** H2 fijo a la izquierda mientras se lee la prosa.
- **Estructura.** `.grid` (sin `rule`) con `h2.h2.d-5.split__aside` y `div.d-from-7.prose.prose--lede`.
- **Dimensiones.** H2 en 486 px; prosa en 588 px con `max-width: var(--measure)`.
- **Tipografía.** H2 `.h2`. Prosa `--type-lede`, Geist 400, interlineado 1,5. Enlace C-05.
- **Colores.** Prosa en `--text-primary`.
- **Espaciado.** Párrafos: 16 px. Último párrafo → enlace: 24 px.
- **Componentes.** C-05 TextLink, regla 5.0.4.
- **Responsive.** <1024 px: H2 arriba y prosa debajo, 32 px de separación.

#### I-9 Preguntas frecuentes

- **Estado actual.** H2 en 4 columnas y una lista `dl` de 7 preguntas con todas las respuestas visibles; 1.200 px de alto a 1440 y 1.632 px a 390.
- **Problema.** P-25, P-24.
- **Diseño propuesto.** Acordeón accesible con `<details>`; todas las preguntas cerradas al cargar; H2 fijo a la izquierda.
- **Estructura.** `.grid` (sin `rule`) con `h2.h2.d-4.split__aside` y `div.d-from-6.faq` que contiene un `<details className="faq__item">` por pregunta (C-22). Los datos estructurados `FAQPage` de `lib/structured-data.ts` no cambian.
- **Dimensiones.** Lista de 690 px. Fila de pregunta: alto mínimo de 56 px. Ícono más: 20 px.
- **Tipografía.** Pregunta: 18 px, Geist 600. Respuesta: 17 px, Geist 400, `max-width: var(--measure)`.
- **Colores.** Pregunta `--text-primary`, en hover `--text-brand`. Respuesta `--text-secondary`. Filetes `--border-default`. Ícono `--text-brand`.
- **Espaciado.** Pregunta: `padding-block: 16px`. Respuesta: `padding-bottom: 24px`. Separación pregunta–ícono: 16 px.
- **Componentes.** C-22 FAQ.
- **Responsive.** <1024 px: H2 arriba y lista debajo con 32 px de separación; la lista ocupa todo el ancho.

#### I-10 Cierre

- **Estado actual.** Filete, título de 52 px a la izquierda y texto con botón a la derecha, sobre el mismo fondo que el resto.
- **Problema.** P-26.
- **Diseño propuesto.** Panel verde con radio de 20 px, título en Newsreader y un solo botón claro.
- **Estructura, dimensiones, tipografía, colores, espaciado y responsive.** Ver C-13.
- **Componentes.** C-13 Closing, C-04 Button (sobre contraste, grande, con ícono externo).

---

### 5.2 Resultados (`app/resultados/page.tsx`, `content/resultados.ts`)

#### R-1 Apertura y aprobados por parcial

- **Estado actual.** H1 de 52 px en 9 columnas, bajada y fecha. Figura con "Aprobados por parcial" y "+11" (40 px) en 4 columnas y barras desde la columna 6. Tres cifras de contexto de 54,72 px. En tablet, la clase `t-4` no existe: "+11" queda en 2 columnas y las barras pasan abajo a todo el ancho. Capturas: `antes-resultados-1440.jpg`, `antes-resultados-768.jpg`.
- **Problema.** P-03, P-14, P-27.
- **Diseño propuesto.** "+11" como la cifra más grande de la página, barras verdes y cifras de contexto subordinadas; en celular, contexto en filas compactas.
- **Estructura.** H1 + bajada + fecha en `d-9`. `figure.grid` con bloque izquierdo `d-4 t-6` (H2 con estilo `.h3` y delta) y bloque derecho `d-from-6 t-6` (barras y leyenda). `dl.grid` con 3 ítems `d-4 t-2 peer--rule`. Cambios de clases: `t-2` → `t-6` y `t-4` → `t-6` en la figura.
- **Dimensiones.** Bloque izquierdo: 384 px. Barras: 690 px. Cifras de contexto: 384 px cada una.
- **Tipografía.** H1 `.title` (Newsreader 500, 36→56 px). Bajada `.lede`. Fecha `.meta` (13 px). "Aprobados por parcial" `.h3`. Delta `--type-stat-hero`; su texto en `--type-lede`. Leyenda `--type-small`. Cifras de contexto `--type-stat`; detalle `--type-small`.
- **Colores.** Delta `--brand` con subrayado `--highlight`. Fecha y leyenda `--text-tertiary`. Cifras de contexto `--text-primary`. Etiquetas `--text-brand`.
- **Espaciado.** Bajada → fecha: 16 px. Encabezado → figura: 64 px. "Aprobados por parcial" → delta: 24 px. Cifra → texto del delta: 12 px. Barras → leyenda: 24 px. Figura → contexto: 64 px.
- **Componentes.** C-18 Stat y Delta, C-16 Bars.
- **Responsive.**
  - 640–1023 px: bloque izquierdo a todo el ancho con la cifra y su texto en línea (alineados por la base); barras debajo con 32 px; contexto en 3 columnas (`t-2`).
  - <640 px: contexto en filas compactas (`.context-list` a <640 px): cada ítem es una grilla de `7.5rem 1fr` con la cifra a la izquierda en `--type-section` (30 px), etiqueta y detalle a la derecha; filas de `padding-block: 16px` con filete superior. Alto esperado del bloque: ≤240 px.

#### R-2 Adopción y valoración (franja secundaria)

- **Estado actual.** Figura de adopción en 7 columnas (barras compactas de 12 px por grupo) y columna derecha con "25 de 29" y el rango de valoración.
- **Problema.** P-16 y jerarquía de cifras (P-03).
- **Diseño propuesto.** Mismo esquema con barras verdes, rango con tramo destacado verde y cifra de terminación en `--type-stat`.
- **Estructura.** `figure.d-7.t-6` (H2, escala, `AdoptionBars`, leyenda) y `div.d-from-9.t-6` que pasa a contener un `div.stats-pair` con la cifra de terminación y la figura de valoración.
- **Dimensiones.** Pistas de 12 px. Rango de valoración: pista de 28 px dividida en 4 puntos.
- **Tipografía.** H2 `.h2`. Escala `--type-small`. Nombre de grupo `.h4` con conteo en `--text-tertiary`. Cifra `--type-stat`. Título de valoración `.label`.
- **Colores.** Barras `--chart-strong`; rango: inicio `--chart-muted`, final `--chart-strong`; pista `--chart-track`.
- **Espaciado.** H2 → escala: 16 px. Escala → barras: 32 px. Entre grupos: 32 px. Columna derecha: 32 px entre bloques.
- **Componentes.** C-16 Bars, C-17 RatingRange, C-18 Stat.
- **Responsive.** 640–1023 px: figura a todo el ancho; debajo, la cifra y la valoración en 2 columnas. <640 px: todo apilado.

#### R-3 Lo que observamos en clase

- **Estado actual.** `SectionHead`, 3 ítems con filete y nota de robótica.
- **Problema.** Ninguno propio; hereda tipografía y ritmo.
- **Diseño propuesto.** Sin cambios de estructura; aplica los tokens nuevos.
- **Estructura.** Igual que hoy.
- **Dimensiones.** Ítems de 384 px.
- **Tipografía.** `.h4` 18 px y texto 17 px. Nota `--type-small`.
- **Colores.** Texto `--text-secondary`; nota `--text-tertiary`.
- **Espaciado.** Ítems → nota: 40 px.
- **Componentes.** C-09 Peer.
- **Responsive.** Tablet: 3 columnas (`t-2`). Celular: apilado con 24 px.

#### R-4 Lo que todavía no podemos afirmar y qué vamos a medir

- **Estado actual.** Filete; "Lo que todavía no podemos afirmar" en 6 columnas con texto de 21 px; "Qué vamos a medir en 2027" en las columnas 8 a 12.
- **Problema.** P-28.
- **Diseño propuesto.** Panel hundido que agrupa límites y próximos pasos.
- **Estructura.** `Section` con modificador `section--no-rule` (ver C-11) y un `div.panel` con un `.grid` interno: límites en `d-7 t-6` y próximos pasos en `d-from-9 t-6 peer--rule` (el filete solo se ve por debajo de 1024 px).
- **Dimensiones.** Panel a todo el ancho del contenedor. Grilla interna sobre el ancho del panel menos su padding.
- **Tipografía.** H2 `.h2`. Texto de límites `--type-lede` en `--text-primary`. H2 de próximos pasos con estilo `.h3`; texto 17 px.
- **Colores.** Panel `--surface-secondary`, sin borde. Texto de próximos pasos `--text-secondary`.
- **Espaciado.** Padding del panel: 48 / 40 / 24 px. H2 → texto: 24 px.
- **Componentes.** C-08 (variante `.panel`), C-11.
- **Responsive.** <1024 px: límites arriba, próximos pasos debajo con filete superior y 32 px de separación.

#### R-5 Cierre

Ver C-13. Botón con `PILOT_CTA` y `FORM_URL`, como hoy.

---

### 5.3 Funcionamiento técnico (`app/funcionamiento-tecnico/page.tsx`, `content/tecnico.ts`)

#### T-1 Apertura y ciclo completo

- **Estado actual.** H1 de 52 px en 8 columnas, bajada, fecha; fila con "Construido con" en un párrafo y un botón; ciclo de 9 pasos en 3 × 3 con filetes. En celular el ciclo ocupa unos 1.500 px.
- **Problema.** P-29, P-31.
- **Diseño propuesto.** Tecnologías como chips en mono; ciclo de 9 pasos con índices en mono verde; en celular, lista compacta.
- **Estructura.** `d-8` para H1, bajada y fecha. `.opening-meta` (`d-12`): a la izquierda `p` con la etiqueta "Construido con" y una `ul.chips` con un `li.chip` por cada elemento de `hero.stack`; a la derecha el botón. Ciclo: `h2.h3` y `ol.grid.cycle-grid` con 9 ítems `d-4 t-3 peer peer--rule`.
- **Dimensiones.** Chips de 28 px de alto. Ítems del ciclo de 384 px.
- **Tipografía.** H1 `.title`. Etiqueta "Construido con" `.label`. Chips `--type-label` (Geist Mono 500). Título del ciclo `.h3`. Índices `.label`. Título de paso `.h4`. Texto 17 px.
- **Colores.** Chips: fondo `--surface-raised`, borde `--border-default`, texto `--text-primary`. Índices `--text-brand`. Texto de paso `--text-secondary`.
- **Espaciado.** Fecha → fila de tecnologías: 32 px. Chips: 8 px entre sí. Fila → título del ciclo: 64 px. Título → ciclo: 32 px. `row-gap` del ciclo: 32 px.
- **Componentes.** C-10 Chip, C-04 Button, C-09 Peer, C-21 (variante compacta).
- **Responsive.**
  - 640–1023 px: ciclo en 2 columnas (`t-3`).
  - <640 px: `.cycle-grid` pasa a lista: cada ítem en grilla `2.5rem 1fr`, índice en la primera columna, título y texto en la segunda; `padding-block: 16px`; filete `--border-subtle`; `row-gap: 0`. Alto esperado del ciclo: ≤1.050 px.

#### T-2 El docente controla de dónde responde la IA

- **Estado actual.** Filete; H2 y dos párrafos grises en 6 columnas; lista numerada RAG en las columnas 8 a 12. Los códigos `DRAFT`, `ACTIVE` y `RETIRED` en mono sin fondo.
- **Problema.** Hereda P-05; los códigos se pierden en el párrafo.
- **Diseño propuesto.** Códigos como pastillas mono sobre verde suave; lista numerada con índices verdes.
- **Estructura.** `.grid` sin `rule`; `d-6 t-3` y `d-from-8 t-3`.
- **Dimensiones.** Columna izquierda 588 px; lista 486 px.
- **Tipografía.** H2 `.h2`. Párrafos 17 px. Códigos: Geist Mono 500, 0,85em. Índices `.label`. Pasos 17 px.
- **Colores.** Códigos: fondo `--surface-brand-tint`, texto `--text-brand`. Pasos en `--text-primary`; filas separadas por `--border-subtle`.
- **Espaciado.** H2 → párrafos: 32 px. Código: `padding: 0.1em 0.4em`. Filas de la lista: 16 px de padding inferior.
- **Componentes.** C-10 (variante código, en `components/Codes.tsx`), C-21 Lista numerada.
- **Responsive.** Tablet: dos columnas de 342 px. Celular: apilado, 40 px entre bloques.

#### T-3 Señales y umbral de evidencia (franja secundaria)

- **Estado actual.** `SectionHead` con dos párrafos; umbral con tres estados (bordes superiores de 4 px en gris claro, gris medio y negro), marcador "Umbral: 3 participantes, configurable" con línea punteada; ejemplo de mensaje con borde izquierdo negro.
- **Problema.** P-16, P-35.
- **Diseño propuesto.** Estados con progresión de gris a verde; marcador del umbral como pastilla de tiza diluida; ejemplo en Newsreader itálica con borde verde.
- **Estructura.** Igual que hoy. La flecha "→" del eje se reemplaza por el ícono `ArrowRight` (C-25).
- **Dimensiones.** 3 columnas de 384 px. Bordes de estado: 4 px. Pastilla: 28 px de alto.
- **Tipografía.** Códigos de estado: Geist Mono 500, 14 px. Texto 17 px. Marcador `.label`. Eje `.meta`. Ejemplo: Newsreader 400 itálica, `--type-subsection` (20→22 px), interlineado 1,35.
- **Colores.** `NO_DATA`: borde `--chart-track`. `INSUFFICIENT`: `--chart-muted`. `SUFFICIENT`: `--chart-strong`. Pastilla: fondo `--surface-highlight`, texto `--text-primary`. Línea del umbral: 1 px punteada `--border-strong`. Ejemplo: borde izquierdo de 3 px `--brand`.
- **Espaciado.** Encabezado → umbral: 48 px (`.threshold-wrap`). Estado: `padding-top: 20px`. Umbral → eje: 24 px. Eje → ejemplo: 64 px. Ejemplo: `padding-left: 24px`.
- **Componentes.** C-19 Threshold, C-26 Quote (variante ejemplo), C-25.
- **Responsive.** <640 px: estados apilados (24 px), sin línea punteada, marcador estático arriba de `SUFFICIENT`.

#### T-4 De la evidencia a la acción en clase

- **Estado actual.** `SectionHead`, `Sequence` de 4 pasos y nota.
- **Diseño propuesto.** Mismo tratamiento que I-5, sin anotación.
- **Resto de campos.** Idénticos a I-5. Nota final en `--type-small`, `--text-tertiary`, 40 px arriba.

#### T-5 Privacidad desde la arquitectura

- **Estado actual.** `div.rule` con `SectionHead`; etiqueta; flujo de 7 nodos en fila con "→"; 3 ítems con filete. En celular, el flujo se corta en 3 renglones con flechas al final de renglón.
- **Problema.** P-30.
- **Diseño propuesto.** Flujo con nodos tipo chip y flechas en SVG; vertical en celular.
- **Estructura.** Se elimina el `div.rule` (queda `SectionHead` directo). Flujo con el mismo marcado; las flechas pasan a `ArrowRight` (C-25).
- **Dimensiones.** Nodos de 36 px de alto. Flechas de 16 px.
- **Tipografía.** Nodos `--type-small`, Geist 500.
- **Colores.** Nodos: fondo `--surface-raised`, borde `--border-default`, texto `--text-primary`. Nodo final: fondo `--brand`, texto `--on-brand`. Flechas `--text-tertiary`.
- **Espaciado.** Etiqueta → flujo: 32 px. Nodo ↔ flecha: 8 px. Flujo → ítems: 64 px.
- **Componentes.** C-20 Flow, C-09 Peer.
- **Responsive.** <640 px: flujo vertical alineado a la izquierda; cada flecha rota 90° (apunta hacia abajo) y queda centrada bajo su nodo con 4 px arriba y abajo.

#### T-6 Hacia dónde va (franja secundaria)

- **Estado actual.** Insignia "Especificado, todavía no construido", H2, introducción, 3 motores con filete y 2 propuestas con filete.
- **Problema.** P-32.
- **Diseño propuesto.** Todos los ítems de esta sección con filete superior punteado, para que lo no construido se lea distinto de lo que funciona.
- **Estructura.** Igual; los ítems cambian `peer--rule` por `peer--planned`.
- **Dimensiones.** Motores en 384 px; propuestas en 588 px.
- **Tipografía.** `.h4` y texto 17 px.
- **Colores.** Filete punteado `--border-strong`.
- **Espaciado.** Motores → propuestas: 64 px. Párrafos dentro de un ítem: 12 px.
- **Componentes.** C-07, C-09 (variante `peer--planned`).
- **Responsive.** Motores: a todo el ancho por debajo de 1024 px (como hoy). Propuestas: 2 columnas en tablet, apiladas en celular.

#### T-7 Lo que ya funciona y lo que todavía falta

- **Estado actual.** Dos listas con filetes; la segunda en gris.
- **Problema.** P-32.
- **Diseño propuesto.** "Ya funciona" con tilde verde y filetes sólidos; "Todavía falta" con círculo vacío, texto secundario y filetes punteados.
- **Estructura.** Igual; cada `li` suma el ícono al inicio (C-21).
- **Dimensiones.** Íconos de 16 px; filas con alto mínimo de 44 px.
- **Tipografía.** `.h3` con conteo en `--text-tertiary`. Ítems 17 px.
- **Colores.** Tilde `--brand`; círculo vacío borde de 1,5 px `--border-strong`; ítems pendientes `--text-secondary`.
- **Espaciado.** Ícono ↔ texto: 12 px. Filas: `padding-block: 12px`.
- **Componentes.** C-21 Lista de estado, C-25.
- **Responsive.** Tablet: 2 columnas (`t-3`). Celular: apiladas con 40 px.

#### T-8 Cierre

Ver C-13.

---

### 5.4 Quién soy (`app/quien-soy/page.tsx`, `content/quien-soy.ts`)

#### Q-1 Apertura

- **Estado actual.** H1 "Tomás Fossatti" de 72 px, bajada, datos unidos por "·", enlace al sitio personal y foto TEDx en las columnas 9 a 12. En tablet la foto ocupa 720 × 900 px por la clase `t-4` inexistente. Captura: `antes-quien-soy-768.jpg`.
- **Problema.** P-14, P-02.
- **Diseño propuesto.** Nombre en Newsreader, datos en mono, foto con radio de 12 px; en tablet, texto y foto lado a lado.
- **Estructura.** `grid opening`: texto `d-7 t-4`; `PhotoFrame` con `className="d-from-9 t-2"`. Los datos (`hero.facts.join(" · ")`) mantienen el mismo texto y suman la clase `facts`.
- **Dimensiones.** Foto: 384 × 480 px en escritorio (4:5), 221 × 276 px en tablet, 350 × 438 px en celular.
- **Tipografía.** H1 `.display`. Bajada `.lede`. Datos: Geist Mono 500, 13 px, tracking 0,02em.
- **Colores.** Datos `--text-secondary`.
- **Espaciado.** Bajada → datos: 32 px. Datos → enlace: 24 px.
- **Componentes.** C-23 PhotoFrame, C-05 TextLink (externo).
- **Responsive.** Tablet: `align-items: start`. Celular: foto debajo del enlace con 32 px de separación.

#### Q-2 Perspectiva

- **Estado actual.** Filete, H2 en 5 columnas y prosa de 21 px desde la columna 7.
- **Problema.** P-24.
- **Diseño propuesto.** Igual a I-8: H2 fijo y prosa primaria.
- **Estructura, dimensiones, tipografía, colores, espaciado, componentes y responsive.** Idénticos a I-8 (`.grid` sin `rule`, `h2.d-5.split__aside`, `div.d-from-7.prose.prose--lede`).

#### Q-3 Proyectos

- **Estado actual.** `div.rule` con `SectionHead`; dos proyectos con foto cuadrada, leyenda, etiqueta, H3, texto y enlace.
- **Problema.** P-34 y P-05.
- **Diseño propuesto.** Fotos con radio de 12 px; jerarquía de etiqueta, título y texto como en I-4, sin tarjeta.
- **Estructura.** Se elimina el `div.rule`. Ítems `d-6 t-3 peer`.
- **Dimensiones.** Fotos de 588 × 588 px en escritorio, 342 × 342 px en tablet.
- **Tipografía.** Leyenda `--type-small`; etiqueta `.label`; título `.h3`; texto 17 px.
- **Colores.** Leyenda `--text-tertiary`; texto `--text-secondary`.
- **Espaciado.** Foto → leyenda: 12 px. Leyenda → etiqueta: 20 px. Etiqueta → título: 8 px. Título → texto: 8 px. Texto → enlace: 16 px.
- **Componentes.** C-23, C-06, C-05.
- **Responsive.** Celular: apilados con 48 px.

#### Q-4 Exposiciones (franja secundaria)

- **Estado actual.** 2.514 px de alto en escritorio y 3.419 en celular. Bloque TEDx con texto en 5 columnas y foto desde la 9; ferias con 2 fotos apaisadas; congreso con 3 fotos verticales; entrevista.
- **Problema.** P-33, P-14, P-34.
- **Diseño propuesto.** Mismo orden y contenido; composición del bloque TEDx corregida y subbloques separados con filete uniforme.
- **Estructura.**
  - TEDx: `grid opening`; texto `d-6 t-4` centrado verticalmente; foto `d-from-9 t-2`. Botón de YouTube con ícono externo.
  - Ferias: `grid mt-16 rule`; texto `d-8`; fotos `d-6 t-3`.
  - Congreso: `grid mt-16 rule`; texto `d-6`; `photo-row` de 3 fotos.
  - Entrevista: `d-8 peer peer--rule`.
- **Dimensiones.** Foto TEDx: 384 × 512 px (3:4). Fotos de ferias: 588 × 392 px (3:2). Fotos del congreso: 384 × 512 px.
- **Tipografía.** Etiquetas `.label`; títulos `.h3`; texto 17 px; leyendas `--type-small`.
- **Colores.** Leyendas `--text-tertiary`.
- **Espaciado.** Subbloques: 64 px arriba del filete y 64 px debajo. Foto → leyenda: 12 px.
- **Componentes.** C-23, C-04 (`primary`, externo).
- **Responsive.** Tablet: TEDx en 4 + 2 columnas; ferias en 2 columnas; congreso en 3 columnas. Celular: todo apilado; en el congreso, la primera foto a todo el ancho y las otras dos en 2 columnas (como hoy).

#### Q-5 Cierre

Ver C-13. Botón "Hablemos" con `mailto:`, sin ícono externo.

---

### 5.5 Página 404 (`app/not-found.tsx`)

#### N-1 No encontramos esta página

- **Estado actual.** Etiqueta "Error 404", H1 de 52 px y botón.
- **Problema.** Hereda P-01 y P-02.
- **Diseño propuesto.** Etiqueta en mono verde, H1 en Newsreader y botón principal.
- **Estructura.** Igual. La sección suma `min-height: calc(70vh - var(--header-height))`.
- **Dimensiones.** Contenido en 8 columnas.
- **Tipografía.** `.label`, `.title`.
- **Colores.** Estándar.
- **Espaciado.** Etiqueta → H1: 16 px. H1 → botón: 32 px.
- **Componentes.** C-04.
- **Responsive.** Sin cambios de estructura.

---

## SECCIÓN 6. Especificaciones por componente

Formato: propósito, archivo, marcado, estilos, variantes y estados. Los estilos usan exclusivamente tokens de la Sección 4.

El sitio **no tiene formularios propios**: la inscripción al piloto es un Google Form externo (`FORM_URL`). Por eso no hay especificación de campos, validaciones ni mensajes de error.

### C-01 Header (`components/Header.tsx`)

**Propósito.** Mantener visibles la marca, la navegación y el CTA del piloto durante todo el recorrido.

**Marcado.**

```tsx
<header className="site-header" data-menu={ready ? "ready" : undefined}>
  <div className="container site-header__bar">
    <Wordmark />
    <nav aria-label="Principal" className="site-nav">
      <ul className="site-nav__links" id="menu-principal" data-open={open || undefined}>
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="nav-link" aria-current={pathname === link.href ? "page" : undefined}>
              {link.label}
            </Link>
          </li>
        ))}
        <li className="site-nav__cta-mobile">
          <Button href={FORM_URL} size="large">{NAV_CTA}</Button>
        </li>
      </ul>
    </nav>
    <Button href={FORM_URL} className="site-header__cta">{NAV_CTA}</Button>
    <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="menu-principal" onClick={toggle}>
      {MENU_LABEL}
    </button>
  </div>
</header>
```

**Estilos.**

| Elemento | Regla |
|---|---|
| `.site-header` | `position: sticky; top: 0; z-index: var(--z-header); background: var(--surface-header); backdrop-filter: saturate(1.4) blur(10px); -webkit-backdrop-filter: saturate(1.4) blur(10px); border-bottom: var(--border-width) solid var(--border-subtle);` Sin soporte de `backdrop-filter` (`@supports not`): `background: var(--surface-primary)` |
| `.site-header__bar` | `display: flex; align-items: center; gap: var(--space-4); height: var(--header-height);` |
| `.wordmark` | `margin-right: auto` (C-02) |
| `.site-nav__links` (≥1024) | `display: flex; gap: var(--space-1);` |
| `.nav-link` | `display: inline-flex; align-items: center; min-height: 44px; padding-inline: var(--space-3); font-size: 0.9375rem; font-weight: var(--weight-medium); color: var(--text-secondary); transition: color var(--duration-fast) var(--ease-standard);` |
| `.nav-link:hover` | `color: var(--text-primary)` |
| `.nav-link[aria-current="page"]` | `color: var(--text-primary); text-decoration: underline; text-decoration-color: var(--brand); text-decoration-thickness: 2px; text-underline-offset: 8px;` |
| `.site-header__cta` | Botón `primary` tamaño por defecto (40 px) con ícono externo; `margin-left: var(--space-2)` |
| `.menu-toggle` | Oculto en ≥1024. Visible <1024: `min-height: 44px; min-width: 44px; padding-inline: var(--space-4); border: var(--border-width) solid var(--border-default); border-radius: var(--radius-control); background: transparent; color: var(--text-primary); font: var(--weight-medium) 0.9375rem/1 var(--font-sans);` Con `aria-expanded="true"`: `background: var(--surface-secondary)` |
| `.site-nav__cta-mobile` | `display: none` salvo <480 px dentro del panel abierto |

**Medidas.** Alto: 64 px (≥1024) y 56 px (<1024). A 1440: marca a la izquierda; enlaces y CTA alineados a la derecha.

**Estados.** Hover y actual según la tabla. Foco: anillo global (2 px `--focus`, separación 3 px, radio `--radius-control`).

### C-02 Marca (`components/Wordmark.tsx`, nuevo)

**Propósito.** Unificar la marca de header y footer (hoy duplicada).

**Marcado.** `Link` a `ROUTES.inicio` (header) o `span` (footer, prop `as="span"`), con `className="wordmark"`. Contiene un SVG de 24 × 24 px con los mismos trazos que `app/icon.svg` y el texto "Educai".

```tsx
<svg viewBox="0 0 64 64" width="24" height="24" aria-hidden="true" focusable="false">
  <rect width="64" height="64" rx="14" fill="var(--brand)" />
  <path d="M21 16h23v7H29v6h13v7H29v5h15v7H21z" fill="var(--on-brand)" />
</svg>
```

**Estilos.** `.wordmark { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; font-family: var(--font-display); font-weight: var(--weight-semibold); font-size: 1.375rem; letter-spacing: var(--tracking-display); line-height: 1; color: var(--text-primary); }`. En el footer, `font-size: 1.125rem` y el SVG de 20 px.

### C-03 Menú en pantallas chicas (parte de `Header`)

**Comportamiento.**

1. Estado `open` con `useState(false)` y `ready` con `useState(false)`; `useEffect(() => setReady(true), [])`.
2. Sin JavaScript (antes de hidratar), `data-menu` no existe y los enlaces se muestran en una segunda fila como hoy: el sitio sigue navegable.
3. Con `data-menu="ready"` y <1024 px, `.site-nav__links` se oculta salvo con `data-open`.
4. Se cierra al cambiar `pathname`, al presionar Escape (y el foco vuelve a `.menu-toggle`), al hacer clic en un enlace y con `pointerdown` fuera del header.
5. No bloquea el desplazamiento de la página.

**Estilos del panel** (`.site-header[data-menu="ready"] .site-nav__links[data-open]`, <1024 px):

| Propiedad | Valor |
|---|---|
| Posición | `position: absolute; top: 100%; left: 0; right: 0;` (el header fijo es el bloque contenedor) |
| Fondo y borde | `background: var(--surface-primary); border-bottom: var(--border-width) solid var(--border-default); box-shadow: var(--shadow-menu);` |
| Disposición | `display: flex; flex-direction: column; padding: var(--space-2) var(--gutter) var(--space-6);` |
| Enlaces | `min-height: 52px; padding-inline: 0; font-size: 1.125rem; color: var(--text-primary); border-bottom: var(--border-width) solid var(--border-subtle);` |
| CTA dentro del panel (<480 px) | `margin-top: var(--space-4)`; botón grande a `width: 100%` |
| Entrada | Con `prefers-reduced-motion: no-preference`: de `opacity: 0; transform: translateY(-8px)` a `opacity: 1; transform: none` en `--duration-base` y `--ease-emphasized` (usar `@starting-style`) |

**Visibilidad del CTA del header.** ≥480 px: visible junto al botón de menú. <480 px: oculto en la barra y presente dentro del panel. La regla que lo oculta tiene que ganarle a `.button { display: inline-flex }`: usar `.site-header__bar .site-header__cta { display: none; }` dentro de `@media (max-width: 479px)`, o declararla después de los estilos de botón. En la maqueta de 3.9 una regla de igual especificidad declarada antes dejó el CTA visible y provocó desborde horizontal. Verificación de ancho a 480 px: marca (≈112 px) + CTA (≈210 px) + menú (≈76 px) + separaciones (32 px) = 430 px dentro de 440 px útiles.

### C-04 Button (`components/Button.tsx`)

**API.** `href`, `variant?: "primary" | "secondary"`, `size?: "default" | "large"`, `className?: string`, `children`. Se mantiene la detección de enlaces externos y `mailto:`.

**Agregados.** Si `href` es externo (`https?://`), después del texto se renderizan `<ArrowUpRight className="button__icon" />` y `<span className="visually-hidden"> {NEW_TAB_LABEL}</span>`. Los `mailto:` no llevan ícono.

**Estilos.**

| Selector | Regla |
|---|---|
| `.button` | `display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2); min-height: 40px; padding: 0 var(--space-4); border-radius: var(--radius-control); border: var(--border-width) solid var(--accent); background: var(--accent); color: var(--on-accent); font-family: var(--font-sans); font-size: 0.9375rem; font-weight: var(--weight-medium); line-height: 1.2; white-space: nowrap; transition: background-color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);` |
| `.button:hover` | `background: var(--accent-hover); border-color: var(--accent-hover);` |
| `.button:active` | `background: var(--accent-active); border-color: var(--accent-active); transform: translateY(1px);` |
| `.button--large` | `min-height: 52px; padding: 0 var(--space-6); font-size: var(--type-body); font-weight: var(--weight-semibold);` |
| `.button--secondary` | `background: transparent; color: var(--text-primary); border-color: var(--border-strong);` |
| `.button--secondary:hover` | `background: var(--surface-raised); border-color: var(--text-primary);` |
| `.button--secondary:active` | `background: var(--surface-secondary);` |
| `.button__icon` | `width: 1em; height: 1em; flex: none;` |
| `.actions` | `display: flex; flex-wrap: wrap; gap: var(--space-3);` En <640 px dentro de I-1 y C-13: `flex-direction: column; align-items: stretch;` y botones a `width: 100%` |

**Variantes resultantes.**

| Variante | Fondo | Texto | Borde | Hover | Uso |
|---|---|---|---|---|---|
| Principal | `--brand` | `--on-brand` | `--brand` | `--brand-hover` | CTA del piloto, YouTube, 404 |
| Secundario | transparente | `--text-primary` | `--border-strong` (3,37:1) | fondo `--surface-raised`, borde `--text-primary` | "Ver resultados del test", "Ver resultados completos" |
| Sobre contraste | `--text-on-contrast` | `--on-contrast-button-text` | igual al fondo | `--on-contrast-button-hover` | Botón del cierre (C-13); se obtiene por redefinición de tokens (4.1.2) |

Se elimina la regla `.band--contrast .button` de `main`.

### C-05 TextLink (`components/Button.tsx`)

**Agregados.** Ícono al final: `ArrowRight` para rutas internas y `ArrowUpRight` + texto oculto `NEW_TAB_LABEL` para externas. Clase del ícono: `text-link__icon`.

| Selector | Regla |
|---|---|
| `.text-link` | `display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-weight: var(--weight-medium); color: var(--text-primary); text-decoration: underline; text-decoration-color: color-mix(in srgb, var(--brand) 45%, transparent); text-decoration-thickness: 1.5px; text-underline-offset: 5px; transition: color var(--duration-fast) var(--ease-standard), text-decoration-color var(--duration-fast) var(--ease-standard);` |
| `.text-link:hover` | `color: var(--text-brand); text-decoration-color: currentColor;` |
| `.text-link__icon` | `width: 16px; height: 16px; flex: none; transition: transform var(--duration-base) var(--ease-standard);` |
| `.text-link:hover .text-link__icon` | Interno: `transform: translateX(2px)`. Externo: `transform: translate(2px, -2px)` |

`gap: 6px` y `text-underline-offset: 5px` son ajustes ópticos sin token propio; se aceptan como literales en px por ser medidas de detalle tipográfico.

### C-06 Label (`.label`)

`font-family: var(--font-mono); font-size: var(--type-label); line-height: var(--leading-compact); font-weight: var(--weight-medium); letter-spacing: var(--tracking-label); color: var(--text-brand);`

Excepciones: dentro de `.note`, `color: var(--text-primary)`; dentro de superficies verdes, `--text-brand` ya vale `--highlight` (4.1.2).

### C-07 StatusBadge (`.status`)

`display: inline-flex; align-items: center; gap: var(--space-2); min-height: 28px; padding: 0 var(--space-3); border-radius: var(--radius-pill); border: var(--border-width) solid var(--border-default); background: var(--surface-raised); font-size: var(--type-meta); font-weight: var(--weight-medium); color: var(--text-secondary);` El `::before` actual (círculo vacío de 8 px con borde de 1,5 px en `currentColor`) se conserva porque codifica "no construido".

### C-08 Note y Panel

| Clase | Regla | Uso |
|---|---|---|
| `.note` | `background: var(--surface-secondary); border-left: var(--border-width-accent) solid var(--border-strong); border-radius: 0 var(--radius) var(--radius) 0; padding: var(--space-5) var(--space-6); max-width: var(--measure-caption);` | I-7 |
| `.panel` | `background: var(--surface-secondary); border-radius: var(--radius); padding: var(--space-12);` <1024: `var(--space-10)`; <640: `var(--space-6)` | R-4 |
| `.panel--highlight` | `background: var(--surface-highlight); padding: var(--space-6);` | Anotación de `Sequence` (C-15) |

### C-09 Card y Peer

| Clase | Regla |
|---|---|
| `.card` | `background: var(--surface-raised); border: var(--border-width) solid var(--border-default); border-radius: var(--radius); padding: var(--space-8);` <1024: `padding: var(--space-6)` |
| `.peer > .label + .h3` | `margin-top: var(--space-3)` |
| `.peer > .h3 + p`, `.peer > .h4 + p` | `margin-top: var(--space-2)` |
| `.peer > p + p` | `margin-top: var(--space-3)` |
| `.peer--rule` | `border-top: var(--border-width) solid var(--border-default); padding-top: var(--space-5);` |
| `.peer--planned` | `border-top: var(--border-width) dashed var(--border-strong); padding-top: var(--space-5);` |

Las tarjetas se usan solo en I-4. No se agregan sombras a las tarjetas.

### C-10 Chip, código y datos en mono

| Clase | Regla | Uso |
|---|---|---|
| `.chips` | `display: flex; flex-wrap: wrap; gap: var(--space-2);` | T-1 |
| `.chip` | `display: inline-flex; align-items: center; min-height: 28px; padding: 0 var(--space-3); border: var(--border-width) solid var(--border-default); border-radius: var(--radius-small); background: var(--surface-raised); font-family: var(--font-mono); font-size: var(--type-label); font-weight: var(--weight-medium); color: var(--text-primary);` | T-1 |
| `.code` | `font-family: var(--font-mono); font-size: 0.85em; font-weight: var(--weight-medium); padding: 0.1em 0.4em; border-radius: var(--radius-small); background: var(--surface-brand-tint); color: var(--text-brand);` | `WithCodes` en T-2 |
| `.facts` | `font-family: var(--font-mono); font-size: var(--type-label); font-weight: var(--weight-medium); letter-spacing: var(--tracking-label); color: var(--text-secondary);` | Q-1 |

### C-11 Section y franjas (`components/Section.tsx`)

**API nueva.** Se suman dos props: `closing?: boolean` (agrega `section--closing`) y `rule?: boolean` (por defecto `true`; con `false` agrega `section--no-rule`). Comportamiento y estilos en 5.0.1 y 5.0.2.

Variable de anillo para nodos de secuencias dentro de franjas: `.band--secondary { --ring-bg: var(--surface-secondary); }`.

### C-12 SectionHead (`components/Section.tsx`)

Sin cambios de API. `.section-head { margin-bottom: var(--section-head-gap); }` y `.section-head .stack > * + * { margin-top: var(--space-4); }`.

### C-13 Closing (`components/Closing.tsx`)

**Marcado.**

```tsx
<Section closing labelledBy={id}>
  <div className="closing">
    <div className="grid">
      <h2 id={id} className="h2 closing__title d-7">{title}</h2>
      <div className="d-from-8 closing__body">
        <p className="closing__text">{text}</p>
        <div className="actions">
          <Button href={href} size="large">{cta}</Button>
        </div>
      </div>
    </div>
  </div>
</Section>
```

**Estilos.**

| Selector | Regla |
|---|---|
| `.closing` | Redefinición de tokens de 4.1.2; `border-radius: var(--radius-large); padding: var(--space-16);` 640–1023: `padding: var(--space-14) var(--space-10);` <640: `padding: var(--space-10) var(--space-6); border-radius: var(--radius);` |
| `.closing__title` | `font-family: var(--font-display); font-weight: var(--weight-medium); font-size: var(--type-section); line-height: var(--leading-section); letter-spacing: var(--tracking-section); color: var(--text-on-contrast);` |
| `.closing__text` | `font-size: var(--type-body); color: var(--text-on-contrast-secondary); max-width: var(--measure);` |
| `.closing .actions` | `margin-top: var(--space-8)` |
| `.closing__body` (≥1024) | `align-self: end` |

**Medidas.** Panel de 1200 px de ancho en escritorio con 64 px de padding; grilla interna de 1072 px. Título en 7 columnas internas; texto y botón desde la columna 8.

**Responsive.** <1024 px: título a todo el ancho y cuerpo debajo con 24 px de separación. <640 px: botón a todo el ancho.

**Variante.** En Quién soy el botón es `mailto:` y no lleva ícono externo.

### C-14 ProductView (`components/ProductView.tsx`)

Sin cambios de marcado. Estilos:

| Selector | Regla |
|---|---|
| `.product-view` | `display: grid; border: var(--border-width) solid var(--border-default); border-radius: var(--radius-large); background: var(--surface-raised); box-shadow: var(--shadow-raised); overflow: hidden;` |
| `.product-view__pane` | `padding: var(--space-6);` |
| `.product-view__pane:first-child` | `background: var(--surface-secondary);` |
| `.product-view__pane + .product-view__pane` | `border-top: var(--border-width) solid var(--border-default); background: var(--surface-raised);` |
| `.product-view__pane > .label` | `margin-bottom: var(--space-4);` |
| `.chat__message` | `max-width: 85%; padding: var(--space-3) var(--space-4); border-radius: var(--radius); font-size: var(--type-small); line-height: var(--leading-compact);` |
| `.chat__message--student` | `justify-self: end; background: var(--brand); color: var(--on-brand); border-bottom-right-radius: var(--space-1);` |
| `.chat__message--tutor` | `justify-self: start; background: var(--surface-raised); color: var(--text-primary); border: var(--border-width) solid var(--border-default); border-bottom-left-radius: var(--space-1);` |
| `.topics` | `display: grid; gap: var(--space-4);` |
| `.topics__label` | `font-size: var(--type-small); color: var(--text-primary);` |
| `.topics__track` | `margin-top: var(--space-2); height: var(--space-2); border-radius: var(--radius-data); background: var(--chart-track); overflow: hidden;` |
| `.topics__fill` | `height: 100%; background: var(--chart-strong); border-radius: var(--radius-data);` |
| `.product-view__note` | `padding: 0 var(--space-6) var(--space-5); background: var(--surface-raised); color: var(--text-tertiary); font-size: var(--type-meta);` |

**Tablet (640–1023 px).** `.product-view { grid-template-columns: repeat(2, minmax(0, 1fr)); }`; el segundo panel pasa a `border-top: 0; border-left: var(--border-width) solid var(--border-default);`; la nota ocupa `grid-column: 1 / -1` con `border-top: var(--border-width) solid var(--border-default); padding-top: var(--space-4);`.

### C-15 Sequence (`components/Sequence.tsx`)

Sin cambios de marcado. Estilos:

| Selector | Regla |
|---|---|
| `.sequence__step` | `border-top: var(--border-width) solid var(--border-strong); padding: var(--space-6) var(--space-6) 0 0;` |
| `.sequence__step::before` | `top: -6px; width: 11px; height: 11px; border-radius: 50%; background: var(--brand); box-shadow: 0 0 0 3px var(--ring-bg, var(--surface-primary));` |
| `.sequence__index` | Estilo de `.label` (mono 13 px, `--text-brand`), `margin-bottom: var(--space-2)` |
| `.sequence__step .h4 + p` | `margin-top: var(--space-1)` |
| `.sequence__annotation` | `margin-top: var(--space-8)` |
| `.sequence__annotation-body` | Estilo de `.panel--highlight` + `border-radius: var(--radius)`; se elimina el `border-top` de 2 px |
| Vertical (<1024) | `.sequence { border-left: var(--border-width) solid var(--border-strong); padding-left: var(--space-6); margin-left: 5px; }` y `.sequence__step::before { top: 6px; left: calc(-1 * var(--space-6) - 6px); }` |

### C-16 Barras (`components/Bars.tsx`)

Sin cambios de marcado. Estilos:

| Selector | Regla |
|---|---|
| `.bars` | `gap: var(--space-6)` |
| `.bars__row-head` | `display: flex; justify-content: space-between; align-items: baseline; gap: var(--space-4); margin-bottom: var(--space-2); font-size: var(--type-body);` |
| `.bars__value` | `font-variant-numeric: tabular-nums; font-weight: var(--weight-medium); white-space: nowrap;` |
| `.bars__track` | `height: 32px; background: var(--chart-track); border-radius: var(--radius-data);` <640: `height: 28px` |
| `.bars--compact .bars__track` | `height: 12px` |
| `.bars__fill` | `height: 100%; border-radius: var(--radius-data); background: var(--chart-muted);` |
| `.bars__fill--strong` | `background: var(--chart-strong)` |
| `.bars__scale` | `margin-top: var(--space-2); color: var(--text-tertiary); font-size: var(--type-meta); font-variant-numeric: tabular-nums;` |
| `.bar-group + .bar-group` | `margin-top: var(--space-8)` |

Sin animación (ver 4.10).

### C-17 RatingRange (`components/Bars.tsx`)

| Selector | Regla |
|---|---|
| `.rating__track` | `height: 28px; background: var(--chart-track); border-radius: var(--radius-data);` |
| `.rating__span` | `background: var(--chart-muted); border-radius: var(--radius-data);` |
| `.rating__span--strong` | `background: var(--chart-strong)` |
| `.rating__ticks` | `color: var(--text-tertiary); font-size: var(--type-meta);` |

### C-18 Stat, Delta y grupos de cifras

| Selector | Regla |
|---|---|
| `.stat__value` | `display: block; font-size: var(--type-stat); line-height: 1; font-weight: var(--weight-semibold); letter-spacing: var(--tracking-stat); font-variant-numeric: tabular-nums; color: var(--text-primary); margin-block: var(--space-2) var(--space-3);` |
| `.stat__detail` | `font-size: var(--type-small); color: var(--text-secondary); max-width: var(--measure-stat);` |
| `.delta` | `display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--space-3) var(--space-4); margin-bottom: var(--space-10);` |
| `.delta__value` | `font-size: var(--type-stat-hero); line-height: 1; font-weight: var(--weight-semibold); letter-spacing: var(--tracking-stat); font-variant-numeric: tabular-nums; color: var(--brand); text-decoration: underline; text-decoration-color: var(--highlight); text-decoration-thickness: 0.08em; text-underline-offset: 0.08em; text-decoration-skip-ink: none;` |
| `.delta > .secondary` | `font-size: var(--type-lede); line-height: var(--leading-lede); max-width: 16em; text-wrap: balance;` (evita que "parcial" quede solo en el segundo renglón) |
| `.delta` (<640) | `flex-direction: column; align-items: flex-start; gap: var(--space-2);` (aplica a I-6 y R-1) |
| `.delta--stacked` | Solo en `@media (min-width: 1024px)`: `flex-direction: column; align-items: flex-start; gap: var(--space-3);` (R-1, columna izquierda de 384 px). Entre 640 y 1023 px el delta de R-1 queda en línea |
| `.stats-pair` | `display: grid; gap: var(--space-8);` 640–1023: `grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: var(--column-gap);` |
| `.context-list` (<640) | Cada `div` hijo: `display: grid; grid-template-columns: 7.5rem minmax(0, 1fr); column-gap: var(--space-4); align-items: baseline; padding-block: var(--space-4); border-top: var(--border-width) solid var(--border-default);`; el `dt` pasa a la columna 2, fila 1; el `.stat__value` a la columna 1, filas 1 y 2, con `font-size: var(--type-section); margin: 0;`; el `.stat__detail` a la columna 2, fila 2 |

`.delta__value` es un `span` y se mantiene en línea (`display: inline`), para que el subrayado de tiza acompañe solo a los dígitos.

### C-19 Threshold (umbral de evidencia)

| Selector | Regla |
|---|---|
| `.threshold__state` | `padding-top: var(--space-5); border-top: var(--border-width-data) solid var(--chart-track);` |
| `.threshold__state:nth-child(2)` | `border-top-color: var(--chart-muted)` |
| `.threshold__state--met` | `border-top-color: var(--chart-strong)` |
| `.threshold__state--met::before` | Línea punteada: `border-left: var(--border-width) dashed var(--border-strong)` (se conserva la geometría actual) |
| `.threshold__marker` | `display: inline-flex; align-items: center; min-height: 28px; padding: 0 var(--space-3); border-radius: var(--radius-pill); background: var(--surface-highlight); color: var(--text-primary);` + estilo `.label` con `color: var(--text-primary)` |
| `.threshold__state .h4` | `font-family: var(--font-mono); font-weight: var(--weight-medium); font-size: 0.875rem; letter-spacing: 0;` |
| `.threshold__axis` | `color: var(--text-tertiary)`; la flecha final es `ArrowRight` de 14 px |

### C-20 Flow (recorrido de los datos)

| Selector | Regla |
|---|---|
| `.flow` | `display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3) var(--space-2);` |
| `.flow li` | `display: inline-flex; align-items: center; gap: var(--space-2);` |
| `.flow__node` | `display: inline-flex; align-items: center; min-height: 36px; padding: 0 var(--space-3); border: var(--border-width) solid var(--border-default); border-radius: var(--radius-small); background: var(--surface-raised); font-size: var(--type-small); font-weight: var(--weight-medium); color: var(--text-primary);` |
| `.flow__node--end` | `background: var(--brand); border-color: var(--brand); color: var(--on-brand);` |
| `.flow__arrow` | Contiene `ArrowRight` de 16 px; `color: var(--text-tertiary)` |
| <640 px | `.flow { flex-direction: column; align-items: flex-start; gap: var(--space-1); }`, `.flow li { flex-direction: column; align-items: flex-start; gap: var(--space-1); }`, `.flow__arrow svg { transform: rotate(90deg); }` y `.flow__arrow { padding-left: var(--space-4); }` |

### C-21 Listas

| Clase | Regla | Uso |
|---|---|---|
| `.list-numbered li` | `display: grid; grid-template-columns: 2rem minmax(0, 1fr); align-items: baseline; padding-bottom: var(--space-4); border-bottom: var(--border-width) solid var(--border-subtle);` índice con estilo `.label` | T-2 |
| `.list-ruled li` | `display: flex; align-items: center; gap: var(--space-3); min-height: 44px; padding-block: var(--space-3); border-top: var(--border-width) solid var(--border-subtle);` | T-7 "Ya funciona": ícono `Check` 16 px en `--brand` antes del texto |
| `.list-ruled--pending li` | Igual, con `border-top-style: dashed; border-top-color: var(--border-strong); color: var(--text-secondary);` y un `::before` de círculo vacío de 10 px (`border: 1.5px solid var(--border-strong); border-radius: 50%`) en lugar del ícono | T-7 "Todavía falta" |
| `.cycle-grid` (<640) | Ver T-1 | T-1 |

La segunda lista de T-7 cambia `className` de `list-ruled mt-8 secondary` a `list-ruled list-ruled--pending mt-8`.

### C-22 FAQ (acordeón)

**Marcado** (en `app/page.tsx`, reemplaza el `dl`):

```tsx
<div className="d-from-6 faq">
  {faq.items.map((item) => (
    <details key={item.question} className="faq__item">
      <summary className="faq__question">
        <span>{item.question}</span>
        <Plus className="faq__icon" />
      </summary>
      <p className="faq__answer">{item.answer}</p>
    </details>
  ))}
</div>
```

**Estilos.**

| Selector | Regla |
|---|---|
| `.faq__item` | `border-top: var(--border-width) solid var(--border-default);` |
| `.faq__item:last-child` | `border-bottom: var(--border-width) solid var(--border-default);` |
| `.faq__question` | `display: flex; align-items: center; justify-content: space-between; gap: var(--space-4); min-height: 56px; padding-block: var(--space-4); cursor: pointer; list-style: none; font-size: var(--type-card-title); line-height: var(--leading-card); font-weight: var(--weight-semibold); color: var(--text-primary); transition: color var(--duration-fast) var(--ease-standard);` |
| `.faq__question::-webkit-details-marker` | `display: none` |
| `.faq__question:hover` | `color: var(--text-brand)` |
| `.faq__icon` | `width: 20px; height: 20px; flex: none; color: var(--text-brand); transition: transform var(--duration-base) var(--ease-standard);` |
| `.faq__item[open] .faq__icon` | `transform: rotate(45deg)` |
| `.faq__answer` | `margin: 0; padding-bottom: var(--space-6); color: var(--text-secondary); max-width: var(--measure);` |

**Estados.** Cerrado por defecto. Foco con el anillo global sobre `summary`. Teclado: Enter y Espacio abren y cierran (comportamiento nativo). El contenido cerrado sigue en el DOM, así que la búsqueda del navegador lo encuentra y los datos estructurados no cambian.

### C-23 PhotoFrame (`components/PhotoFrame.tsx`)

Sin cambios de API. `.photo { border-radius: var(--radius); background: var(--surface-secondary); }`. Leyenda: `.photo-figure figcaption { margin-top: var(--space-3); font-size: var(--type-small); color: var(--text-tertiary); }`. Las relaciones de aspecto (`portrait` 4:5, `tall` 3:4, `landscape` 3:2, `square` 1:1) se conservan. Los `sizes` de Quién soy se ajustan a las columnas nuevas (7.1).

### C-24 Footer (`components/Footer.tsx`)

**Marcado.**

```tsx
<footer className="site-footer">
  <div className="container site-footer__inner">
    <Wordmark as="span" />
    <p className="site-footer__credit">
      {FOOTER.before}
      <a className="site-footer__person" href={PERSONAL_SITE_URL} target="_blank" rel="noopener me">
        {FOOTER.name}
        <span className="visually-hidden"> {NEW_TAB_LABEL}</span>
      </a>
      {FOOTER.after}
    </p>
    <ul className="site-footer__links">
      <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener">Instagram<span className="visually-hidden"> {NEW_TAB_LABEL}</span></a></li>
      <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
    </ul>
  </div>
</footer>
```

**Estilos.**

| Selector | Regla |
|---|---|
| `.site-footer` | `border-top: var(--border-width) solid var(--border-subtle); font-size: var(--type-small); color: var(--text-secondary);` |
| `.site-footer__inner` | `display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-2) var(--space-8); padding-block: var(--space-10);` |
| `.site-footer__credit` | `margin-right: auto` (≥1024) |
| `.site-footer__links` | `display: flex; flex-wrap: wrap; gap: 0 var(--space-5);` |
| `.site-footer a` | `display: inline-flex; align-items: center; min-height: 44px; transition: color var(--duration-fast) var(--ease-standard);` |
| `.site-footer a:hover` | `color: var(--text-primary)` |
| `.site-footer__person` | `display: inline; text-decoration: underline; text-decoration-color: var(--border-strong); text-underline-offset: 3px;` (en línea dentro del párrafo) |

**Responsive.** <1024 px: columna; marca, crédito y enlaces apilados con 8 px. La navegación en el footer es una recomendación aparte (`E-5`).

### C-25 Íconos (`components/Icons.tsx`, nuevo)

Cuatro componentes sin dependencias. Atributos comunes: `viewBox="0 0 16 16"`, `width` y `height` 16 por defecto (aceptan `className`), `fill="none"`, `stroke="currentColor"`, `strokeWidth={1.5}`, `strokeLinecap="round"`, `strokeLinejoin="round"`, `aria-hidden="true"`, `focusable="false"`.

| Componente | Trazo (`d`) | Uso |
|---|---|---|
| `ArrowRight` | `M3 8h10M9 4l4 4-4 4` | Enlaces internos, flujo de datos, eje del umbral |
| `ArrowUpRight` | `M5 11L11 5M6 5h5v5` | Enlaces y botones externos |
| `Check` | `M3.5 8.5l3 3 6-7` | "Ya funciona" |
| `Plus` | `M8 3v10M3 8h10` | Acordeón |

### C-26 Quote y ejemplo

| Selector | Regla |
|---|---|
| `.quote` | `font-family: var(--font-display); font-style: italic; font-weight: var(--weight-regular); font-size: var(--type-quote); line-height: var(--leading-quote); letter-spacing: var(--tracking-tight); max-width: var(--measure-quote); text-wrap: balance;` |
| `.quote::before` | `content: ""; display: block; width: 48px; height: var(--border-width-data); background: var(--highlight); margin-bottom: var(--space-8);` <640: `width: 40px; margin-bottom: var(--space-6);` |
| `.example` | `border-left: var(--border-width-accent) solid var(--brand); padding-left: var(--space-6);` |
| `.example blockquote` | `font-family: var(--font-display); font-style: italic; font-weight: var(--weight-regular); font-size: var(--type-subsection); line-height: 1.35; margin-block: var(--space-2);` |

### C-27 Enlace para saltar al contenido

`.skip-link { z-index: var(--z-skip); background: var(--brand); color: var(--on-brand); border-radius: var(--radius-small); padding: var(--space-3) var(--space-4); font-size: var(--type-small); font-weight: var(--weight-medium); }` La posición oculta y la visible al foco se conservan.

---

## SECCIÓN 7. Mapeo técnico

Todas las rutas y líneas corresponden a `main` @ `b00a979`.

### 7.1 Archivos, componentes y modificaciones

| Archivo | Componente o bloque | Modificación | Tokens que se crean o usan | Dependencias | Posibles efectos secundarios |
|---|---|---|---|---|---|
| `app/globals.css` | Tokens (líneas 1–107) | Reemplazar por el bloque de 4.12 | Todos los de la Sección 4 | `app/layout.tsx` debe exponer `--font-newsreader` | Cambia el aspecto de todas las páginas a la vez |
| `app/globals.css` | Base, tipografía, grilla, secciones | Reglas 4.2.3, 4.9 (clases `t-*`, breakpoints), 5.0; eliminar `.mono` y `.numeric`; reemplazar `.band--contrast .button` por la redefinición de 4.1.2 | `--section-y*`, `--header-height`, `--measure*` | — | Todos los `@media` existentes cambian de umbral (ver 4.9) |
| `app/globals.css` | Estilos de componentes | Reescribir según C-01 a C-27 | Según cada componente | — | Remapear los usos de `--surface-primary` como "blanco": `.chat__message--student` (color → `--on-brand`), `.flow__node` (fondo → `--surface-raised`), `.flow__node--end` (fondo → `--brand`), `.skip-link` (fondo → `--brand`), segundo panel de `.product-view` (fondo → `--surface-raised`) |
| `app/layout.tsx` | `RootLayout`, `viewport` | Cargar Newsreader (4.2.1) y sumar su variable al `className` de `<html>`. `themeColor`: claro `#faf8f4`, oscuro `#0e1512` | `--font-newsreader` | `next/font/google` (incluida en Next) | Dos archivos de fuente más (normal e itálica, subconjunto latino); Next calcula la fuente de respaldo ajustada para evitar saltos de diseño |
| `components/Header.tsx` | `Header` | Header fijo, `Wordmark`, CTA con `<Button>` (reemplaza el `<a className="button">` de la línea 29), menú (C-01, C-03) | `--surface-header`, `--header-height`, `--z-header`, `--shadow-menu` | `Wordmark`, `Button`, `content/site.ts` (`MENU_LABEL`) | Sigue siendo componente de cliente; suma un listener de teclado y uno de `pointerdown` mientras el menú está abierto |
| `components/Wordmark.tsx` | `Wordmark` (nuevo) | C-02 | `--brand`, `--on-brand`, `--font-display` | `next/link` | Reemplaza el texto "Educai" en `Header` y `Footer` |
| `components/Icons.tsx` | `ArrowRight`, `ArrowUpRight`, `Check`, `Plus` (nuevo) | C-25 | `currentColor` | — | — |
| `components/Button.tsx` | `Button`, `TextLink` | Prop `className`; íconos; texto oculto de pestaña nueva (C-04, C-05) | `--accent*`, `--radius-control`, `--duration-fast` | `Icons`, `content/site.ts` (`NEW_TAB_LABEL`) | El texto accesible de todos los botones externos suma "(se abre en una pestaña nueva)" |
| `components/Section.tsx` | `Section`, `SectionHead` | Props `closing` y `rule` (C-11) | `--section-y`, `--section-y-band`, `--section-head-gap` | — | La separación automática reemplaza los `.rule` de página |
| `components/Closing.tsx` | `Closing` | Usar `Section` con `closing`; panel C-13 | `--surface-contrast`, `--radius-large`, redefiniciones de 4.1.2 | `Section`, `Button` | Afecta el final de las 4 páginas |
| `components/ProductView.tsx` | `ProductView` | Sin cambios de marcado (C-14 es solo CSS) | `--radius-large`, `--shadow-raised`, `--brand` | — | — |
| `components/Sequence.tsx` | `Sequence` | Sin cambios de marcado (C-15 es solo CSS) | `--brand`, `--surface-highlight`, `--ring-bg` | — | Afecta I-5 y T-4 |
| `components/Bars.tsx` | `ApprovalBars`, `AdoptionBars`, `RatingRange` | Sin cambios de marcado (C-16, C-17 son solo CSS) | `--chart-*`, `--radius-data` | — | Afecta I-6, R-1 y R-2 |
| `components/Codes.tsx` | `WithCodes` | `<code>` pasa a `<code className="code">` | `--surface-brand-tint`, `--text-brand` | — | Solo T-2 |
| `components/PhotoFrame.tsx` | `PhotoFrame` | Sin cambios de API | `--radius` | — | — |
| `components/Footer.tsx` | `Footer` | Marcado de C-24 | `--border-subtle`, `--type-small` | `Wordmark`, `content/site.ts` (`NEW_TAB_LABEL`) | El borde del footer pasa a ocupar todo el ancho |
| `app/page.tsx` | I-1 | Sin cambios de marcado; acciones a `width: 100%` en <640 por CSS | — | — | — |
| `app/page.tsx` | I-2 (líneas 61–62 y `TensionRow`) | Modificadores `pairs__head--teachers`, `pairs__head--students`, `pairs__who--teachers`, `pairs__who--students` | `--brand`, `--highlight` | — | — |
| `app/page.tsx` | I-4 (línea 78) | Audiencias: `className="d-6 t-3 peer card"` | `--surface-raised` | — | — |
| `app/page.tsx` | I-6 (línea 128) | Envolver las dos cifras en `div.stats-pair`; sumar `t-6` a la columna | — | — | — |
| `app/page.tsx` | I-8 (línea 172) e I-9 (línea 189) | Quitar `rule`; sumar `split__aside` al H2 | — | — | — |
| `app/page.tsx` | I-9 (línea 193) | Reemplazar el `dl` por el acordeón de C-22 | — | `Icons` | Las respuestas quedan cerradas al cargar |
| `app/resultados/page.tsx` | R-1 (líneas 44, 53, 59) | `d-4 t-2` → `d-4 t-6`; `d-from-6 t-4` → `d-from-6 t-6`; `div.delta` suma `delta--stacked`; el `dl` suma `context-list` | `--type-stat-hero` | — | Corrige P-14 |
| `app/resultados/page.tsx` | R-2 (línea 86) | `d-from-9 stack-loose` → `d-from-9 t-6` con un `div.stats-pair` adentro | — | — | — |
| `app/resultados/page.tsx` | R-4 (línea 119) | `Section` con `rule={false}`; `div.panel` con `.grid` interno; quitar `rule` | `--surface-secondary` | — | — |
| `app/funcionamiento-tecnico/page.tsx` | T-1 (líneas 46–47, 59) | Tecnologías como `ul.chips`; ciclo con comportamiento compacto en <640 por CSS | — | — | El texto visible pierde las comas y el punto final de la lista de tecnologías (excepción aceptada en 9.6) |
| `app/funcionamiento-tecnico/page.tsx` | T-2 (línea 76) | Quitar `rule` | — | — | — |
| `app/funcionamiento-tecnico/page.tsx` | T-3 (línea 131) | Reemplazar " →" por `<ArrowRight />` dentro del `span` del eje | — | `Icons` | — |
| `app/funcionamiento-tecnico/page.tsx` | T-5 (líneas 151 y 164) | Quitar el `div.rule`; el contenido de `.flow__arrow` pasa a `<ArrowRight />` | — | `Icons` | — |
| `app/funcionamiento-tecnico/page.tsx` | T-6 (líneas 195, 207) | `peer--rule` → `peer--planned` | — | — | — |
| `app/funcionamiento-tecnico/page.tsx` | T-7 (línea 224) | Primera lista con `<Check />` en cada ítem; segunda lista con `list-ruled list-ruled--pending` | — | `Icons` | — |
| `app/quien-soy/page.tsx` | Q-1 (líneas 21, 24, 34) | Texto `d-7 t-4`; datos con `className="facts mt-8"`; foto `d-from-9 t-2` y `sizes="(max-width: 639px) 100vw, (max-width: 1023px) 221px, 384px"` | — | — | Corrige P-14 |
| `app/quien-soy/page.tsx` | Q-2 (línea 41) y Q-3 (línea 55) | Quitar `rule`; quitar el `div` envolvente de Q-3; `split__aside` en el H2 de Q-2 | — | — | — |
| `app/quien-soy/page.tsx` | Q-4 (líneas 88, 100) | Texto TEDx `d-5 peer` → `d-6 t-4 peer`; foto `d-from-9 t-4` → `d-from-9 t-2` con `sizes="(max-width: 639px) 100vw, (max-width: 1023px) 221px, 384px"` | — | — | Corrige P-14 y P-33 |
| `app/not-found.tsx` | N-1 | `Section` con `className="section--404"` (alto mínimo) | `--header-height` | — | — |
| `app/icon.svg` | Favicon | `fill="#171717"` → `fill="#1d4a39"` en el `rect`; el `path` sigue en `#fff` | — | — | Cambia el ícono de pestaña |
| `public/logo.png` | Logo para datos estructurados | Regenerar a 512 × 512 px con los colores de `app/icon.svg` nuevo (ver F-7) | — | Chromium (preinstalado en el entorno) | `lib/structured-data.ts` lo referencia con la misma ruta y tamaño; no requiere cambio |
| `lib/og.tsx` | `renderOgImage` | Colores: fondo `#faf8f4`, texto `#16211c`, cuadrado de marca `#1d4a39`, kicker y pie `#47534d`, filete `#d8d2c6`. Tipografía: sigue en Geist (ver nota) | — | — | Las imágenes para compartir cambian al próximo build |
| `content/site.ts` | Cadenas de interfaz | Agregar `MENU_LABEL` y `NEW_TAB_LABEL` (7.3) | — | — | `lib/llms.ts` no las usa |
| `README.md` | "Dónde cambiar cada cosa" | Reemplazar la descripción del sistema monocromático por la de esta dirección (familias, color de marca, tokens) y enlazar este documento | — | — | — |

**Nota sobre las imágenes Open Graph.** `ImageResponse` no lee variables CSS ni soporta bien fuentes variables. Para no sumar binarios nuevos, las imágenes siguen en Geist (ya en `assets/fonts/`) y solo cambian los colores. Es la única excepción aceptada a la tipografía display.

### 7.2 Archivos nuevos

| Archivo | Contenido |
|---|---|
| `components/Wordmark.tsx` | C-02 |
| `components/Icons.tsx` | C-25 |

No se crean rutas, páginas ni archivos de contenido nuevos.

### 7.3 Cadenas de interfaz nuevas (`content/site.ts`)

| Constante | Texto | Uso |
|---|---|---|
| `MENU_LABEL` | `Menú` | Botón del menú en pantallas de menos de 1024 px |
| `NEW_TAB_LABEL` | `(se abre en una pestaña nueva)` | Texto oculto en enlaces y botones externos |
| `FOOTER_NAV_LABEL` | `Secundaria` | Nombre accesible de la navegación del footer (E-5), para distinguirla de la principal |

No son contenido editorial: son rótulos de interfaz necesarios para el menú y la accesibilidad.

### 7.4 Riesgos y cómo controlarlos

| Riesgo | Control |
|---|---|
| Algún componente asumía que `--surface-primary` era blanco | Lista de remapeos de 7.1, fila de estilos de componentes; revisar capturas de I-1 y T-5 |
| El H2 fijo (`split__aside`) queda debajo del header | `top: calc(var(--header-height) + var(--space-8))` |
| El menú sin JavaScript queda inaccesible | `data-menu="ready"` solo se agrega al hidratar (C-03) |
| Contraste de tokens en modo oscuro | Tabla de 4.1.1 y verificación de 10.5 |
| Conflictos con los PR #4 y #5 | Se resuelve con `E-0` antes de empezar |

---

## SECCIÓN 8. Plan de implementación

Cada fase termina con `npm run typecheck` y `npm run build` sin errores y un commit. Todo el trabajo va en una rama nueva creada desde `main` (por ejemplo `rediseno-pizarron`) y se entrega en un solo PR a `main`, según `CLAUDE.md`.

### F-0 Preparación

1. Confirmar con el usuario la decisión `E-0` sobre los PR #4 y #5.
2. Crear la rama desde `main` actualizado.
3. Verificar que `docs/auditoria-ui/capturas/` existe (son las capturas "antes").
4. Correr `npm ci`, `npm run typecheck` y `npm run build` para confirmar la línea base.

### F-1 Tokens, fuentes y base

1. `app/layout.tsx`: cargar Newsreader y actualizar `themeColor`.
2. `app/globals.css`: reemplazar el bloque de tokens por 4.12; actualizar `body`, encabezados y reglas tipográficas (4.2.3); unificar breakpoints y agregar `.t-1` a `.t-6` (4.9); `scroll-padding-top` (5.0.5).
3. Commit: `Aplicar los tokens y las fuentes de la dirección Pizarrón y evidencia`.

Verificación: la familia computada de `h1.display` incluye Newsreader; el fondo de `body` es `rgb(250, 248, 244)`.

### F-2 Primitivas

1. Crear `components/Icons.tsx` y `components/Wordmark.tsx`.
2. `components/Button.tsx`: C-04 y C-05; agregar `MENU_LABEL` y `NEW_TAB_LABEL` a `content/site.ts`.
3. CSS de C-06 a C-10, C-26 y C-27.
4. `components/Codes.tsx`: clase `code`.
5. Commit: `Rediseñar botones, enlaces, etiquetas y chips`.

### F-3 Estructura de página

1. `components/Section.tsx`: props `closing` y `rule` (C-11).
2. CSS de 5.0.1 a 5.0.4 y de franjas.
3. Quitar las clases `rule` de página listadas en 5.0.1.
4. Commit: `Unificar el ritmo entre secciones y las franjas`.

### F-4 Componentes compartidos

1. `Header` con menú (C-01, C-03).
2. `Footer` (C-24).
3. `Closing` (C-13).
4. CSS de `ProductView`, `Sequence`, barras, rango, cifras, umbral, flujo, listas, FAQ y fotos (C-14 a C-23).
5. Commit por componente o agrupado: `Rediseñar header, menú y footer`; `Rediseñar el cierre como panel de contraste`; `Rediseñar los componentes de datos y de proceso`.

### F-5 Páginas

1. Inicio (I-1 a I-10), incluido el acordeón.
2. Resultados (R-1 a R-5), incluida la corrección de `t-4`.
3. Funcionamiento técnico (T-1 a T-8).
4. Quién soy (Q-1 a Q-5), incluida la corrección de `t-4`.
5. 404 (N-1).
6. Un commit por página: `Aplicar el rediseño a Inicio`, etc.

### F-6 Responsive, movimiento y modo oscuro

1. Revisar cada página a 320, 390, 640, 768, 1024, 1280 y 1440 px contra la Sección 5.
2. Agregar la entrada del menú (C-03).
3. Revisar las cuatro páginas con `prefers-color-scheme: dark`.
4. Commit: `Ajustar responsive, movimiento y modo oscuro`.

### F-7 Marca y documentación

1. `app/icon.svg`: color nuevo.
2. `public/logo.png`: regenerar con Chromium. Ejemplo con el Playwright preinstalado del entorno:

```js
// node -e "..." o un archivo temporal fuera del repo
const { chromium } = require("playwright");
const fs = require("fs");
(async () => {
  const svg = fs.readFileSync("app/icon.svg", "utf8");
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 512, height: 512 } });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace("<svg ", '<svg width="512" height="512" ')}</body></html>`);
  await page.screenshot({ path: "public/logo.png", omitBackground: true });
  await browser.close();
})();
```

3. `lib/og.tsx`: colores nuevos.
4. `README.md`: actualizar.
5. Commit: `Actualizar ícono, logo, imágenes para compartir y README`.

### F-8 QA y PR

1. Ejecutar el plan de la Sección 10 completo.
2. Guardar las capturas "después" en `docs/auditoria-ui/capturas/` con el prefijo `despues-`.
3. Abrir el PR a `main` con: resumen, lista de criterios de la Sección 9 marcados, tabla antes/después (Inicio a 390 y 1440 como mínimo) y la nota de excepciones de texto (9.6).

### F-9 Opcional: recomendaciones aprobadas

Solo las `E-n` que el usuario apruebe, en commits separados y después de F-8 o en un PR aparte.

---

## SECCIÓN 9. Criterios de aceptación

El rediseño está terminado cuando se cumplen todos los criterios. Cada uno indica cómo verificarlo.

### 9.1 Técnicos

| # | Criterio | Verificación |
|---|---|---|
| A-01 | `npm run typecheck` y `npm run build` terminan sin errores | Salida de los comandos |
| A-02 | `package.json` y `package-lock.json` sin cambios | `git diff main -- package.json package-lock.json` vacío |
| A-03 | Ningún hexadecimal en `app/globals.css` fuera de `:root` y del bloque oscuro de tokens | Script de 10.2 |
| A-04 | Ninguno de los valores retirados (`#0a0a0a`, `#171717`, `#ededed`, `#a1a1a1`, `#5c5c5c`, `#0068d6`, `#52a8ff`, `#8f8f8f`, `#f0f0f0`) en `app/`, `components/` ni `lib/` | `grep -rniE "#(0a0a0a\|171717\|ededed\|a1a1a1\|5c5c5c\|0068d6\|52a8ff\|8f8f8f\|f0f0f0)\b" app components lib` sin resultados |
| A-05 | Las clases `t-1` a `t-6` existen y no queda ninguna clase usada sin definir | Script de clases de 10.2 |
| A-06 | `lib/structured-data.ts`, `lib/llms.ts` y `lib/seo.ts` sin cambios | `git diff main -- lib/structured-data.ts lib/llms.ts lib/seo.ts` vacío |
| A-07 | Solo hay dos archivos nuevos en `components/` (`Wordmark.tsx`, `Icons.tsx`) | `git diff --name-status main -- components` |

### 9.2 Visuales

| # | Criterio | Verificación |
|---|---|---|
| V-01 | `h1.display`, `h1.title`, `.h2`, `.quote` y `.closing__title` se renderizan con Newsreader; `.h3`, `.h4`, cuerpo y botones con Geist; `.label` con Geist Mono | `getComputedStyle(el).fontFamily` y `document.fonts.check` |
| V-02 | Tamaños computados a 1440 px: `h1.display` 72 px; `h1.title` 56 px; `.h2` 44 px; `.delta__value` 96 px; `.stat__value` 64 px; cuerpo 17 px; `.label` 13 px. A 390 px: 44, 36, 30, 56, 40, 17 y 13 px | Script de 10.3 |
| V-03 | En cada página, `.delta__value` (si existe) es el texto de mayor tamaño después del H1 | Script de 10.3 |
| V-04 | Fondo de `.button` principal `rgb(29, 74, 57)` en modo claro; hover `rgb(22, 58, 45)` | Inspección y captura de hover |
| V-05 | La franja de contraste existe solo en Inicio y el panel de cierre en las cuatro páginas, con fondo `rgb(29, 74, 57)` en ambos modos | Capturas |
| V-06 | Entre dos secciones lisas consecutivas hay un único filete y 160 px (escritorio), 128 px (tablet) o 96 px (celular) de separación total | Medición en 10.3 |
| V-07 | El H1 de Inicio se ve en 3 renglones a 1280 y 1440 px, y el tercer renglón es "¿para qué ir a clase?" completo | Captura |
| V-08 | Ningún uso de `--highlight` como color de texto sobre papel | Revisión de `globals.css` |

### 9.3 Responsive

| # | Criterio | Verificación |
|---|---|---|
| RS-01 | Sin desborde horizontal a 320, 390, 640, 768, 1024, 1280 y 1440 px en las cuatro páginas y la 404 | `document.documentElement.scrollWidth <= innerWidth` |
| RS-02 | Alto del header: 64 px a ≥1024 y 56 px a <1024, en una sola fila | `getBoundingClientRect().height` |
| RS-03 | Header fijo: al desplazarse 2.000 px, `.site-header` sigue con `top` 0 | Script |
| RS-04 | A 768 px, la foto de apertura de Quién soy mide 221 px de ancho y el bloque "+11" de Resultados ocupa todo el ancho | Medición |
| RS-05 | A 390 px, el ciclo de 9 pasos de Funcionamiento técnico mide ≤1.050 px y el contexto de Resultados ≤240 px | Medición |
| RS-06 | A 390 px, el flujo de datos de T-5 es vertical (cada nodo en su renglón) | Captura |
| RS-07 | Alto total a 390 px, como tope para que el cuerpo de 17 px no alargue las páginas: Inicio ≤10.300 px (antes 10.523; el acordeón lo reduce y la línea de E-2 lo alarga); Resultados ≤5.300 px (antes 4.632; la foto del póster de E-4 suma unos 400 px); Funcionamiento técnico ≤11.900 px (antes 11.352); Quién soy ≤7.900 px (antes 7.526) | `scrollHeight` |
| RS-08 | A <640 px, los botones de I-1 y del cierre ocupan todo el ancho | Medición |

### 9.4 Funcionales

| # | Criterio | Verificación |
|---|---|---|
| FN-01 | Los 4 enlaces de navegación llevan a su ruta y marcan `aria-current="page"` | Recorrido |
| FN-02 | Menú (<1024 px): abre y cierra con clic; Escape lo cierra y devuelve el foco al botón; se cierra al navegar y al hacer clic afuera; `aria-expanded` refleja el estado | Recorrido con teclado y mouse |
| FN-03 | Sin JavaScript, los enlaces de navegación siguen visibles | Chromium con JavaScript deshabilitado |
| FN-04 | Acordeón: las 7 preguntas abren y cierran con mouse, Enter y Espacio | Recorrido |
| FN-05 | Todos los enlaces internos devuelven 200 y los externos conservan su URL de `main` (`FORM_URL`, `YOUTUBE_TEDX_URL`, `PERSONAL_SITE_URL`, `INSTAGRAM_URL`, `mailto:`) | Script de 10.4 |
| FN-06 | `/llms.txt`, `/llms-full.txt`, `/sitemap.xml`, `/robots.txt` y las imágenes Open Graph responden 200 | `curl` |

### 9.5 Accesibilidad

| # | Criterio | Verificación |
|---|---|---|
| AC-01 | Contraste de texto ≥4,5:1 (≥3:1 en texto de 24 px o más) en ambos modos | Tabla de 4.1.1 y script de 10.5 |
| AC-02 | Contraste de objetos gráficos significativos ≥3:1: series de barras contra la pista, borde del botón secundario, anillo de foco | Script de 10.5 |
| AC-03 | Enlaces de navegación, botón de menú, enlaces del footer y enlaces independientes (`TextLink`) con área de al menos 44 × 44 px o 44 px de alto en texto | Script de 10.3 |
| AC-04 | Foco visible en todos los elementos interactivos, incluido `summary`, con anillo de 2 px | Recorrido con Tab |
| AC-05 | Todos los enlaces y botones externos incluyen "(se abre en una pestaña nueva)" en su nombre accesible | `innerText` de `.visually-hidden` |
| AC-06 | Con `prefers-reduced-motion: reduce` no hay animaciones ni transiciones | Emulación en Playwright |
| AC-07 | Jerarquía de encabezados sin saltos hacia abajo dentro de cada página (H1 único) | Script que lista `h1`–`h4` |
| AC-08 | Los íconos SVG tienen `aria-hidden="true"` | Inspección |

### 9.6 Contenido

| # | Criterio | Verificación |
|---|---|---|
| CT-01 | `content/` sin cambios salvo las dos constantes de 7.3 | `git diff main -- content` |
| CT-02 | El `textContent` normalizado de `main` en cada página es idéntico al de `b00a979`, con estas únicas diferencias aceptadas: (a) la lista de tecnologías de T-1 sin comas ni punto final; (b) el texto oculto `(se abre en una pestaña nueva)`; (c) "→" del eje del umbral y del flujo de datos reemplazados por íconos | Script de 10.6 |
| CT-03 | Ninguna cifra cambia: 33, 44, 47, +11, 70 %, 94 %, 29, 25, 20, 62 %, 53 %, 100 %, 3–4, 2 meses, 12 a 18 años, umbral de 3 | Incluido en CT-02 |

---

## SECCIÓN 10. Plan de QA

### 10.1 Comparación visual antes y después

1. Levantar el build de producción local: `npm run build && npm run start` (puerto 3000).
2. Capturar con el script de 10.7 las mismas vistas que hay en `docs/auditoria-ui/capturas/` (4 páginas × 4 anchos en claro, primera pantalla en oscuro a 1440 y 390), con prefijo `despues-`.
3. Comparar de a pares `antes-*` y `despues-*` y registrar en el PR, para cada página, qué problemas `P-nn` se resolvieron.
4. Revisar además 320, 640 y 1024 px (bordes de breakpoint) solo en pantalla.

### 10.2 Chequeos estáticos

```bash
npm run typecheck && npm run build
```

```bash
grep -rniE "#(0a0a0a|171717|ededed|a1a1a1|5c5c5c|0068d6|52a8ff|8f8f8f|f0f0f0)\b" app components lib
```

Hexadecimales fuera de los bloques de tokens (debe imprimir 0):

```bash
python3 -c "
import re;s=open('app/globals.css').read()
s=re.sub(r'/\*.*?\*/','',s,flags=re.S)
blocks=re.findall(r':root\s*\{.*?\}',s,flags=re.S)
for b in blocks: s=s.replace(b,'')
print(len(re.findall(r'#[0-9a-fA-F]{3,8}\b',s)))"
```

Clases usadas en TSX y no definidas en CSS (debe imprimir una lista vacía, salvo `faq` si no se le da estilo propio):

```bash
python3 - <<'PY'
import re,glob
css=re.sub(r'/\*.*?\*/','',open('app/globals.css').read(),flags=re.S)
defined=set(re.findall(r'\.([a-zA-Z][\w-]*)',css))
used=set()
for f in glob.glob('app/**/*.tsx',recursive=True)+glob.glob('components/*.tsx'):
    for a,b in re.findall(r'className=(?:"([^"]*)"|\{`([^`]*)`\})',open(f).read()):
        used.update(t for t in re.sub(r'\$\{[^}]*\}',' ',a or b).split() if re.match(r'^[a-z][\w-]*$',t))
print(sorted(c for c in used-defined if not c.endswith('--')))
PY
```

### 10.3 Medidas en el navegador

Con Playwright, en cada página y en 390, 768 y 1440 px, registrar:

- Alto del header, posición `top` de `.site-header` después de `scrollTo(0, 2000)`.
- `fontSize` y `fontFamily` computados de `h1`, `.h2`, `.delta__value`, `.stat__value`, `body`, `.label`.
- `scrollHeight` total y `scrollWidth` contra `innerWidth`.
- Rectángulos de `.nav-link`, `.menu-toggle`, `.site-footer a`, `.text-link`: alto ≥44 px.
- Separación entre secciones lisas: distancia entre el borde inferior del contenido de una y el superior de la siguiente.

### 10.4 Navegación y enlaces

1. Recorrer las 4 páginas desde el header y desde el menú (a 390 px).
2. Verificar los enlaces internos con `curl -s -o /dev/null -w "%{http_code}"` contra `/`, `/resultados`, `/funcionamiento-tecnico`, `/quien-soy`, `/llms.txt`, `/llms-full.txt`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/resultados/opengraph-image`, `/funcionamiento-tecnico/opengraph-image`, `/quien-soy/opengraph-image` y una ruta inexistente (debe dar 404 con la página N-1).
3. Comparar los `href` externos del build con los de `main` (mismo conjunto).

### 10.5 Estados y accesibilidad

| Elemento | Estados a verificar |
|---|---|
| Botón principal | Reposo, hover, active, foco por teclado; sobre papel y sobre verde |
| Botón secundario | Reposo, hover, active, foco |
| Enlace de texto | Reposo, hover (flecha desplazada), foco |
| Enlace de navegación | Reposo, hover, actual, foco |
| Botón de menú | Cerrado, abierto, foco; Escape |
| Pregunta frecuente | Cerrada, abierta, hover, foco |
| Barras | Completas en capturas de página completa (no hay animación) |

Contraste: calcular con la fórmula WCAG los pares de 4.1.1 sobre los colores computados reales (no sobre los tokens) en ambos modos. Opcional: correr `npx @axe-core/cli` contra `http://localhost:3000` y sus tres rutas, sin agregarlo a `package.json`.

Teclado: desde la carga, Tab debe recorrer "Saltar al contenido", marca, enlaces de navegación (o botón de menú), CTA del header y luego el contenido en orden visual.

### 10.6 Invariancia de contenido

Script que compara el texto de `main` entre `b00a979` y la rama nueva:

```js
// Requiere los dos builds sirviendo en :3000 (rama nueva) y :3001 (main)
const { chromium } = require("playwright");
const routes = ["/", "/resultados", "/funcionamiento-tecnico", "/quien-soy"];
const norm = (s) => s.replace(/\(se abre en una pestaña nueva\)/g, "").replace(/[→,.]/g, "").replace(/\s+/g, " ").trim();
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const r of routes) {
    const texts = [];
    for (const port of [3000, 3001]) {
      await page.goto(`http://localhost:${port}${r}`);
      texts.push(norm(await page.locator("main").evaluate((m) => m.textContent)));
    }
    console.log(r, texts[0] === texts[1] ? "IGUAL" : "DISTINTO");
  }
  await browser.close();
})();
```

Si da "DISTINTO", mostrar la primera diferencia y justificarla contra las excepciones de CT-02.

### 10.7 Script de capturas

Es el mismo procedimiento que generó las capturas "antes" (Chromium, viewport de ancho variable y 900 px de alto, densidad 1, página completa):

```js
const { chromium } = require("playwright");
const base = process.env.BASE ?? "http://localhost:3000";
const out = process.env.OUT ?? "docs/auditoria-ui/capturas";
const pages = { inicio: "/", resultados: "/resultados", "funcionamiento-tecnico": "/funcionamiento-tecnico", "quien-soy": "/quien-soy" };
(async () => {
  const browser = await chromium.launch();
  for (const scheme of ["light", "dark"]) {
    for (const width of [1440, 1280, 768, 390]) {
      if (scheme === "dark" && width !== 1440 && width !== 390) continue;
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, colorScheme: scheme });
      const page = await ctx.newPage();
      for (const [name, path] of Object.entries(pages)) {
        await page.goto(base + path, { waitUntil: "networkidle" });
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
          window.scrollTo(0, 0);
        });
        const prefix = scheme === "dark" ? "despues-oscuro" : "despues";
        const suffix = scheme === "dark" ? "-pantalla1" : "";
        await page.screenshot({ path: `${out}/${prefix}-${name}-${width}${suffix}.png`, fullPage: scheme === "light" });
      }
      await ctx.close();
    }
  }
  await browser.close();
})();
```

Con el header fijo, las capturas de página completa muestran el header solo arriba (Playwright captura con el desplazamiento en 0).

### 10.8 Build y tipos

Antes de abrir el PR: `npm run typecheck` y `npm run build` en limpio (`rm -rf .next` antes). Adjuntar la salida en el PR.

---

## ANEXO A. Recomendaciones de estructura y contenido (requieren aprobación)

Estas recomendaciones no forman parte del rediseño visual. Cada una resuelve un problema de UX detectado, pero cambia estructura, contenido o gestión del repositorio, así que **solo se implementan si el usuario las aprueba una por una**.

Estado al 30/11/2026: el usuario aprobó todas ("hacé todo vos, te doy el ok"). E-0 se ejecutó cerrando los PR #4 y #5 con un comentario; E-1 a E-7 están implementadas junto con el rediseño.

| ID | Recomendación | Problema que resuelve | Especificación si se aprueba | Archivos |
|---|---|---|---|---|
| E-0 | Cerrar los PR #4 y #5 como reemplazados por esta especificación | Ambos parten de `4cc0642`; fusionarlos revertiría el trabajo de `main` (SEO, GEO, fotos, `llms.txt`) | Cerrar con un comentario que enlace este documento. La alternativa es conservar alguna idea puntual de "el cuaderno del docente" y trasladarla a este sistema | GitHub |
| E-1 | Unificar el texto del CTA del piloto | P-41: "Sumarme al piloto 2027" (header) y "Sumate al piloto 2027" (cuerpo) | Usar un solo texto en las dos constantes. Opción sugerida: "Sumate al piloto 2027" en ambas, porque es el que más se repite | `content/site.ts` (`NAV_CTA`) |
| E-2 | Señales de respaldo en la apertura de Inicio | P-42: el docente no ve TEDx, Innova Educa 21, Feria21 Tech ni Endeavor hasta Quién soy o la FAQ | Una línea debajo de las acciones de I-1, 32 px arriba, en `.label` color `--text-secondary`: "Presentado en TEDxUniversidad Siglo 21 · Innova Educa 21 · Feria21 Tech · Meet the mentors de Endeavor". Los nombres ya están en `content/quien-soy.ts`; la frase es nueva | `content/inicio.ts`, `app/page.tsx` |
| E-3 | Foto en "Por qué me importa" (I-8) | P-24: la columna izquierda queda vacía; la historia personal no tiene rostro en Inicio | Debajo del H2, dentro de `split__aside`, `PhotoFrame` con `PHOTOS.feria21Presentacion` en proporción `square`, 320 px de ancho máximo, 24 px arriba, sin leyenda. Solo en ≥1024 px | `app/page.tsx` |
| E-4 | Foto del póster en Resultados (R-1) | La apertura menciona Innova Educa 21 sin mostrar evidencia del congreso | `PhotoFrame` con `PHOTOS.innovaEducaPoster` (`tall`) en `d-from-10` junto al H1, con la leyenda existente `talks.congress.captions.poster` | `app/resultados/page.tsx` |
| E-5 | Navegación en el footer | El footer no ofrece un camino a las otras páginas | Fila con `NAV_LINKS` entre la marca y el crédito, enlaces de 44 px de alto, `--type-small` | `components/Footer.tsx` |
| E-6 | Renombrar "Funcionamiento técnico" en la navegación a "Cómo funciona" | La etiqueta es la más larga (153 px) y suena técnica para un docente | Cambiar solo `NAV_LINKS[2].label`; la ruta, el H1 y los metadatos no cambian | `content/site.ts` |
| E-7 | Mostrar "Cuatro reglas del producto" como etiqueta | En I-4 las cuatro reglas aparecen sin introducción visible (el rótulo existe pero está oculto) | Cambiar `h3.visually-hidden` por `h3.label` con 64 px arriba y 24 px abajo | `app/page.tsx` |

---

## ANEXO B. Índice de capturas ("antes")

Todas en `docs/auditoria-ui/capturas/`, tomadas el 30/11/2026 sobre `https://educaiapp.vercel.app` (deployment de `b00a979`).

| Archivo | Contenido |
|---|---|
| `antes-inicio-{1440,1280,768,390}.jpg` | Inicio, página completa, modo claro |
| `antes-resultados-{1440,1280,768,390}.jpg` | Resultados, página completa |
| `antes-funcionamiento-tecnico-{1440,1280,768,390}.jpg` | Funcionamiento técnico, página completa |
| `antes-quien-soy-{1440,1280,768,390}.jpg` | Quién soy, página completa |
| `antes-oscuro-{página}-{1440,390}-pantalla1.jpg` | Primera pantalla en modo oscuro (8 archivos) |
| `antes-inicio-1440-pantalla1.jpg`, `antes-inicio-390-pantalla1.jpg` | Primera pantalla de Inicio (referencia de P-01, P-09, P-17) |
| `antes-hover-cta-1440.jpg` | Hover del CTA principal (P-12) |
| `antes-foco-teclado-1440.jpg` | Foco por teclado en la navegación |
| `antes-oscuro-inicio-1440-cita.jpg` | Franja de la cita en modo oscuro (P-20) |

Referencias de la dirección propuesta (maqueta parcial, ver 3.9): `docs/auditoria-ui/referencia/maqueta-inicio-{claro-1440,claro-768,claro-390,oscuro-1440}.jpg`.

Problemas con referencia directa a captura: P-01 y P-17 (`antes-inicio-1440-pantalla1.jpg`), P-03 (`antes-resultados-1440.jpg`), P-09 (`antes-inicio-390-pantalla1.jpg`), P-12 (`antes-hover-cta-1440.jpg`), P-14 (`antes-quien-soy-768.jpg`, `antes-resultados-768.jpg`), P-20 (`antes-oscuro-inicio-1440-cita.jpg`), P-25 (`antes-inicio-390.jpg`), P-30 (`antes-funcionamiento-tecnico-390.jpg`).

---

## ANEXO C. Registro de implementación (30/11/2026)

El rediseño se implementó sobre `main` siguiendo este documento. Estas son las diferencias respecto de lo especificado y su motivo:

| Punto | Especificado | Implementado | Motivo |
|---|---|---|---|
| 4.10, C-16 | Barras que crecen con `animation-timeline: view()` | Sin animación | Las capturas de página completa mostraban las barras vacías (ver 4.10) |
| C-19, T-3 | Marcador del umbral estático solo por debajo de 640 px | Estático por debajo de 1024 px | A 768 px el marcador, en una sola línea sobre la tercera columna, desbordaba 67 px |
| C-01 | Barra del header con `height: var(--header-height)` | `min-height: calc(var(--header-height) - var(--border-width))` | El borde inferior sumaba 1 px y el header medía 65 y 57 px |
| Base | Anillo de foco con `border-radius` | Sin `border-radius` en `:focus-visible` | Redondear en el foco cambiaba la forma del elemento enfocado; el contorno ya sigue el radio propio de cada elemento |
| R-2 | — | Los nombres de grupo de `AdoptionBars` pasan de `h4` a `h3` | Corrige un salto de encabezados (H2 → H4) que ya existía en producción; no cambia nada visual |
| E-4 | Foto del póster de hasta 280 px | 200 px por debajo de 640 px | En celular empujaba la cifra "+11" fuera de la primera pantalla |

Verificación al cierre: `npm run typecheck` y `npm run build` sin errores; axe (WCAG 2.2 AA) sin fallas en las cuatro páginas y la 404, en claro y oscuro, a 1440 y 390 px; sin desborde horizontal a 1440, 1280, 768 y 390 px; header de 64 y 56 px; menú, acordeón y teclado probados; texto visible idéntico al de producción salvo las excepciones de CT-02 y los agregados aprobados en E-2 y E-4. Capturas "después" en `docs/auditoria-ui/capturas/` con el prefijo `despues-`.

