import { useState } from "react";
import { useTheme } from "./ThemeContext";

function NeonButton({
  children,
  color = "#39FF14",
  variant = "filled",
  size = "md",
  disabled = false,
}: {
  children: React.ReactNode;
  color?: string;
  variant?: "filled" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}) {
  const { isDark } = useTheme();
  const [hovered, setHovered] = useState(false);

  const pads = { sm: "6px 16px", md: "10px 24px", lg: "14px 32px" };
  const fsize = { sm: "0.78rem", md: "0.85rem", lg: "0.95rem" };

  const base: React.CSSProperties = {
    fontFamily: "'Inter', sans-serif",
    fontWeight: 600,
    fontSize: fsize[size],
    padding: pads[size],
    borderRadius: "3px",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1,
    transition: "all 0.15s ease",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    border: "none",
    outline: "none",
  };

  if (variant === "filled") {
    const glow = isDark && hovered ? `0 0 12px ${color}80, 0 0 24px ${color}40` : `0 2px 8px ${color}30`;
    return (
      <button
        style={{
          ...base,
          backgroundColor: color,
          color: "#0a0a0a",
          boxShadow: hovered ? glow : `0 1px 4px ${color}20`,
          transform: hovered ? "translateY(-1px)" : "translateY(0)",
        }}
        onMouseEnter={() => !disabled && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        disabled={disabled}
      >
        {children}
      </button>
    );
  }

  if (variant === "outline") {
    const bg = hovered
      ? isDark ? `${color}12` : `${color}18`
      : "transparent";
    const shadow = isDark && hovered ? `0 0 10px ${color}30` : "none";
    return (
      <button
        style={{
          ...base,
          backgroundColor: bg,
          color: isDark ? color : "#0a0a0a",
          border: `1.5px solid ${color}`,
          boxShadow: shadow,
          transform: hovered ? "translateY(-1px)" : "translateY(0)",
        }}
        onMouseEnter={() => !disabled && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        disabled={disabled}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      style={{
        ...base,
        backgroundColor: "transparent",
        color: hovered ? (isDark ? color : "#0a0a0a") : (isDark ? "#888888" : "#999999"),
        border: "none",
      }}
      onMouseEnter={() => !disabled && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

function NeonBadge({ children, color = "#39FF14" }: { children: React.ReactNode; color?: string }) {
  const { isDark } = useTheme();
  return (
    <span
      style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.7rem",
        fontWeight: 500,
        color: isDark ? color : "#0a0a0a",
        backgroundColor: `${color}20`,
        border: `1px solid ${color}50`,
        padding: "3px 10px",
        borderRadius: "2px",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
      }}
    >
      {children}
    </span>
  );
}

function NeonInput({ placeholder, label }: { placeholder: string; label?: string }) {
  const { isDark } = useTheme();
  const [focused, setFocused] = useState(false);

  return (
    <div>
      {label && (
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.8rem",
            fontWeight: 500,
            color: isDark ? "#888888" : "#666666",
            marginBottom: 6,
          }}
        >
          {label}
        </div>
      )}
      <input
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.9rem",
          width: "100%",
          backgroundColor: isDark ? "#1c1c1c" : "#ffffff",
          color: isDark ? "#f5f5f5" : "#0a0a0a",
          border: `1px solid ${focused ? "#39FF14" : isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)"}`,
          borderRadius: "3px",
          padding: "10px 14px",
          outline: "none",
          transition: "border-color 0.15s ease, box-shadow 0.15s ease",
          boxShadow: focused
            ? isDark
              ? "0 0 0 2px rgba(57,255,20,0.12)"
              : "0 0 0 3px rgba(57,255,20,0.15)"
            : "none",
        }}
      />
    </div>
  );
}

function NeonCard({
  title,
  label,
  description,
  accentColor = "#39FF14",
  tag,
}: {
  title: string;
  label: string;
  description: string;
  accentColor?: string;
  tag?: string;
}) {
  const { isDark } = useTheme();
  const [hovered, setHovered] = useState(false);

  const cardBg = isDark ? "#141414" : "#ffffff";
  const borderNormal = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const borderHover = `${accentColor}40`;
  const fg = isDark ? "#f5f5f5" : "#0a0a0a";
  const muted = isDark ? "#888888" : "#777777";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: cardBg,
        border: `1px solid ${hovered ? borderHover : borderNormal}`,
        borderRadius: "4px",
        padding: "24px",
        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
        boxShadow: hovered
          ? isDark
            ? `0 0 20px ${accentColor}15`
            : `0 4px 20px ${accentColor}15`
          : isDark
          ? "none"
          : "0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      <div
        style={{
          width: 36,
          height: 3,
          backgroundColor: accentColor,
          marginBottom: 16,
          boxShadow: isDark ? `0 0 8px ${accentColor}` : "none",
        }}
      />
      {tag && (
        <div style={{ marginBottom: 10 }}>
          <NeonBadge color={accentColor}>{tag}</NeonBadge>
        </div>
      )}
      <div
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.7rem",
          color: accentColor,
          marginBottom: 8,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      <div style={{ fontFamily: "'Righteous', sans-serif", fontSize: "1.2rem", color: fg, marginBottom: 10 }}>
        {title}
      </div>
      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: muted, lineHeight: 1.6 }}>
        {description}
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  const { isDark } = useTheme();
  return (
    <h3
      className="mb-6"
      style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.72rem",
        color: isDark ? "#555555" : "#aaaaaa",
        textTransform: "uppercase",
        letterSpacing: "0.12em",
      }}
    >
      {children}
    </h3>
  );
}

