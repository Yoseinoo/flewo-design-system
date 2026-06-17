import { useTheme } from "./ThemeContext";
import { accents, brand, font, neutral } from "../theme/tokens";

const palette = [
  {
    name: "Violet Électrique",
    token: "--flewo-violet",
    hex: brand.violet,
    usage: "Couleur principale · thème clair",
    textColor: "#ffffff",
  },
  {
    name: "Orange Fluo",
    token: "--flewo-orange",
    hex: brand.orange,
    usage: "Couleur principale · thème sombre",
    textColor: neutral.light.ink,
  },
  {
    name: "Neon Green",
    token: "--flewo-green",
    hex: brand.green,
    usage: "Accent secondaire · Succès · Glows",
    textColor: neutral.light.ink,
  },
  {
    name: "Magenta Hot",
    token: "--flewo-magenta",
    hex: brand.magenta,
    usage: "Accent · Badges · Alertes · Hover",
    textColor: neutral.dark.ink,
  },
  {
    name: "Jaune Fluo",
    token: "--flewo-yellow",
    hex: brand.yellow,
    usage: "Highlights · Tags · Sélection",
    textColor: neutral.light.ink,
  },
  {
    name: "Cyan Électrique",
    token: "--flewo-cyan",
    hex: brand.cyan,
    usage: "Info · Liens · Secondaire",
    textColor: neutral.light.ink,
  },
];

const neutralsDark = [
  { name: "Noir Flewo", hex: neutral.dark.bg, usage: "Background dark" },
  { name: "Surface", hex: neutral.dark.surface, usage: "Cards dark" },
  { name: "Surface 2", hex: neutral.dark.surface2, usage: "Inputs dark" },
];

const neutralsLight = [
  { name: "Blanc Flewo", hex: neutral.light.bg, usage: "Background light" },
  { name: "Surface", hex: neutral.light.surface, usage: "Cards light" },
  { name: "Surface 2", hex: neutral.light.surface2, usage: "Inputs light" },
];

export function ColorSection() {
  const { isDark } = useTheme();
  const surfaces = isDark ? neutral.dark : neutral.light;
  const fg = surfaces.ink;
  const muted = surfaces.subtle;
  const cardBg = surfaces.surface;
  const border = surfaces.border;
  const sectionBorder = `1px solid ${surfaces.divider}`;

  const neutrals = isDark ? neutralsDark : neutralsLight;

  return (
    <section className="py-20 px-6 md:px-16" style={{ borderTop: sectionBorder }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span
            className="text-xs tracking-widest uppercase mb-3 block"
            style={{ fontFamily: font.mono, color: accents(isDark).primary }}
          >
            02 — Couleurs
          </span>
          <h2 className="mb-4" style={{ fontFamily: font.display, color: fg }}>
            Palette Neon
          </h2>
          <p style={{ color: muted, fontFamily: font.sans, maxWidth: 520 }}>
            Inspirée des néons urbains et des marqueurs fluo. En{" "}
            <span style={{ color: fg }}>mode clair</span>, les couleurs vives servent de
            surligneurs sur fond blanc. En{" "}
            <span style={{ color: fg }}>mode sombre</span>, elles illuminent et brillent.
          </p>
        </div>

        {/* Neon colors */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {palette.map((color) => (
            <div key={color.hex} className="rounded overflow-hidden group" style={{ border: `1px solid ${border}` }}>
              <div
                className="h-32 flex items-end p-3 relative transition-transform duration-200 group-hover:scale-[1.02]"
                style={{ backgroundColor: color.hex }}
              >
                <span
                  className="text-xs font-medium relative z-10"
                  style={{ fontFamily: font.mono, color: color.textColor, opacity: 0.8 }}
                >
                  {color.hex}
                </span>
              </div>
              <div className="p-3" style={{ backgroundColor: cardBg, borderTop: `1px solid ${border}` }}>
                <div className="text-sm mb-1" style={{ fontFamily: font.sans, color: fg, fontWeight: 500 }}>
                  {color.name}
                </div>
                <div className="text-xs mb-2" style={{ fontFamily: font.mono, color: muted }}>
                  {color.token}
                </div>
                <div className="text-xs" style={{ fontFamily: font.sans, color: muted }}>
                  {color.usage}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Neutrals */}
        <div>
          <div
            className="mb-3"
            style={{ fontFamily: font.mono, fontSize: "0.7rem", color: muted, textTransform: "uppercase", letterSpacing: "0.1em" }}
          >
            Neutres — {isDark ? "Mode sombre" : "Mode clair"}
          </div>
          <div className="grid grid-cols-3 gap-4">
            {neutrals.map((n) => (
              <div key={n.hex} className="rounded overflow-hidden" style={{ border: `1px solid ${border}` }}>
                <div
                  className="h-16"
                  style={{ backgroundColor: n.hex, borderBottom: `1px solid ${border}` }}
                />
                <div className="px-3 py-2" style={{ backgroundColor: cardBg }}>
                  <div className="text-xs" style={{ fontFamily: font.mono, color: fg }}>
                    {n.hex}
                  </div>
                  <div className="text-xs mt-0.5" style={{ fontFamily: font.sans, color: muted }}>
                    {n.name} · {n.usage}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
