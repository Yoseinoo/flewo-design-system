import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { ThemeProvider, useTheme } from "./components/ThemeContext";
import { Logo } from "./components/Logo";
import { LogoShowcase } from "./components/LogoShowcase";
import { ColorSection } from "./components/ColorSection";
import { TypographySection } from "./components/TypographySection";
import { ComponentsSection } from "./components/ComponentsSection";
import { accents, font, neutral, neutrals, withAlpha } from "./theme/tokens";

const navLinks = [
  { label: "Logo", href: "#logo" },
  { label: "Couleurs", href: "#couleurs" },
  { label: "Typo", href: "#typo" },
  { label: "Composants", href: "#composants" },
];

function ThemeToggle() {
  const { isDark, toggle } = useTheme();
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={toggle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Basculer le thème"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 14px",
        borderRadius: "3px",
        backgroundColor: hovered
          ? isDark ? withAlpha(accents(isDark).primary, 0.1) : "rgba(0,0,0,0.06)"
          : "transparent",
        border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"}`,
        cursor: "pointer",
        transition: "all 0.15s ease",
        color: neutrals(isDark).muted,
      }}
    >
      {isDark ? <Sun size={14} /> : <Moon size={14} />}
      <span style={{ fontFamily: font.mono, fontSize: "0.7rem", letterSpacing: "0.06em" }}>
        {isDark ? "Clair" : "Sombre"}
      </span>
    </button>
  );
}

