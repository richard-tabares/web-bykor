---
name: bykor-design-system
description: Design tokens, layout patterns, component conventions, and brand voice for the Bykor site (web-bykor). Use whenever building or modifying UI for this project.
---

# Bykor Design System

## Design Tokens

### Colors (dark theme, defined as CSS vars in `globals.css`)

| Token | Value | Usage |
|---|---|---|
| `--background` | `#1a222e` | Page background |
| `--foreground` | `#e8edf3` | Body text |
| `--card` | `hsl(216, 28%, 17%)` | Card/section bg |
| `--primary` | `#00ffff` | Cyan accent, buttons, links, highlights |
| `--primary-foreground` | `#0b1017` | Text on primary bg |
| `--secondary` | `#2a3646` | Subtle bg for icon containers |
| `--muted-foreground` | `#8b98ab` | Secondary text, descriptions |
| `--border` | `#2f3d4f` | Borders, dividers |
| `--section-alt` | `hsl(216, 28%, 17%)` | Alternate section bg (same as card) |
| `--ring` | `#00ffff` | Focus ring |
| `--input` | `#2f3d4f` | Input borders |

### Typography

| Role | Font | CSS Variable |
|---|---|---|
| Display / headings | Space Grotesk | `--font-space-grotesk` |
| Body / UI | Inter | `--font-inter` |

Apply via Tailwind: `font-display` (headings), `font-sans` (body — default).

### Border Radius

| Class | Value |
|---|---|
| `rounded-md` | `calc(var(--radius) * 0.8)` ≈ 0.5rem |
| `rounded-lg` | `calc(var(--radius) * 0.6)` ≈ 0.375rem |
| `rounded-xl` | `var(--radius)` ≈ 0.625rem |
| `rounded-2xl` | `calc(var(--radius) * 1.8)` ≈ 1.125rem |

## Layout System

### Page container
```
mx-auto max-w-6xl px-4 md:px-6
```
Used on every section wrapper.

### Section spacing
```
py-20 md:py-28
```
Consistent vertical padding for all sections.

### Section scroll offset
```
scroll-mt-16
```
Applied to every section with an `id` for smooth scroll offset under the fixed header.

### Grid patterns
- 3 columns: `grid gap-5 sm:grid-cols-2 lg:grid-cols-3` or `grid gap-6 md:grid-cols-3`
- 2 columns: `grid gap-10 md:grid-cols-2`

### Alternating sections
Sections that need visual separation from neighbors use:
```
border-y border-border bg-section-alt py-20 md:py-28
```
(ProductsSection, ProcessSection). Sections without alt bg have no border-y and no bg override.

## Section Anatomy

Every section follows this structure:
1. `<section id="..." className="scroll-mt-16 py-20 md:py-28">`
2. Container `mx-auto max-w-6xl px-4 md:px-6`
3. `SectionHeading` component with `eyebrow`, `title`, `description` props
4. Grid of cards/items with scroll-reveal animation

### SectionHeading component (src/components/SectionHeading.jsx)
```
<span>(eyebrow — text-primary, uppercase, tracking-widest, text-sm)</span>
<h2>(title — font-display, text-3xl/4xl, font-bold, tracking-tight)</h2>
<p>(description — text-muted-foreground, leading-relaxed)</p>
```
Centered, max-w-2xl. Eyebrow is always in Spanish (e.g. "Servicios", "Productos", "Portafolio").

## Component Patterns

### Card (most common pattern)
```
<article className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary">
```
- Cards are always `group` for child hover effects.
- `hover:border-primary` is the standard hover state.

### Icon container inside cards
```
<span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
  <Icon name={iconName} className="h-5 w-5" />
</span>
```
Standard icon container inside card bodies. Icon component from `@/components/Icon`.

### Buttons

Primary CTA:
```
<a className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto">
```

Secondary/outline:
```
<a className="inline-flex w-full items-center justify-center rounded-md border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary sm:w-auto">
```

Text link with arrow:
```
<a className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary">
  {label}
  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
</a>
```

### Badge / pill
```
<span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground">
```

### Hero grid background
```
<div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06]"
  style={{
    backgroundImage: 'linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)',
    backgroundSize: '48px 48px',
    maskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, #000 40%, transparent 100%)',
  }}
/>
```

## Animation Patterns

All animations use Framer Motion `'use client'` components with scroll-triggered reveals:

```jsx
import { motion } from 'framer-motion'

<motion.article
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.4, delay: i * 0.08 }}
>
```

- `duration: 0.4` — standard
- `delay: i * 0.08` to `i * 0.1` — staggered children
- `viewport: { once: true }` — animate once
- Hero elements use `initial`/`animate` (not `whileInView`) with slightly longer delays (0.1–0.5)
- Avoid exotic Framer Motion features. Stick to fade-up reveals.

## Header

- Fixed, `bg-background/85 backdrop-blur-xl`, `z-50`, `h-16`, `border-b border-border`
- Logo: `/logo-bykor-complete.svg` (104×32, h-8)
- Desktop nav: hidden `md:flex`, gap-8
- Mega menu for "Productos" with hover intent (300ms timeout), 2-column grid layout
- Mobile: toggle with Zustand `useNavStore`, slide-down menu
- CTA button: WhatsApp link (`https://wa.me/573013270026`) with `<FaWhatsapp />`

## Form Patterns (ContactSection)

- State machine via Zustand `useContactStore`: `idle | submitting | success`
- Form uses `onSubmit` handler calling `submit()` from store
- Inputs: `rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary`
- Success state: `border border-primary/40 bg-primary/5` with `CheckCircle2` icon
- Submit button disabled while submitting, shows `Loader2` spinner
- No external form library — plain HTML form with Zustand

## Brand Voice & Content

- **Language:** Spanish (Colombian/MX-neutral)
- **Tone:** Direct, conversational, confident. Avoid jargon, marketing fluff, or corporate speak.
- **Active voice.** "Creamos", "construimos", "eliminamos" — not "se crea" or "es hecho".
- **Personality:** Approachable expert. Uses phrases like "sin humo", "sin vueltas", "crack" (colloquial).
- **CTAs:** Action-oriented ("Empezar mi proyecto", "Enviar mensaje", "Ver demo").
- All UI text, labels, placeholders, and error messages in Spanish.
