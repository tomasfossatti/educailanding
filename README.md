# Educai: landing

Sitio de cuatro páginas (Inicio, Resultados, Funcionamiento técnico, Quién soy) hecho con Next.js (App Router) y TypeScript. No tiene backend ni CMS: todos los textos viven en `content/`.

## Desarrollo

```bash
npm install
npm run dev
```

`npm run build` genera el sitio estático. `npm run typecheck` corre TypeScript.

## Dónde cambiar cada cosa

- Textos y datos de cada página: `content/inicio.ts`, `content/resultados.ts`, `content/tecnico.ts`, `content/quien-soy.ts`.
- Formulario, Instagram, correo, enlace de TEDx, fotos y rótulos de interfaz (menú, aviso de pestaña nueva): `content/site.ts`.
- Diseño: la dirección visual "Pizarrón y evidencia" está especificada en `docs/EDUCAI_UI_AUDIT_AND_IMPLEMENTATION_SPEC.md`, que es la fuente de verdad para cualquier cambio visual.
- Colores, tipografías, espacios, radios, sombras y duraciones: los tokens están al principio de `app/globals.css`, con su versión para modo oscuro justo debajo (se activa sola según el sistema). El color de marca es el verde pizarrón `--brand` (`#1D4A39`); el amarillo tiza `--highlight` (`#F2C94C`) es el único resaltado y nunca se usa como color de texto sobre el fondo claro. Fuera de los tokens no hay valores hexadecimales.
- Tipografía: Newsreader para títulos, citas y la marca; Geist para el cuerpo, la interfaz y las cifras; Geist Mono para etiquetas, índices e identificadores técnicos (por ejemplo `NO_DATA` o `DRAFT`).
- Grilla: 12 columnas desde 1024 px, 6 desde 640 px y 4 en celular (`.grid` con las clases `d-*` y `t-1` a `t-6`).
- Componentes compartidos: `components/` (header con menú, footer, botones y enlaces, íconos propios en `Icons.tsx`, marca en `Wordmark.tsx`, cierre de página, gráficos).
- Fotos: `public/photos/`, con su catálogo (tamaño y texto alternativo) en `PHOTOS` de `content/site.ts`. Las fotos de Tomás salen del sitio personal (repo `landing-tomas-fossatti`, carpeta `public/images/registro/`).

## SEO y GEO

- Títulos, descripciones, perfiles públicos y la fecha de actualización: `content/seo.ts`. **Cuando cambies textos o datos, actualizá `CONTENT_UPDATED`**: se usa en el sitemap, en los datos estructurados y en «Actualizado en…».
- Preguntas frecuentes del inicio: `faq` en `content/inicio.ts` (también se publican como datos estructurados `FAQPage`).
- Datos estructurados (schema.org): `lib/structured-data.ts`. Organización, sitio y fundador van en todas las páginas; cada página suma lo suyo.
- Imágenes para compartir (1200 × 630): `opengraph-image.tsx` en cada ruta, con el diseño de `lib/og.tsx` y la tipografía de `assets/fonts/` (Geist, licencia OFL).
- `/llms.txt` y `/llms-full.txt`: resumen y texto completo para modelos de lenguaje, generados desde `content/` por `lib/llms.ts`.
- `educai-sitio.vercel.app` redirige con 308 a la dirección de producción (se configura en Vercel, en Domains).

## Despliegue

Producción: https://educaiapp.vercel.app (proyecto `educai-sitio` en Vercel; la dirección anterior, https://educai-sitio.vercel.app, sigue funcionando). Cada merge a `main` se despliega solo en producción. Para desplegar a mano: `npx vercel deploy --prod`.

Pensado para Vercel. Las URL absolutas (canonical, sitemap, Open Graph) salen de `NEXT_PUBLIC_SITE_URL` si está definida, si no del dominio de producción de Vercel. En Vercel, `NEXT_PUBLIC_SITE_URL` está definida en producción como `https://educaiapp.vercel.app`; si cambia la dirección, hay que actualizarla ahí.
