# web-bykor

**Next.js 16** App Router SPA (server components by default, client components as needed).

## Commands

| Action | Command |
|---|---|
| Dev server (Turbopack) | `npm run dev` |
| Build → `.next/` | `npm run build` |
| Production start | `npm run start` |
| Lint | `npm run lint` (ESLint flat config, **no Prettier/TypeScript**) |

No test framework is configured.

## Stack

| Tool | Purpose |
|---|---|
| Next.js 16 | Framework (App Router) |
| Tailwind CSS 3 | Styling (semantic color tokens via CSS variables) |
| Framer Motion | Scroll reveal animations |
| Lucide React | Icons (centralized via `src/components/Icon.jsx`) |
| Zustand | State (nav mobile menu, contact form) |
| clsx + tailwind-merge | `cn()` utility in `src/lib/utils.js` |

## Architecture

- **Frontend:** Feature-based (`src/features/<name>/`)
- **Backend:** Layer-based (`src/data/` → `src/lib/data/` → future Supabase)
- **Styles:** Tailwind utility classes in JSX + `src/app/globals.css` for CSS variables + base layer
- **Data:** JSON files in `src/data/` (mock), read via `content-repository.js` → `content-service.js` layers
- **Design tokens:** Defined as CSS variables in `:root` inside `globals.css`, mapped to Tailwind in `tailwind.config.mjs`

## Pages

| Route | File | Description |
|---|---|---|
| `/` | `src/app/page.jsx` | One-page SPA: Navbar + Hero + Services + Products + Portfolio + Process + Contact + Footer |
| 404 | `src/app/not-found.jsx` | Custom 404 |

## Nav links

Inicio, Servicios, Productos, Portafolio, Contacto (defined in `src/data/navigation.js`).
Proceso es una sección visible en la página pero no aparece en el menú.

## Quirks

- **No TypeScript** — pure `.jsx`/`.js`.
- **Supabase** CLI was initialized (`supabase/` dir exists) but has no migrations or config yet.
- **Portfolio images** live in `public/portfolio/` (3 PNG screenshots).
- **Contact form** sends email via Resend (`POST /api/contact`), Zustand state machine (`idle | submitting | success | error`), email + phone fields.


### Notes

- Nunca hacer commit sin mi autorizacion explicita antes
- Los commit siempre en español
- Nunca modificar el `CONTEXT.md` y `TASKS.md` si mi autorizacion del antes, solo procedes cuando mencione /commit, editas `CONTEXT.md` agregando de forma compacta y técnica los nuevos cambios aplicados en la sesión.

### Reglas de migraciones

- **NUNCA ejecutar migraciones directamente.** Solo crear el archivo `.sql` en `supabase/migrations/` y reportarlo.
- las migraciones deben incluir en el nombre la hora, minutos y segundos del momento en que se crea, ejemplo `20260702152000_add_payment_method_and_past_due.sql`
- **El usuario ejecuta las migraciones manualmente** cuando lo decida.


## Últimos cambios

