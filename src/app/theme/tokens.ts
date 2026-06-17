/**
 * Flewo design tokens — single source of truth for brand-level constants.
 *
 * These mirror the CSS custom properties in `src/styles/theme.css` (which power
 * the shadcn/ui layer). The inline-styled showcase components import from here
 * so brand colours, fonts and neutrals live in exactly one place.
 *
 * The neon ("fluo") palette is the identity of the brand — keep these in sync
 * with the `--flewo-*` variables in theme.css.
 */

/** Brand palette — identical in light and dark mode. */
export const brand = {
  /** Electric violet — alternative primary, best contrast on white (~5:1, AA). */
  violet: "#7C3AED",
  /** Deepened violet for text on a light violet-tinted surface. */
  violetDeep: "#5B21B6",
  /** Original neon green — secondary accent (name origin, success, dark-mode glows). */
  green: "#39FF14",
  magenta: "#FF006E",
  /** Deepened magenta for text on a light magenta-tinted surface. */
  magentaDeep: "#B0004D",
  yellow: "#F9F002",
  cyan: "#00F5FF",
  /** Supporting accent (chart-5 / "Archivé" badge) — not a core neon. */
  purple: "#a855f7",
} as const;

/**
 * Semantic accent roles. Re-theme the whole brand from this block — every inline
 * component reads from it rather than a hardcoded neon.
 *
 * To switch primary to magenta, swap the three `primary*` lines to:
 *   primary: brand.magenta, primaryOn: "#0a0a0a", primaryDeep: brand.magentaDeep
 * (note: magenta is ~3.5:1 on white — below AA for small text — and collides
 * with the magenta `--destructive` colour in theme.css.)
 */
export const accent = {
  primary: brand.violet,
  /** Text/ink placed ON the primary colour (picked for contrast: white on violet, dark on magenta). */
  primaryOn: "#ffffff",
  /** Deepened primary for text sitting on a light primary-tinted surface. */
  primaryDeep: brand.violetDeep,
  /** Secondary accent: the neon green. Success states, highlights, dark-mode glow. */
  secondary: brand.green,
} as const;

/** Font families, ready to drop straight into a `fontFamily` style. */
export const font = {
  display: "'Righteous', sans-serif",
  sans: "'Inter', sans-serif",
  mono: "'DM Mono', monospace",
} as const;

export type ThemeMode = "light" | "dark";

/**
 * Neutral palette, keyed by theme mode. One semantic scale shared by every
 * inline-styled component so secondary text and borders stay consistent.
 *
 * Surfaces:  bg (page) → surface → surface2 → surfaceAlt (raised panels).
 * Ink:       primary text.
 * Text tints (most → least prominent): muted → subtle → faint.
 * Lines:     border (panels, inputs) → divider (section separators).
 */
export const neutral = {
  light: {
    bg: "#ffffff",
    ink: "#0a0a0a",
    surface: "#f7f7f7",
    surface2: "#efefef",
    surfaceAlt: "#fafafa",
    muted: "#777777",
    subtle: "#999999",
    faint: "#cccccc",
    border: "rgba(0,0,0,0.08)",
    divider: "rgba(0,0,0,0.06)",
  },
  dark: {
    bg: "#0a0a0a",
    ink: "#f5f5f5",
    surface: "#141414",
    surface2: "#1c1c1c",
    surfaceAlt: "#0f0f0f",
    muted: "#888888",
    subtle: "#555555",
    faint: "#333333",
    border: "rgba(255,255,255,0.08)",
    divider: "rgba(255,255,255,0.06)",
  },
} as const;

/** Resolve the neutral set for the active mode. `useTheme()` exposes `isDark`. */
export const neutrals = (isDark: boolean) => (isDark ? neutral.dark : neutral.light);

/**
 * Build an `rgba()` string from a hex colour and an alpha (0–1). Used to derive
 * brand-tinted glows/scrims from a single source, e.g. `withAlpha(accent.primary, 0.08)`.
 */
export function withAlpha(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
