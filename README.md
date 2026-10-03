# Antón Doporto — Portfolio

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Motion · React Bits Circular Carousel.

## 1. Arrancar en local (Mac Apple Silicon)

Requisito: Node.js 20.9 o superior.

```bash
# Si no tienes Node:
brew install node

# Descomprime el zip y entra en la carpeta
unzip anton-doporto-portfolio.zip
cd anton-doporto-portfolio

npm install
npm run dev        # http://localhost:3000
```

Comprobar que compila igual que en Vercel:

```bash
npm run typecheck
npm run build && npm run start
```

### Circular Carousel (React Bits)

Ya está incluido en `components/CircularCarousel/CircularCarousel.tsx`, copiado sin cambios de la variante oficial **TS + Tailwind** (`CircularCarousel-TS-TW`). No tiene dependencias.

Para reinstalarlo o actualizarlo con el comando oficial de reactbits.dev:

```bash
npx jsrepo@latest add https://reactbits.dev/r/CircularCarousel-TS-TW
```

Cuando pregunte la ruta, indica `components`. Uso jsrepo y no la opción shadcn porque `shadcn init` añade dependencias y reescribe `globals.css`.

## 2. Estructura

```
app/
  layout.tsx            Fuentes, metadatos SEO/Open Graph, JSON-LD Person, providers
  page.tsx              Orden de secciones
  globals.css           Tema Tailwind v4 (colores, fuentes), foco, reduced-motion
  opengraph-image.tsx   Imagen OG 1200×630 generada con tu nombre
  icon.svg              Favicon
  robots.ts, sitemap.ts
components/
  CircularCarousel/     Componente React Bits (no editar)
  build-log/
    BuildLog.tsx        Sección 01: carrusel + pie + índice + panel
    ProjectIndex.tsx    Lista tipográfica de proyectos (alternativa vertical / teclado)
    ProjectPanel.tsx    Panel lateral (móvil: hoja inferior) con problema, solución, stack, resultado, enlaces
  Hero.tsx              Nombre con reveal por máscara letra a letra + firma
  Signature.tsx         Firma SVG placeholder (instrucciones dentro)
  StackSection.tsx      Sección 02
  Newsletter.tsx        Sección 03
  Contact.tsx           Sección 04
  Footer.tsx, Nav.tsx, Cursor.tsx, Reveal.tsx, SectionLabel.tsx, SkipLink.tsx, MotionProvider.tsx
data/
  projects.ts           TODOS los proyectos (EN/ES). Único archivo a editar para proyectos
  site.ts               Email, enlaces, stack, URL del sitio
lib/
  i18n.tsx              Textos EN/ES + toggle (se guarda en localStorage)
  useMediaQuery.ts
public/projects/        Placeholders negros 1200×900. Sustitúyelos por capturas
```

## 3. Antes de publicar

- `data/site.ts`: pon tus URLs reales de **LinkedIn** y **Substack** (están marcadas `TODO`).
- `data/projects.ts`: los proyectos con `draft: true` son **ficticios**. Bórralos o sustitúyelos.
- `data/projects.ts`: los `result` con `TODO` necesitan una métrica real (reseñas, horas ahorradas, usuarios).
- Capturas: `public/projects/<slug>.webp` (1200×900, < 200 KB) y cambia `image` en el proyecto.
- Firma: sigue las instrucciones de `components/Signature.tsx`.

## 4. Desplegar en Vercel

```bash
git init
git add .
git commit -m "Portfolio inicial"
gh repo create Artabro4/portfolio --public --source=. --push   # o crea el repo en github.com y haz git push
```

1. Entra en https://vercel.com/new e importa `Artabro4/portfolio`. Detecta Next.js solo; no cambies nada.
2. En **Settings → Environment Variables** añade `NEXT_PUBLIC_SITE_URL` = la URL final (p. ej. `https://antondoporto.vercel.app` o tu dominio). Sirve para canonical, sitemap y Open Graph.
3. **Deploy**. Cada `git push` a `main` redespliega.
4. Opcional: **Settings → Domains** para un dominio propio (`antondoporto.com`). Actualiza `NEXT_PUBLIC_SITE_URL` y redespliega.
5. Registra la web en Google Search Console y envía `/sitemap.xml` para que te encuentren por nombre.

Comprobar Lighthouse: Chrome → DevTools → Lighthouse → modo Navigation, móvil, sobre la URL de producción (no sobre `npm run dev`).
