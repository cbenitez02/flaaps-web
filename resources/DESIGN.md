---
name: Monolithic Precision
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1b1c1c'
  surface-container: '#1f2020'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c8'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#303030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c7'
  primary: '#ffffff'
  on-primary: '#2f3131'
  primary-container: '#e2e2e2'
  on-primary-container: '#636565'
  inverse-primary: '#5d5f5f'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#4a4949'
  on-secondary-container: '#bab8b7'
  tertiary: '#ffffff'
  on-tertiary: '#2f3131'
  tertiary-container: '#e2e2e2'
  on-tertiary-container: '#636565'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474646'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353535'
typography:
  display-xl:
    fontFamily: Geist
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-xl-mobile:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 0.5rem
  sm: 1rem
  md: 2rem
  lg: 4rem
  xl: 8rem
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 80px
  max-width: 1440px
---

## Brand & Style
The design system is rooted in the philosophy of "Technical Elegance." It targets a high-end demographic that values performance, precision, and architectural integrity. The visual style is **Hyper-Minimalist**, blending the structural rigor of Swiss Design with the functional clarity of modern developer-centric brands like Vercel and Linear.

The interface should feel like a high-performance tool—silent, powerful, and impeccably organized. We achieve this through:
- **Massive Whitespace:** Using negative space as a functional element to group information and reduce cognitive load.
- **Monochrome Dominance:** Eliminating color to focus purely on hierarchy, motion, and content.
- **Micro-Precision:** Using 1px borders and subtle optical alignments to convey a sense of craftsmanship and "pixel-perfect" engineering.

## Colors
This design system utilizes a strictly monochrome palette to emphasize form and typography. The default mode is **Dark**, reinforcing the studio's technical and premium positioning.

- **Deep Black (#000000):** Used for primary backgrounds to create a sense of infinite depth.
- **Rich Black (#111111):** Used for elevated surfaces, cards, and section containers.
- **Dark Gray (#222222):** The standard for structural strokes, dividers, and inactive states.
- **Soft White (#F5F5F5):** Used for secondary text and low-contrast labels to maintain high readability without the harshness of pure white.
- **Pure White (#FFFFFF):** Reserved for primary headings, call-to-action text, and critical icons.

## Typography
Typography is the primary driver of the brand's personality. We use **Geist** for headlines and labels to leverage its technical, monospaced-influenced geometry, and **Inter** for body text to ensure maximum legibility across all screen sizes.

- **Headlines:** Should always use tight letter-spacing and heavy weights to create "blocks" of text.
- **Body Text:** Use Soft White (#F5F5F5) for long-form reading to reduce eye strain against the black background.
- **Labels:** Always use the `label-sm` style for metadata, navigation items, and small captions to evoke a "technical spec" aesthetic.

## Layout & Spacing
The layout follows a **Rigid Fluid Grid**. While the grid adapts to screen size, the internal spacing rhythm remains strictly tied to a 4px baseline.

- **Desktop:** 12-column grid with 24px gutters. Outer margins are generous (80px+) to force focus toward the center.
- **Mobile:** 4-column grid with 20px margins.
- **Vertical Rhythm:** Sections should be separated by `xl` spacing (128px) to allow the design to "breathe." Content within sections should use `lg` (64px) for separation.
- **Alignment:** All elements must align to the grid edges. Avoid centered layouts for technical content; use left-aligned compositions to emphasize precision.

## Elevation & Depth
In a monochrome dark theme, depth is communicated through **Tonal Layering** rather than heavy shadows.

- **Level 0 (Base):** #000000. Used for the main canvas.
- **Level 1 (Surface):** #111111. Used for cards, navigation bars, and modals.
- **Level 2 (Interaction):** #222222. Used for hover states or active button backgrounds.
- **Shadows:** Use a single "Ambient Glow" shadow for floating elements (like modals). The shadow should be #000000 with 40% opacity, a 30px blur, and 0px offset, creating a subtle lift rather than a directional light source.
- **Borders:** All elevated surfaces must have a 1px solid border of #222222 to define their boundaries against the black background.

## Shapes
The shape language is controlled and sophisticated. We avoid organic or overly bubbly shapes in favor of "Soft-Geometric" forms.

- **Primary Radius:** 0.5rem (8px). This is used for buttons, input fields, and small cards.
- **Secondary Radius:** 1rem (16px). Reserved for large layout containers and main image wrappers.
- **Interactive Elements:** Buttons maintain a consistent height (44px or 52px) and use the 8px radius to feel balanced—neither too sharp nor too playful.

## Components

### Buttons
- **Primary:** Pure White (#FFFFFF) background with Black (#000000) bold text. No border.
- **Secondary:** Transparent background with a 1px Soft White (#F5F5F5) border.
- **Ghost:** Transparent background, no border. White text. Hover state shifts background to #111111.

### Cards
- Background: #111111.
- Border: 1px Solid #222222.
- Padding: `md` (32px) for desktop, `sm` (16px) for mobile.
- Transition: On hover, the border color should shift to #FFFFFF to indicate interactivity.

### Input Fields
- Background: #000000.
- Border: 1px Solid #222222.
- Focus State: Border color changes to #FFFFFF. Use a subtle 2px outer glow (Soft White at 10% opacity).

### Navigation
- Top-fixed, 72px height.
- Background: Semi-transparent #000000 (80%) with a `backdrop-filter: blur(12px)`.
- Bottom Border: 1px Solid #222222.

### Chips/Tags
- Small, uppercase Geist labels.
- Background: #222222.
- Text: #F5F5F5.
- Border-radius: 4px (Soft).