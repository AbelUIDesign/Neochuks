# Neo Chuks Automobiles — Agent Handoff Docs

Read these files, in this order, before writing or changing any code.

1. `01-PROJECT-BRIEF.md` — what this site is for and who it's for
2. `02-DESIGN-SYSTEM.md` — colors, type, spacing, radius rules (exact values, do not approximate)
3. `03-BRAND-DNA.md` — voice, tone, imagery rules
4. `04-MOTION.md` — animation/interaction principles
5. `05-COMPONENT-INVENTORY.md` — every section, its behavior, and its current implementation
6. `06-CONTENT-COPY.md` — the actual approved copy, section by section
7. `07-FORMS-INTEGRATION.md` — how the contact form should submit (Web3Forms / Jotform)
8. `08-MIGRATION-GUIDE.md` — recommended framework + how to migrate without breaking the design

## Ground rules for the agent

- This is a **one-page marketing/lead-gen site** for a single physical product (a car battery charger) sold in Nigeria. Every change should serve conversion (Buy Now / WhatsApp / form submit), not just aesthetics.
- Treat `02-DESIGN-SYSTEM.md` as the source of truth for tokens. If a value isn't in that file, ask before inventing one.
- Do not introduce a component/UI library (shadcn, MUI, Bootstrap, etc.) that overrides these tokens with its own defaults.
- Keep sections as isolated components. Don't let a change to one section (e.g. FAQ) touch unrelated files (e.g. Hero).
- The reference implementation is `index.html` plus the `css/`, `js/`, and `src/assets/` folders. Use it as the pixel/behavior source of truth when migrating.
- Real photos are already shot and optimized in `assets/`. Do not replace them with stock photos, AI-generated imagery, or SVG placeholders.
- The brand's real logo is `assets/logo.png` (transparent background). Never regenerate or redraw the logo.
