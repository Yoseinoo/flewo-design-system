import { useTheme } from "./ThemeContext";
import { Logo, LogoMark } from "./Logo";
import { accents, brand, font, neutral, neutrals } from "../theme/tokens";

const colorVariants = [
  { color: brand.violet, name: "Violet Élec." },
  { color: brand.orange, name: "Orange Fluo" },
  { color: brand.green, name: "Vert Neon" },
  { color: brand.magenta, name: "Magenta Hot" },
  { color: brand.yellow, name: "Jaune Fluo" },
  { color: brand.cyan, name: "Cyan Élec." },
];

export function LogoShowcase() {
  const { isDark } = useTheme();
  const t = neutrals(isDark);
  const fg = t.ink;
  const muted = t.subtle;
  const cardBg = t.surface;
  const cardBg2 = t.surfaceAlt;
  const border = `1px solid ${t.border}`;
  const heroBg = t.bg;

  const variants = [
    { bg: heroBg, label: isDark ? "Sur fond noir" : "Sur fond blanc", border },
    { bg: accents(isDark).primary, label: "Sur la principale", border: "none", wordmark: accents(isDark).on },
    { bg: isDark ? neutral.dark.ink : neutral.light.ink, label: isDark ? "Sur fond blanc" : "Sur fond noir", border: "none" },
    { bg: isDark ? neutral.dark.surface2 : neutral.light.surface2, label: "Sur fond surface", border },
  ];

  return (
    <section className="py-20 px-6 md:px-16" style={{ borderTop: `1px solid ${t.divider}` }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span
            className="text-xs tracking-widest uppercase mb-3 block"
            style={{ fontFamily: font.mono, color: accents(isDark).primary }}
          >
            01 — Logo
          </span>
          <h2 className="mb-4" style={{ fontFamily: font.display, color: fg }}>
            Identité visuelle
          </h2>
          <p style={{ color: muted, fontFamily: font.sans, maxWidth: 520 }}>
            Le logo Flewo combine un{" "}
            <span style={{ color: fg }}>symbole losange</span> avec un{" "}
            <span style={{ color: fg }}>F stylisé</span> évoquant mouvement et énergie,
            associé au wordmark en Righteous.
          </p>
        </div>

        {/* Hero logo */}
        <div
          className="flex items-center justify-center py-20 mb-8 rounded"
          style={{ backgroundColor: heroBg, border }}
        >
          <Logo size="xl" />
        </div>

        {/* Variantes de fond */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {variants.map((v) => (
            <div key={v.label} className="rounded overflow-hidden" style={{ border: v.border || "none" }}>
              <div
                className="flex items-center justify-center py-10"
                style={{ backgroundColor: v.bg }}
              >
                <Logo
                  size="md"
                  forceColor={
                    v.bg === accents(isDark).primary
                      ? accents(isDark).on
                      : v.bg === (isDark ? neutral.dark.ink : neutral.light.ink)
                      ? isDark ? neutral.light.ink : accents(isDark).primary
                      : undefined
                  }
                />
              </div>
              <div className="py-2 px-3" style={{ backgroundColor: cardBg }}>
                <span style={{ fontFamily: font.mono, fontSize: "0.7rem", color: muted }}>
                  {v.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Variantes couleur */}
        <div className="mb-8">
          <div
            className="mb-4"
            style={{ fontFamily: font.mono, fontSize: "0.7rem", color: muted, textTransform: "uppercase", letterSpacing: "0.1em" }}
          >
            Variantes couleur
          </div>
          <div
            className="flex flex-wrap gap-8 items-center py-8 px-8 rounded"
            style={{ backgroundColor: cardBg2, border }}
          >
            {colorVariants.map((cv) => (
              <div key={cv.color} className="flex flex-col items-center gap-3">
                <Logo size="sm" forceColor={cv.color} />
                <span style={{ fontFamily: font.mono, fontSize: "0.65rem", color: muted }}>
                  {cv.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Symbole seul */}
        <div>
          <div
            className="mb-4"
            style={{ fontFamily: font.mono, fontSize: "0.7rem", color: muted, textTransform: "uppercase", letterSpacing: "0.1em" }}
          >
            Symbole seul — favicon, avatar, icône app
          </div>
          <div
            className="flex flex-wrap gap-6 items-end py-8 px-8 rounded"
            style={{ backgroundColor: cardBg2, border }}
          >
            {[80, 56, 40, 28, 20].map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <LogoMark size={s} color={accents(isDark).primary} />
                <span style={{ fontFamily: font.mono, fontSize: "0.65rem", color: muted }}>
                  {s}px
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
