---
name: Nocturnal Alpha Narrative
colors:
  surface: '#151312'
  surface-dim: '#151312'
  surface-bright: '#3c3837'
  surface-container-lowest: '#100e0d'
  surface-container-low: '#1e1b1a'
  surface-container: '#221f1e'
  surface-container-high: '#2d2928'
  surface-container-highest: '#383433'
  on-surface: '#e8e1df'
  on-surface-variant: '#d3c3be'
  inverse-surface: '#e8e1df'
  inverse-on-surface: '#33302e'
  outline: '#9c8e89'
  outline-variant: '#504440'
  surface-tint: '#e3bfb2'
  primary: '#e3bfb2'
  on-primary: '#422b22'
  primary-container: '#2c1810'
  on-primary-container: '#9e7e73'
  inverse-primary: '#74584e'
  secondary: '#d4c69f'
  on-secondary: '#383015'
  secondary-container: '#52482b'
  on-secondary-container: '#c5b892'
  tertiary: '#ffb95a'
  on-tertiary: '#462a00'
  tertiary-container: '#2c1900'
  on-tertiary-container: '#b87702'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbce'
  primary-fixed-dim: '#e3bfb2'
  on-primary-fixed: '#2a170f'
  on-primary-fixed-variant: '#5a4137'
  secondary-fixed: '#f0e2ba'
  secondary-fixed-dim: '#d4c69f'
  on-secondary-fixed: '#221b03'
  on-secondary-fixed-variant: '#4f4629'
  tertiary-fixed: '#ffddb6'
  tertiary-fixed-dim: '#ffb95a'
  on-tertiary-fixed: '#2a1800'
  on-tertiary-fixed-variant: '#643f00'
  background: '#151312'
  on-background: '#e8e1df'
  surface-variant: '#383433'
typography:
  display-degen:
    fontFamily: Anton
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: 0.02em
  headline-lg:
    fontFamily: Anton
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Anton
    fontSize: 28px
    fontWeight: '400'
    lineHeight: '1.2'
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  label-mono:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-caps:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.1em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 24px
  stack-gap: 16px
  section-gap: 40px
---

## Brand & Style

The design system is built for the "Degenerate Scholar"—the individual who balances high-stakes crypto speculation with the introspective ritual of late-night journaling. It captures the atmosphere of a dimly lit, espresso-scented basement office where the glow of the monitor meets the warmth of a desk lamp.

The style is **Tactile Cozy-Minimalism with a High-Contrast Crypto Edge**. It leverages the softness of rounded forms and organic textures to create a safe space for reflection, punctuated by aggressive, high-impact typography that acknowledges the chaotic energy of meme coin culture. The UI should evoke a sense of calm focus, comfort, and secret exclusivity.

## Colors

The palette is anchored in **Espresso (#2C1810)**, used for the primary background to reduce eye strain during late-night sessions. **Cream (#F5E6BE)** serves as the primary ink, providing a soft, high-legibility contrast that is gentler than pure white. 

**Soft Amber (#FFB347)** acts as the "glow" element, used for interactive states and primary call-to-actions, mimicking the light of a filament bulb. **Burnt Orange (#D35400)** provides a deeper accent for critical "degen" actions or highlights, ensuring the crypto influence remains visible but integrated into the cozy aesthetic.

## Typography

This system employs a high-contrast typographic pairing to reflect its dual nature:

1.  **The Hype (Anton):** Used for headlines and "Crypto-isms." It is loud, condensed, and unapologetic. It creates the "Meme" vibe within the calm layout.
2.  **The Journal (Be Vietnam Pro):** A friendly, contemporary sans-serif used for the actual journaling experience. It provides the warmth and approachability required for long-form writing.
3.  **The Data (Space Mono):** Used for timestamps, transaction hashes, or "portfolio" stats within the journal, maintaining a technical, "terminal-at-night" feel.

## Layout & Spacing

The layout utilizes a **fluid grid with generous inner margins** to create a sense of breathing room. Elements should never feel cramped; the design system favors white space (or "dark space") to emphasize the "quiet café" atmosphere.

- **Desktop:** 12-column grid with a maximum content width of 1024px to keep line lengths readable for journaling.
- **Mobile:** Single column with 24px side margins. 
- **Rhythm:** An 8px linear scale is used. Group related items with 16px (2x) gaps, and separate major sections with 40px (5x) gaps.

## Elevation & Depth

Depth is achieved through **Tonal Layering** and **Amber Ambient Glows**:

- **Surface Levels:** The base layer is the deepest Espresso. Elevated cards use a slightly lighter shade of brown with a subtle 1px inner border in a low-opacity Cream to define edges.
- **Shadows:** Avoid harsh black shadows. Use "Amber Glow" shadows—soft, wide-diffusion drop shadows with a tint of `#FFB347` at 10-15% opacity to make elements appear as if they are sitting near a light source.
- **Backdrop:** Use heavy background blurs (20px+) for overlays and modals to maintain the "steamy café window" aesthetic.

## Shapes

The shape language is extremely organic and soft. The design system uses **Pill-shaped (3)** rounding as the standard for buttons and small tags. Large cards and containers should utilize a minimum of `24px` (1.5rem) to `32px` (2rem) corner radii to reinforce the "squishy" and welcoming feel. Checkboxes and selection states should also be heavily rounded to avoid any "sharp" corporate edges.

## Components

### Buttons
- **Primary:** Pill-shaped, Soft Amber (#FFB347) background with Espresso text. Use Anton for the label. Add a subtle outer glow on hover.
- **Secondary:** Transparent background with a thick 2px Cream border. 

### Cards & Journal Entries
- Deep brown containers with `rounded-3xl` (24px) corners. 
- Padding should be generous (32px).
- Incorporate a "Crypto Badge" in the top right using `Space Mono` for the entry "Gas Fee" or "Sentiment Index."

### Input Fields
- Underlined or fully enclosed in a soft-cornered dark well. 
- The cursor should be a blinking Amber block to mimic a vintage terminal.
- Use `Be Vietnam Pro` for input text to keep it readable.

### Chips / Tags
- Small, fully rounded (pill) capsules. 
- Backgrounds should be low-opacity versions of the accent colors (e.g., 10% Burnt Orange).
- Use `label-caps` for the typography.

### Specialized Components
- **"The Candle" Progress Bar:** A custom progress bar for writing goals that looks like a trading candle (green/red wicks).
- **Hype-Labels:** Large, slanted Anton-font labels that overlay entry corners (e.g., "BULLISH THOUGHTS").