function Nav({ activeSection }: { activeSection: string }) {
  const { isDark } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const bg = withAlpha(neutrals(isDark).bg, scrolled ? 0.96 : 0.7);
  const borderColor = scrolled ? neutrals(isDark).border : "transparent";
  const linkColor = neutrals(isDark).muted;
  const activeLinkBg = withAlpha(accents(isDark).primary, isDark ? 0.1 : 0.15);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-200"
      style={{
        backgroundColor: bg,
        backdropFilter: "blur(16px)",
        borderBottom: `1px solid ${borderColor}`,
      }}
    >
      <Logo size="sm" />

      <div className="hidden md:flex items-center gap-1">
        {navLinks.map((link) => {
          const isActive = activeSection === link.href.slice(1);
          return (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontFamily: font.mono,
                fontSize: "0.72rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: isActive ? accents(isDark).primary : linkColor,
                textDecoration: "none",
                padding: "5px 12px",
                borderRadius: "3px",
                backgroundColor: isActive ? activeLinkBg : "transparent",
                transition: "all 0.15s ease",
              }}
            >
              {link.label}
            </a>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />
      </div>
    </nav>
  );
}

function Hero() {
  const { isDark } = useTheme();

  const bg = neutrals(isDark).bg;
  const fg = neutrals(isDark).ink;
  const muted = neutrals(isDark).subtle;
  const gridColor = isDark ? withAlpha(accents(isDark).primary, 0.03) : "rgba(0,0,0,0.04)";
  const divider = neutrals(isDark).divider;

  /* Radial glow behind the wordmark */
  const glowColor = isDark
    ? `radial-gradient(circle, ${withAlpha(accents(isDark).primary, 0.08)} 0%, transparent 70%)`
    : `radial-gradient(circle, ${withAlpha(accents(isDark).primary, 0.06)} 0%, transparent 65%)`;

  const wordmarkStyle: React.CSSProperties = isDark
    ? {
        color: accents(isDark).primary,
        filter: `drop-shadow(0 0 40px ${withAlpha(accents(isDark).primary, 0.5)}) drop-shadow(0 0 80px ${withAlpha(accents(isDark).primary, 0.2)})`,
      }
    : {
        color: neutral.light.ink,
        borderBottom: `6px solid ${accents(isDark).primary}`,
        paddingBottom: "4px",
      };

  return (
    <section
      className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden"
      style={{ backgroundColor: bg }}
    >
      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(${gridColor} 1px, transparent 1px), linear-gradient(90deg, ${gridColor} 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Radial glow behind wordmark */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 700,
          height: 700,
          background: glowColor,
          borderRadius: "50%",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-3xl">
        {/* Pill tag */}
        <div
          style={{
            padding: "5px 16px",
            borderRadius: "2px",
            backgroundColor: withAlpha(accents(isDark).primary, isDark ? 0.08 : 0.12),
            border: `1px solid ${withAlpha(accents(isDark).primary, 0.3)}`,
            fontFamily: font.mono,
            fontSize: "0.68rem",
            color: isDark ? accents(isDark).primary : accents(isDark).deep,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Design System — Version 1.0
        </div>

        {/* Giant wordmark */}
        <div
          style={{
            fontFamily: font.display,
            fontSize: "clamp(4rem, 18vw, 11rem)",
            lineHeight: 1,
            letterSpacing: "-0.02em",
            ...wordmarkStyle,
          }}
        >
          flewo
        </div>

        {/* Tagline */}
        <p
          style={{
            fontFamily: font.sans,
            fontSize: "1.05rem",
            color: muted,
            maxWidth: 440,
            lineHeight: 1.75,
          }}
        >
          Auto-entrepreneur ·{" "}
          <span style={{ color: fg }}>Développement web</span>,{" "}
          <span style={{ color: fg }}>plugins WordPress</span> &{" "}
          <span style={{ color: fg }}>conseil technique</span>.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#composants"
            style={{
              fontFamily: font.sans,
              fontWeight: 600,
              fontSize: "0.85rem",
              backgroundColor: accents(isDark).primary,
              color: accents(isDark).on,
              padding: "12px 28px",
              borderRadius: "3px",
              textDecoration: "none",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              boxShadow: isDark ? `0 0 16px ${withAlpha(accents(isDark).primary, 0.4)}` : `0 2px 12px ${withAlpha(accents(isDark).primary, 0.35)}`,
              transition: "box-shadow 0.15s ease",
            }}
          >
            Voir les composants
          </a>
          <a
            href="#logo"
            style={{
              fontFamily: font.sans,
              fontWeight: 600,
              fontSize: "0.85rem",
              backgroundColor: "transparent",
              color: neutrals(isDark).ink,
              padding: "12px 28px",
              borderRadius: "3px",
              textDecoration: "none",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              border: `1.5px solid ${isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)"}`,
              transition: "border-color 0.15s ease",
            }}
          >
            Explorer le guide
          </a>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-3 gap-10 mt-6 pt-8 w-full max-w-sm"
          style={{ borderTop: `1px solid ${divider}` }}
        >
          {[
            { value: "6", label: "couleurs néon" },
            { value: "3", label: "familles typo" },
            { value: "2", label: "thèmes" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                style={{
                  fontFamily: font.display,
                  fontSize: "2rem",
                  color: accents(isDark).primary,
                  filter: isDark ? `drop-shadow(0 0 6px ${withAlpha(accents(isDark).primary, 0.5)})` : "none",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: font.mono,
                  fontSize: "0.62rem",
                  color: muted,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginTop: 5,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ opacity: 0.35 }}>
        <div
          style={{
            fontFamily: font.mono,
            fontSize: "0.58rem",
            color: neutrals(isDark).subtle,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Défiler
        </div>
        <div
          style={{
            width: 1,
            height: 30,
            background: `linear-gradient(to bottom, ${accents(isDark).primary}, transparent)`,
          }}
        />
      </div>
    </section>
  );
}

function Footer() {
  const { isDark } = useTheme();
  const divider = neutrals(isDark).divider;
  const muted = neutrals(isDark).faint;
  const linkColor = neutrals(isDark).subtle;

  return (
    <footer
      className="py-10 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-5"
      style={{ borderTop: `1px solid ${divider}` }}
    >
      <Logo size="sm" />
      <div
        style={{
          fontFamily: font.mono,
          fontSize: "0.68rem",
          color: muted,
          letterSpacing: "0.06em",
        }}
      >
        Flewo · Auto-entrepreneur · {new Date().getFullYear()}
      </div>
      <div className="flex gap-6">
        {["Mentions légales", "Contact", "Portfolio"].map((link) => (
          <a
            key={link}
            href="#"
            style={{
              fontFamily: font.mono,
              fontSize: "0.68rem",
              color: linkColor,
              textDecoration: "none",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              transition: "color 0.15s ease",
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = accents(isDark).primary)}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = linkColor)}
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}

function DesignSystemPage() {
  const [activeSection, setActiveSection] = useState("hero");
  const { isDark } = useTheme();

  useEffect(() => {
    document.body.style.fontFamily = font.sans;
  }, []);

  useEffect(() => {
    const ids = ["logo", "couleurs", "typo", "composants"];
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.25 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <div style={{ backgroundColor: neutrals(isDark).bg, minHeight: "100vh", transition: "background-color 0.2s ease" }}>
      <Nav activeSection={activeSection} />
      <Hero />
      <div id="logo"><LogoShowcase /></div>
      <div id="couleurs"><ColorSection /></div>
      <div id="typo"><TypographySection /></div>
      <div id="composants"><ComponentsSection /></div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DesignSystemPage />
    </ThemeProvider>
  );
}