export function ComponentsSection() {
  const { isDark } = useTheme();
  const fg = isDark ? "#f5f5f5" : "#0a0a0a";
  const muted = isDark ? "#555555" : "#999999";
  const divider = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";

  return (
    <section className="py-20 px-6 md:px-16" style={{ borderTop: `1px solid ${divider}` }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span
            className="text-xs tracking-widest uppercase mb-3 block"
            style={{ fontFamily: "'DM Mono', monospace", color: "#39FF14" }}
          >
            04 — Composants
          </span>
          <h2 className="mb-4" style={{ fontFamily: "'Righteous', sans-serif", color: fg }}>
            Bibliothèque UI
          </h2>
          <p style={{ color: muted, fontFamily: "'Inter', sans-serif", maxWidth: 520 }}>
            Chaque composant s'adapte au mode clair et sombre tout en conservant
            l'énergie de la palette Flewo.
          </p>
        </div>

        {/* Boutons */}
        <div className="mb-16">
          <SectionLabel>Boutons</SectionLabel>
          <div className="space-y-5">
            <div className="flex flex-wrap gap-4 items-center">
              <NeonButton color="#39FF14" variant="filled">Primaire</NeonButton>
              <NeonButton color="#FF006E" variant="filled">Accent</NeonButton>
              <NeonButton color="#F9F002" variant="filled">Highlight</NeonButton>
              <NeonButton color="#00F5FF" variant="filled">Info</NeonButton>
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <NeonButton color="#39FF14" variant="outline">Outline Vert</NeonButton>
              <NeonButton color="#FF006E" variant="outline">Outline Rose</NeonButton>
              <NeonButton color="#00F5FF" variant="outline">Outline Cyan</NeonButton>
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <NeonButton color="#39FF14" variant="filled" size="sm">Petit</NeonButton>
              <NeonButton color="#39FF14" variant="filled" size="md">Moyen</NeonButton>
              <NeonButton color="#39FF14" variant="filled" size="lg">Grand</NeonButton>
              <NeonButton color="#39FF14" variant="ghost">Ghost</NeonButton>
              <NeonButton color="#39FF14" variant="filled" disabled>Désactivé</NeonButton>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="mb-16">
          <SectionLabel>Badges & Tags</SectionLabel>
          <div className="flex flex-wrap gap-3">
            <NeonBadge color="#39FF14">Disponible</NeonBadge>
            <NeonBadge color="#FF006E">Urgent</NeonBadge>
            <NeonBadge color="#F9F002">En cours</NeonBadge>
            <NeonBadge color="#00F5FF">En révision</NeonBadge>
            <NeonBadge color="#a855f7">Archivé</NeonBadge>
            <NeonBadge color="#888888">Draft</NeonBadge>
          </div>
        </div>

        {/* Inputs */}
        <div className="mb-16">
          <SectionLabel>Champs de saisie</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
            <NeonInput placeholder="Flo Dupont" label="Votre nom" />
            <NeonInput placeholder="flo@flewo.fr" label="Email professionnel" />
            <NeonInput placeholder="Refonte site WordPress" label="Sujet de la mission" />
            <NeonInput placeholder="2 000 – 5 000 €" label="Budget estimé" />
          </div>
        </div>

        {/* Cards */}
        <div>
          <SectionLabel>Cards — Services</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <NeonCard
              label="Service 01"
              title="Développement Web"
              tag="WordPress"
              description="Sites vitrine, e-commerce, plugins sur mesure et intégrations API pour tous les business."
              accentColor="#39FF14"
            />
            <NeonCard
              label="Service 02"
              title="Conseil Technique"
              tag="Audit"
              description="Audit de code, architecture, migration et accompagnement stratégique pour vos projets."
              accentColor="#FF006E"
            />
            <NeonCard
              label="Service 03"
              title="Design UI/UX"
              tag="Figma"
              description="Maquettes Figma, design systems et expériences utilisateur mémorables et accessibles."
              accentColor="#00F5FF"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
