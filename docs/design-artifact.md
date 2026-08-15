# Design artifact — muntry.au

Brand and interface system for the landing page and the product. Source of truth for colour lives
in two files; this document explains the intent behind them.

| Surface | Theme | Token source |
|---|---|---|
| Landing page (`/`) | Dark plum | [src/landing.css](../artifacts/muntry-catering-inbox/src/landing.css) |
| Product app (`/app`) | Light cream | [src/index.css](../artifacts/muntry-catering-inbox/src/index.css) |

The two themes are deliberate: the marketing page is dark and atmospheric, the working tool is
light and calm. They share one plum-and-pink brand spine so they read as the same company.

---

## Brand idea

**Warm, human, unfussy.** The customer is a small food business, not an enterprise buyer. The
serif headline voice is hospitality; the mono meta-text is the software underneath. Nothing shouts.

Copy voice: plain Australian English, second person, short sentences. "Money in, chasing out" —
not "Streamline your receivables workflow".

---

## Colour

### Landing page — dark (`.landing` tokens)

| Token | Value | Role |
|---|---|---|
| `--bg` | `#180b18` | Page ground, near-black plum |
| `--card` | `#241226` | Card surface |
| `--card-2` | `#2d1730` | Nested surface (rows, chips, ghost buttons) |
| `--line` | `#3a2039` | Borders |
| `--line-soft` | `#2c162c` | Interior dividers |
| `--text` | `#fdf6ef` | Headings, cream |
| `--body` | `#c6adc0` | Paragraphs |
| `--soft` | `#a892a5` | Meta, mono labels |
| `--pink` | `#f472b6` | Primary accent + CTA fill |
| `--pink-mid` / `--pink-deep` | `#ec4899` / `#db2777` | Glows, hover states |
| `--teal` | `#6fc0a8` | Money / totals |
| `--amber` | `#e3ac68` | Quote sent / pending |
| `--green` | `#83cb9c` | Paid / confirmed |

Status colours each pair with a translucent tint of themselves (`--pink-tint` etc.) rather than a
solid fill, so badges sit on any surface without a hard edge.

### Product app — light (`:root` in index.css)

HSL triplets consumed by Tailwind v4 `@theme inline`.

| Token | Value | Role |
|---|---|---|
| `--background` | `42 33% 95%` | Cream page |
| `--foreground` | `190 23% 18%` | Deep teal-ink text |
| `--primary` | `180 31% 30%` | Teal |
| `--accent` | `13 68% 65%` | Coral |
| Sidebar | `#2a1428` | Deep plum — the bridge to the landing theme |
| Sidebar accent | `#f472b6` | Same pink as landing |

### Stage colours

Consistent across board, calendar and landing mock:

| Stage | Landing | App |
|---|---|---|
| New | `--pink` | `#ec4899` coral |
| Contacted | — | `#75a6aa` blue |
| Quote sent | `--amber` | `#d49b57` amber |
| Paid | `--green` | `#6ea482` green |
| Done | — | `#987eaa` violet |

---

## Accessibility

All landing text/background pairs were measured and clear **WCAG AA**. Lowest ratio is the small
mono meta text at **6.15:1**; body copy sits at 8.5:1, headings at 17.8:1.

One consequence worth preserving: **primary buttons are dark plum text on light pink**
(`#2a1428` on `#f472b6`, 6.45:1). The obvious alternative — white on `#db2777` — measures ~4.4:1
on a dark ground and fails. Do not flip it back.

When adding colour, check the pair before shipping. Tint backgrounds must stay translucent so
contrast is computed against the real surface beneath.

---

## Type

Three families, all loaded in [index.css](../artifacts/muntry-catering-inbox/src/index.css):

| Family | Token | Used for |
|---|---|---|
| **Playfair Display** (600/700) | `--app-font-serif` | Headlines, prices, totals |
| **DM Sans** (400–700) | `--app-font-sans` | Body, UI, buttons |
| **DM Mono** (400/500) | `--app-font-mono` | Eyebrows, labels, chips, timestamps, invoice numbers |

Rules that carry the look:

- Serif headings always take negative tracking, `-0.045em`, and tight leading, `1.06`.
- Mono is never body copy — it is metadata only, uppercase, `0.12–0.14em` letter-spacing, 9–10px.
- Headline sizes are fluid: `clamp(42px, 5.4vw, 68px)` hero, `clamp(31px, 3.6vw, 45px)` section.

---

## Layout

- Content column: `min(1160px, 100% - 40px)`, centred (`.shell`).
- Section rhythm: `84px` vertical padding, dropping to `64px` under 980px.
- Radii: `9px` buttons, `11–13px` small cards, `17–20px` panels, `24px` the closing CTA.
- Cards are surface + 1px border + soft shadow. On dark, shadows are heavy and black
  (`0 30px 70px rgba(0,0,0,.42)`); on light they are faint and plum-tinted.

### Breakpoints

| Width | Behaviour |
|---|---|
| `> 980px` | Two-column hero and feature rows, 3-up bento |
| `≤ 980px` | Single column throughout, hamburger nav, mock un-rotates |
| `≤ 560px` | Full-width buttons, floating cards hidden, tighter gutters |

---

## Components

| Class | Notes |
|---|---|
| `.cta` + `.cta-primary` / `.cta-ghost` / `.cta-onplum` | Primary = pink fill. Ghost = 1px border. All lift `-2px` on hover. |
| `.eyebrow-tag` | Mono pill above every section heading. `.teal-tone` variant alternates. |
| `.mock` | Hero browser frame, rotated `-0.6deg`, holds the three-step pipeline. |
| `.panel` | In-feature visual (inbox rows, invoice, payment receipt). |
| `.bento-card` | Feature grid; `.wide` spans two columns. |
| `.faq details` | Native `<details>` accordion — zero JavaScript. |
| `.float-card` | Absolutely positioned hero accents; hidden below 560px. |

---

## Motion

Restrained and short. `mock-rise` staggers the three pipeline steps in at 0.05/0.18/0.31s;
`float-bob` drifts the hero cards on a 5s loop; `paid-pulse` rings the payment badge.

Every animation and transition is disabled under `prefers-reduced-motion: reduce`.

---

## Rules for future work

1. **Never hardcode a hex in markup.** Four inline `style={{ color: ... }}` tints in an early draft
   silently stayed light when the page went dark. Colour belongs in tokens; use the shared
   `.tint-pink` / `.tint-amber` / `.tint-green` classes.
2. **Watch selector specificity on tinted badges.** `.float-card span` (0-1-1) will beat
   `.float-badge` (0-1-0) and flatten a grid badge to a block. Scope with an explicit class.
3. **Retheming should be a token edit**, not a hex hunt. If it isn't, the abstraction has leaked.
4. The landing page adds a `landing-dark` class to `<body>` on mount and removes it on unmount —
   the app shell paints `<body>` cream, and without it overscroll flashes cream at the page edges.