- **Netlify:** configurado despliegue con `@netlify/plugin-nextjs@5.15.12` + `netlify.toml` (build command, plugin)
- **Contacto:** formulario funcional vía Resend (`POST /api/contact`), validación de email client+server, campo de teléfono opcional, links cliqueables a WhatsApp y mailto, estado de error con fallback a WhatsApp
- **Hero:** textos actualizados (badge, título, subtítulo, CTAs) + href CTA secundario → `#productos`
- **Productos:** refactorizado a grid de cards compactas (md:grid-cols-2) con icono, features como lista bullet con check, y CTAs por producto; soporta N productos
- **Servicios:** reemplazados 6 servicios por 5 (nuevos: Venta de Hardware, Soporte Técnico; eliminados: Apps Web, Integraciones, Automatización)
- **Proceso:** textos actualizados en paso 2 y 3 de `process.json` + heading de sección
- **Portafolio:** reemplazados 3 proyectos mock por 2 reales (richardtabares.dev, e-comerxpro.com) con imágenes nuevas; enlace "Visitar sitio" abre en nueva pestaña
- **Footer:** línea de crédito "Hecho con 🤍 por Richard Tabares" comentada; bottom bar centrado (`justify-between` → `justify-center`)
- **Header:** refactorizado para soportar múltiples megamenús (`activeMegaMenu` pasa de `boolean` a `string | null`); agregado megamenu de Servicios (grid 2 columnas con lista + detalle features/CTA)
- **Servicios data:** enriquecido `services.json` con `features[]` (4 items) y `cta` por servicio; reemplazado "Venta de Hardware" por "Equipos y Periféricos POS" y "Computadores (Empresas, Hogar & Gaming)"
- **Icon:** agregados `Receipt` y `Monitor` al mapa de iconos de Lucide
- **Nav:** agregado `megaMenu` al link de Servicios en `navigation.js`
- **Header:** agregados iconos Lucide a items de listas en megamenús de productos y servicios (columna izquierda); `gap-0.5` → `gap-2`
- **POS Page:** nueva página `/productos/pos` con 8 componentes (Hero con mockup tablet, Stats bar, Comparativa Antes/DynoPOS, Features grid, Hardware banner cross-selling, Pricing con toggle mensual/anual y 3 planes, FAQ accordion, CTA banner neón con WhatsApp); 11 iconos Lucide agregados a `Icon.jsx`; hash links migrados a absolutos (`/#seccion`) para navegación multi-página; "Más información" en ProductsSection apunta a `/productos/pos`
- **Header:** reemplazado CTA único por dos botones en fila ("Más información" → `/productos/pos` + "Demo Gratis" → `/#contacto`) en megamenú de productos; agregado campo `ctaSecondary` a `products.json`
- **Header:** agregado botón "Registrarse" → `pos.bykor.co/signup` (desktop + mobile)
- **POS Hero:** CTA primario cambiado a "Crear Cuenta" → `pos.bykor.co/signup`; fondo actualizado a patrón de puntos cyan; iconos mockup a color accent
- **POS Stats:** emojis eliminados de valores; agregado Linux a multi-dispositivo
- **POS Features:** títulos y descripciones ajustados
- **POS Hardware:** grid background eliminado; emoji quitado de CTA
- **POS Pricing:** reestructurado a plan único con 3 periodicidades (Mensual $39.000, Trimestral $99.900 destacado, Anual $359.000); eliminado toggle; CTAs a `pos.bykor.co/signup`
- **POS FAQ:** ampliado de 4 a 10 preguntas; eliminada pregunta sobre internet
- **POS CTA:** sombra reemplazada por `border-accent`; botones intercambiados ("Crear Cuenta" primario, "Agendar Demo" secundario)
- **Header:** botón "Registrarse" condicional a `usePathname() === '/productos/pos'`; eliminado "Más información" de ProductsSection
- **Header mobile:** menú ocupa `min-h-[calc(100dvh-4rem)]`; Servicios y Productos con submenú expandible (`expandedMobileSection`) mostrando items con icono y CTA; botón Hablemos `w-full` con `py-3`
- **Products:** renombrado "Sistema POS" → "DynoPOS" en `products.json`; resaltado nombre de marca en mockup del hero POS (`font-bold text-accent`)
- **Header:** nav links cambian a `text-accent` según sección visible vía IntersectionObserver (`rootMargin: -80px 0px -50% 0px`); en `/productos/pos` se marca "Productos" como activo
- **Hero:** CTA secundario actualizado de "Ver nuestro POS" → "Ver nuestro Sistema POS"
- **SEO global (`layout.jsx`):** agregado `metadataBase`, Open Graph (`og:title,description,image,locale,siteName,type`), Twitter Cards (`summary_large_image`), `apple-touch-icon`, `canonical`, `robots`, y JSON-LD `Organization` con `contactPoint` y `sameAs`
- **SEO POS (`/productos/pos`):** metadata propia con title/description/OG/canonical + JSON-LD `SoftwareApplication` + `Offer` (3 planes)
- **FAQ Schema (`PosFaq.jsx`):** JSON-LD `FAQPage` con `mainEntity` para 10 preguntas
- **Sitemap (`app/sitemap.js`):** generación dinámica con rutas `/` y `/productos/pos`
- **robots.txt:** creado con `Allow: /` + `Sitemap`
- **404 (`not-found.jsx`):** metadata con `title` propio
- **Header:** CTA de megamenú servicios cambiado a "Ver más" → `/#servicios` (columna derecha); menú mobile servicios linkea a `/#servicios`
- **ServicesSection:** cada card ahora muestra su CTA específico (`service.cta.label`) → `/#contacto`