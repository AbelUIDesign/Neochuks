# Design System

These are the exact tokens in production. Copy them verbatim into whatever framework you migrate to (CSS variables, Tailwind theme config, etc.) — do not eyeball or round hex values.

## Color

| Token | Hex | Usage |
|---|---|---|
| `--black` | `#0a0a0b` | Footer background, primary dark text on light sections when higher contrast is needed |
| `--charcoal` | `#161618` | Hero slider card background (photo container), footer hover states |
| `--white` | `#ffffff` | Primary page background |
| `--red` | `#f80400` | Brand accent — primary CTA buttons, icons, eyebrow labels, links on hover, the "Ready to order?" tile |
| `--red-dim` | `#c40300` | Reserved shade for red pressed/dark states |
| `--green` | `#16a34a` | WhatsApp button, success/checkmark icons, form success state |
| `--gray-bg` | `#f3f4f6` | Secondary section background (alternates with white), card backgrounds, form background |
| `--gray-line` | `#e4e3e1` | Borders, dividers |
| `--gray-mid` | `#6f6e6c` | Secondary/muted body text |
| `--gray-dark` | `#2a2a2a` | Form labels, dark UI text on light backgrounds |

**Rule:** the site is light-mode. Only the `<footer>` uses a dark (`--black`) background. No other full-section dark backgrounds. There is currently **no yellow/lime accent color** in the palette — it was tested and explicitly removed. Do not reintroduce `#f1f752` or any similar accent without being asked.

Section background pattern: alternates `--white` → `--gray-bg` → `--white` down the page for rhythm. Hero and Contact are white; Why-Buy, Steps use `--gray-bg`-adjacent treatment (see component inventory for exact per-section backgrounds).

## Typography

| Token | Font stack | Usage |
|---|---|---|
| `--display` | `'Barlow Condensed', sans-serif` (weights 500/600/700/800) | All headings (`h1`–`h4`), nav brand name, eyebrows use mono not display |
| `--body` | `'Inter', sans-serif` (weights 400–800) | Body copy, buttons, form fields, nav links |
| `--mono` | `'Roboto Mono', monospace` (weights 500/600) | Price display, eyebrow labels, step numbers — anything meant to read as "data" |

Headings are uppercase by default (`text-transform: uppercase` on `h1–h4`), condensed, tight line-height (1.05). Body copy is sentence case, relaxed line-height (1.5).

Google Fonts import:
```html
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Inter:wght@400;500;600;700;800&family=Roboto+Mono:wght@500;600&display=swap" rel="stylesheet">
```

## Spacing & layout

- Max content width: `1240px` (`--maxw`), centered, `24px` horizontal padding on mobile.
- Section vertical padding: `88px` desktop / `56px` mobile (`.section` class).
- Grid gaps typically `20–56px` depending on component density.

## Border radius — important, recently changed

- **Buttons: `0px`** (sharp corners). This includes the floating WhatsApp button, which is the one exception — see below.
- **Floating WhatsApp button: `50px`** (fully rounded pill) — this was explicitly requested as a deliberate exception to the button rule. Do not flatten it to match other buttons.
- **Cards / media containers (life-card, review-card, showcase-art, slider, form): `16px`** — rounded, friendly.
- **Small pills/chips (spec-pills, badges): `20px`** (full pill).

If you add a new button, it gets `0px` radius. If you add a new card, it gets `16px`. Don't invent a third radius value.

## Shadows

- Buttons: soft shadow `0 4px 14px -4px rgba(0,0,0,.18)`, lifts on hover (`translateY(-2px)`, deeper shadow). No hard 3D/offset shadows.
- Cards: soft ambient shadow on hover only, e.g. `0 14px 30px -14px rgba(0,0,0,.25)`.

## Buttons — tone

Buttons are **friendly, not aggressive**: sentence case (not uppercase), `Inter` body font (not the condensed display face), medium-large tap targets, gentle hover lift. This was a deliberate revision away from an earlier "shouty" all-caps industrial button style — don't revert.

Variants: `.btn-primary` (red, main CTA), `.btn-dark` (black), `.btn-outline` (black outline, transparent fill), `.btn-wa` (green, WhatsApp only).

## Iconography

Hand-coded inline SVG line icons (stroke-based, 2–2.4px stroke width, no fill except a few solid glyphs). No icon library is in use. If you introduce one (e.g. Lucide) during migration, match this stroke weight and keep icons functional/literal (checkmark, shield, clock) rather than decorative.

## Imagery

Real product/lifestyle photography lives in `assets/`. Treated with `object-fit: cover` in fixed-aspect-ratio containers (hero slider ~4:3.1, lifestyle cards ~16:11). No stock photography, no AI-generated imagery, no illustrated placeholders — those were used only as scaffolding before real photos arrived and have since been fully replaced.
