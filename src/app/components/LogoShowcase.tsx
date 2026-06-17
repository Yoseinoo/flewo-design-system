import { useTheme } from "./ThemeContext";
import { Logo, LogoMark } from "./Logo";

const colorVariants = [
  { color: "#39FF14", name: "Vert Neon" },
  { color: "#FF006E", name: "Magenta Hot" },
  { color: "#F9F002", name: "Jaune Fluo" },
  { color: "#00F5FF", name: "Cyan Élec." },
];

export function LogoShowcase() {
  const { isDark } = useTheme();
  const fg = isDark ? "#f5f5f5" : "#0a0a0a";
  const muted = isDark ? "#555555" : "#999999";
  const cardBg = isDark ? "#141414" : "#f7f7f7";
  const cardBg2 = isDark ? "#0f0f0f" : "#fafafa";
  const border = isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.08)";
  const heroBg = isDark ? "#0a0a0a" : "#ffffff";

  const variants = [
    { bg: heroBg, label: isDark ? "Sur fond noir" : "Sur fond blanc", border },
    { bg: "#39FF14", label: "Sur fond vert", border: "none", wordmark: "#0a0a0a" },
    { bg: isDark ? "#f5f5f5" : "#0a0a0a", label: isDark ? "Sur fond blanc" : "Sur fond noir", border: "none" },
    { bg: isDark ? "#1c1c1c" : "#efefef", label: "Sur fond surface", border },
  ];

  return (
    <section className="py-20 px-6 md:px-16" style={{ borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}` }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span
            className="text-xs tracking-widest uppercase mb-3 block"
            style={{ fontFamily: "'DM Mono', monospace", color: "#39FF14" }}
          >
            01 — Logo
          </span>
          <h2 className="mb-4" style={{ fontFamily: "'Righteous', sans-serif", color: fg }}>
            Identité visuelle
          </h2>
          <p style={{ color: muted, fontFamily: "'Inter', sans-serif", maxWidth: 520 }}>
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
                    v.bg === "#39FF14"
                      ? "#0a0a0a"
                      : v.bg === (isDark ? "#f5f5f5" : "#0a0a0a")
                      ? isDark ? "#0a0a0a" : "#39FF14"
                      : undefined
                  }
                />
              </div>
              <div className="py-2 px-3" style={{ backgroundColor: cardBg }}>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: muted }}>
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
            style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: muted, textTransform: "uppercase", letterSpacing: "0.1em" }}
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
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", color: muted }}>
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
            style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: muted, textTransform: "uppercase", letterSpacing: "0.1em" }}
          >
            Symbole seul — favicon, avatar, icône app
          </div>
          <div
            className="flex flex-wrap gap-6 items-end py-8 px-8 rounded"
            style={{ backgroundColor: cardBg2, border }}
          >
            {[80, 56, 40, 28, 20].map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <LogoMark size={s} color="#39FF14" />
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", color: muted }}>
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
