import { useTheme } from "./ThemeContext";
import { accents, brand, font, neutral, neutrals } from "../theme/tokens";

const typeScale = [
  { label: "Display XL", size: "4.5rem", weight: 400, font: "Righteous", sample: "Flewo brille." },
  { label: "Display LG", size: "3rem", weight: 400, font: "Righteous", sample: "Solutions créatives." },
  { label: "Heading 1", size: "2rem", weight: 600, font: "Inter", sample: "Développement web & mobile" },
  { label: "Heading 2", size: "1.5rem", weight: 600, font: "Inter", sample: "Plugins WordPress sur mesure" },
  { label: "Heading 3", size: "1.125rem", weight: 500, font: "Inter", sample: "Auto-entrepreneur indépendant" },
  { label: "Body", size: "1rem", weight: 400, font: "Inter", sample: "Je conçois des interfaces et applications avec soin, précision et une touche de personnalité fluo." },
  { label: "Small", size: "0.875rem", weight: 400, font: "Inter", sample: "Texte secondaire, descriptions et mentions légales" },
  { label: "Label / Mono", size: "0.75rem", weight: 500, font: "DM Mono", sample: "VERSION 1.0.0 — FLEWO © 2024" },
];

export function TypographySection() {
  const { isDark } = useTheme();
  const t = neutrals(isDark);
  const fg = t.ink;
  const muted = t.subtle;
  const divider = t.divider;

  return (
    <section className="py-20 px-6 md:px-16" style={{ borderTop: `1px solid ${divider}` }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span
            className="text-xs tracking-widest uppercase mb-3 block"
            style={{ fontFamily: font.mono, color: accents(isDark).primary }}
          >
            03 — Typographie
          </span>
          <h2 className="mb-4" style={{ fontFamily: font.display, color: fg }}>
            Échelle typographique
          </h2>
          <p style={{ color: muted, fontFamily: font.sans, maxWidth: 520 }}>
            Trois familles complémentaires :{" "}
            <span style={{ color: isDark ? accents(isDark).primary : accents(isDark).deep, backgroundColor: isDark ? "transparent" : `${accents(isDark).primary}20`, padding: isDark ? "0" : "1px 4px", borderRadius: 2 }}>Righteous</span>{" "}
            pour l'impact,{" "}
            <span style={{ color: isDark ? brand.cyan : neutral.light.ink, fontWeight: 500 }}>Inter</span>{" "}
            pour la lisibilité,{" "}
            <span style={{ color: isDark ? brand.yellow : neutral.light.ink, fontFamily: font.mono }}>DM Mono</span>{" "}
            pour les labels techniques.
          </p>
        </div>

        <div className="space-y-px">
          {typeScale.map((item) => (
            <div
              key={item.label}
              className="flex flex-col md:flex-row md:items-baseline gap-4 py-6"
              style={{ borderBottom: `1px solid ${divider}` }}
            >
              <div className="md:w-40 shrink-0">
                <div style={{ fontFamily: font.mono, fontSize: "0.7rem", color: muted }}>
                  {item.label}
                </div>
                <div style={{ fontFamily: font.mono, fontSize: "0.65rem", color: t.faint, marginTop: 2 }}>
                  {item.font} · {item.size}
                </div>
              </div>
              <div
                className="flex-1"
                style={{
                  fontFamily: `'${item.font}', ${item.font === "DM Mono" ? "monospace" : "sans-serif"}`,
                  fontSize: item.size,
                  fontWeight: item.weight,
                  color: fg,
                  lineHeight: 1.2,
                }}
              >
                {item.sample}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
