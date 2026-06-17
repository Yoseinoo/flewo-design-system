import { useTheme } from "./ThemeContext";

const palette = [
  {
    name: "Neon Green",
    token: "--flewo-green",
    hex: "#39FF14",
    usage: "Couleur principale · CTA · Liens actifs",
    textColor: "#0a0a0a",
  },
  {
    name: "Magenta Hot",
    token: "--flewo-magenta",
    hex: "#FF006E",
    usage: "Accent · Badges · Alertes · Hover",
    textColor: "#f5f5f5",
  },
  {
    name: "Jaune Fluo",
    token: "--flewo-yellow",
    hex: "#F9F002",
    usage: "Highlights · Tags · Sélection",
    textColor: "#0a0a0a",
  },
  {
    name: "Cyan Électrique",
    token: "--flewo-cyan",
    hex: "#00F5FF",
    usage: "Info · Liens · Secondaire",
    textColor: "#0a0a0a",
  },
];

const neutralsDark = [
  { name: "Noir Flewo", hex: "#0a0a0a", usage: "Background dark" },
  { name: "Surface", hex: "#141414", usage: "Cards dark" },
  { name: "Surface 2", hex: "#1c1c1c", usage: "Inputs dark" },
];

const neutralsLight = [
  { name: "Blanc Flewo", hex: "#ffffff", usage: "Background light" },
  { name: "Surface", hex: "#f7f7f7", usage: "Cards light" },
  { name: "Surface 2", hex: "#efefef", usage: "Inputs light" },
];

export function ColorSection() {
  const { isDark } = useTheme();
  const fg = isDark ? "#f5f5f5" : "#0a0a0a";
  const muted = isDark ? "#555555" : "#999999";
  const cardBg = isDark ? "#141414" : "#f7f7f7";
  const border = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.07)";
  const sectionBorder = isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.06)";

  const neutrals = isDark ? neutralsDark : neutralsLight;

  return (
    <section className="py-20 px-6 md:px-16" style={{ borderTop: sectionBorder }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span
            className="text-xs tracking-widest uppercase mb-3 block"
            style={{ fontFamily: "'DM Mono', monospace", color: "#39FF14" }}
          >
            02 — Couleurs
          </span>
          <h2 className="mb-4" style={{ fontFamily: "'Righteous', sans-serif", color: fg }}>
            Palette Neon
          </h2>
          <p style={{ color: muted, fontFamily: "'Inter', sans-serif", maxWidth: 520 }}>
            Inspirée des néons urbains et des marqueurs fluo. En{" "}
            <span style={{ color: fg }}>mode clair</span>, les couleurs vives servent de
            surligneurs sur fond blanc. En{" "}
            <span style={{ color: fg }}>mode sombre</span>, elles illuminent et brillent.
          </p>
        </div>

        {/* Neon colors */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {palette.map((color) => (
            <div key={color.hex} className="rounded overflow-hidden group" style={{ border: `1px solid ${border}` }}>
              <div
                className="h-32 flex items-end p-3 relative transition-transform duration-200 group-hover:scale-[1.02]"
                style={{ backgroundColor: color.hex }}
              >
                <span
                  className="text-xs font-medium relative z-10"
                  style={{ fontFamily: "'DM Mono', monospace", color: color.textColor, opacity: 0.8 }}
                >
                  {color.hex}
                </span>
              </div>
              <div className="p-3" style={{ backgroundColor: cardBg, borderTop: `1px solid ${border}` }}>
                <div className="text-sm mb-1" style={{ fontFamily: "'Inter', sans-serif", color: fg, fontWeight: 500 }}>
                  {color.name}
                </div>
                <div className="text-xs mb-2" style={{ fontFamily: "'DM Mono', monospace", color: muted }}>
                  {color.token}
                </div>
                <div className="text-xs" style={{ fontFamily: "'Inter', sans-serif", color: muted }}>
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
            style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: muted, textTransform: "uppercase", letterSpacing: "0.1em" }}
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
                  <div className="text-xs" style={{ fontFamily: "'DM Mono', monospace", color: fg }}>
                    {n.hex}
                  </div>
                  <div className="text-xs mt-0.5" style={{ fontFamily: "'Inter', sans-serif", color: muted }}>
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
