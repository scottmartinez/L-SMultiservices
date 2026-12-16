# L&S Multiservices — Sitio Web Oficial

Sitio web estático de **L&S Multiservices** ("Soluciones que generan confianza"), desarrollado con [Astro](https://astro.build/), optimizado para SEO técnico, lectura por asistentes de inteligencia artificial (`llms.txt`, `llms-full.txt`, datos estructurados JSON-LD, feed RSS y sitemap) y desplegado en **AWS Amplify**.

## Stack técnico

- **Framework:** Astro 7 (sitio 100 % estático, salida en `dist/`)
- **Estilos:** CSS moderno minimalista sin frameworks externos (`src/styles/global.css`) + fuente variable `@fontsource-variable/inter`
- **Contenido:** Astro Content Collections en Markdown (`src/content/noticias/`)
- **SEO e IA:** `@astrojs/sitemap`, `@astrojs/rss`, `public/robots.txt`, `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts` y esquemas JSON-LD (`Organization`/`LocalBusiness`, `WebSite`, `Service`, `BlogPosting`, `FAQPage`, `BreadcrumbList`)

## Comandos locales

Requiere **Node.js >= 22.23.4**.

```bash
npm install
npm run dev      # Servidor local en http://localhost:4321
npm run build    # Genera el sitio estático en dist/
npm run preview  # Previsualiza el build generado
```

## Cómo agregar una nueva noticia

1. Crea un archivo Markdown en `src/content/noticias/`, por ejemplo `src/content/noticias/mi-nuevo-articulo.md` (puedes copiar uno de los existentes como plantilla).
2. Completa el frontmatter al inicio del archivo:

```yaml
---
title: "Título del artículo"
description: "Meta descripción breve (máximo 165 caracteres)."
resumen: "Resumen de 2 a 3 oraciones para el cuadro 'En resumen' y lectores de IA."
pubDate: 2026-12-20
# updatedDate: 2026-12-22
author: "L&S Multiservices"
tags: ["Ciberseguridad", "Emsisoft"]
heroImage: "../../assets/emsisoft-panel.png"
heroAlt: "Texto alternativo descriptivo de la imagen"
draft: false
---
```

3. Escribe el cuerpo en Markdown usando encabezados `##` y una sección final de `## Preguntas frecuentes`.
4. Si quieres dejarlo como borrador sin publicarlo todavía, usa `draft: true`.
5. Ejecuta `npm run build` para verificar que el esquema y el sitio compilan sin errores. El artículo aparecerá automáticamente en `/noticias/`, el inicio, `/rss.xml`, `/sitemap-index.xml`, `/llms.txt` y `/llms-full.txt`.

## Despliegue en AWS Amplify

El proyecto usa AWS CLI v2 (`aws amplifygen3`) y la configuración guardada en `amplify.jsonc`:

```bash
# Desplegar a entorno de vista previa (preview)
aws amplifygen3 deploy

# Desplegar a producción
aws amplifygen3 deploy --env production
```
