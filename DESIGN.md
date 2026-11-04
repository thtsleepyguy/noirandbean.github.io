# DESIGN.md — NOIR & BEAN

Locked visual system for the NOIR & BEAN demo. Reuse these tokens on any future page for this brand; add a `## Variants` section rather than overriding locally.

## The idea

**The name as a monument.** The brand name is treated as architecture: set near the viewport width at the bottom of the hero, repeated at full width in the footer, and surrounded by deliberately small, calm text. The page is a sequence of flat colour fields and large photographs, not a stack of cards. Scale is the event: protect the monument at one end and the 15–18px text at the other.

Mirror test: a neighbouring café would get a centred headline over a hero photo and three feature cards. This one gets a full-bleed room, a cropped monumental wordmark, a sticky three-chapter brew sequence, and poster-wide menu lines.

## Type

| Role | Face | Notes |
| --- | --- | --- |
| Display / headings | Fraunces variable | `opsz` high, tight tracking, `SOFT` 20–30. Editorial, warm, slightly wonky at display sizes. |
| Body / navigation / controls | Instrument Sans variable | 15–18px, generous leading. |
| Monument | Fraunces | 13.2vw, tracking −0.055em, leading 0.76, never wraps. |

- Display max is fluid: `clamp(2.6rem, 6.2vw, 6.25rem)` for page headlines; section headings are modest by comparison.
- Body measure 62–72ch; supporting copy 16–18px with 1.65 leading.
- No tracked all-caps eyebrows, no mono labels, no italic word inside a roman heading.

## Colour

Tokens live in `app/globals.css`; components never use literal colour.

| Token | Value | Use |
| --- | --- | --- |
| `--espresso` | `oklch(0.19 0.014 55)` ≈ `#17120F` | Ground, ink on light |
| `--roasted` | `oklch(0.31 0.03 50)` ≈ `#39271F` | Dark surfaces, footer, hover |
| `--cream` | `oklch(0.94 0.023 82)` ≈ `#F5EBDD` | Paper, ink on dark |
| `--paper` | `oklch(0.965 0.017 82)` | Lifted light surfaces |
| `--caramel` | `oklch(0.69 0.105 63)` ≈ `#C58A52` | One accent: the ampersand, active state, focus on dark |
| `--caramel-deep` | `oklch(0.48 0.09 55)` | Accent ink on cream (5.6:1) |
| `--sage` | `oklch(0.62 0.03 125)` ≈ `#89917B` | Quiet supporting surfaces only |
| `--ink-soft` | `oklch(0.42 0.03 55)` | Secondary ink on light (7.1:1) |
| `--ink-soft-dark` | `oklch(0.82 0.02 75)` | Secondary ink on dark (10.6:1) |

Two values carry each screen. Caramel appears on one thing at a time. No gradients except legibility scrims over photography; no glowing blobs.

## Layout

- Page edge: `--gutter: clamp(1.25rem, 2.2vw, 2rem)`. Monument and full-bleed media run to this tight margin.
- Content shell: max 1680px, centred, same gutter.
- Section rhythm: `clamp(5.5rem, 10vw, 9rem)` block padding.
- Sharp corners everywhere (`--radius: 0`). No cards inside cards.
- 12-column editorial grids; image tracks use `minmax(0, 1fr)`.
- Asymmetry is deliberate: copy columns start at the midpoint or 34% line; photographs hang below or past their text.
- Hero readable at 1280×800 without scrolling.

## Surfaces

- Flat colour fields, full-bleed photography, hairline rules only where they separate real content.
- A single low-opacity grain layer on dark photography for texture.
- No drop shadows on layout; forms and buttons use rules and tone shifts.

## Motion

One character: **slow, weighted, editorial**.

| Role | Duration | Easing |
| --- | --- | --- |
| fast | 160–200ms | `--ease-out` |
| base | 320–420ms | `--ease-out` |
| slow | 700–900ms | `--ease-out` |
| cinematic | 1000–1200ms | `--ease-in-out` |

Tokens: `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`; `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)`.

Ownership:

| Effect | Owner |
| --- | --- |
| Intro timeline, hero entrance, hero parallax | GSAP |
| Signature brew sticky sequence, backgrounds, cup drawing | GSAP + ScrollTrigger |
| Signature drinks horizontal scroll | GSAP + ScrollTrigger |
| Gallery parallax + entrance | GSAP |
| Scroll reveals in editorial sections | Motion for React |
| Menu tab panel transition | Motion for React |
| Mobile navigation dialog | CSS (native dialog) |
| Hover, focus, underlines, button feedback | CSS |
| Magnetic CTA on desktop | GSAP on an inner element only |
| Reduced motion | Every effect collapses to static; no content hidden |

Budget: one intro, one hero entrance, one signature scroll scene, one horizontal scene, one gallery parallax pass, and quiet reveals elsewhere. Nothing loops except the scroll cue (CSS, 2.4s) and the intro (once).

## Section order

1. Brand intro (overlay)
2. Hero — room photograph, monument wordmark, required headline
3. Statement — right-half paragraph, lone square photograph
4. The slow ritual — sticky three-chapter brew sequence
5. Story — “More Than Coffee. A Ritual.”
6. Menu — accessible category tabs
7. Signature drinks — horizontal editorial showcase
8. Gallery — small frames, wide space
9. Visit — placeholders, no live directions
10. Contact — demo form + newsletter
11. Footer — columns above, monument below

## Content conventions

- Demo labels are visible, not footnote-only: story, menu, visit, forms.
- Never claim a message was sent. The demo form says nothing left the page.
- Placeholder address, hours, phone, email are labelled “Placeholder”.
- Stock photography credit: “Photography via Unsplash — licensed stock, not the café.”
- No invented testimonials, awards, metrics, staff, or history.

## Accessibility

- WCAG 2.2 AA floor; visible `:focus-visible` on every interactive element.
- Native dialog for mobile nav; tabs implement arrow/Home/End keys.
- Skip link, landmarks, one `h1`, logical heading order.
- All motion has a reduced-motion path; content is in the DOM without JS; reveals have a `<noscript>` escape.
- Touch targets ≥44px.
