import { useState } from "react";
import { useTheme } from "./ThemeContext";
import { accent, accents, brand, font, neutral, neutrals, withAlpha } from "../theme/tokens";

function NeonButton({
  children,
  color = accent.light.primary,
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
    fontFamily: font.sans,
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
          color: neutral.light.ink,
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
          color: isDark ? color : neutral.light.ink,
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
        color: hovered ? (isDark ? color : neutral.light.ink) : neutrals(isDark).subtle,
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

function NeonBadge({ children, color = accent.light.primary }: { children: React.ReactNode; color?: string }) {
  const { isDark } = useTheme();
  return (
    <span
      style={{
        fontFamily: font.mono,
        fontSize: "0.7rem",
        fontWeight: 500,
        color: isDark ? color : neutral.light.ink,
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
            fontFamily: font.sans,
            fontSize: "0.8rem",
            fontWeight: 500,
            color: neutrals(isDark).muted,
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
          fontFamily: font.sans,
          fontSize: "0.9rem",
          width: "100%",
          backgroundColor: isDark ? neutral.dark.surface2 : neutral.light.bg,
          color: neutrals(isDark).ink,
          border: `1px solid ${focused ? accents(isDark).primary : neutrals(isDark).border}`,
          borderRadius: "3px",
          padding: "10px 14px",
          outline: "none",
          transition: "border-color 0.15s ease, box-shadow 0.15s ease",
          boxShadow: focused
            ? isDark
              ? `0 0 0 2px ${withAlpha(accents(isDark).primary, 0.12)}`
              : `0 0 0 3px ${withAlpha(accents(isDark).primary, 0.15)}`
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
  accentColor = accent.light.primary,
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

  const cardBg = isDark ? neutral.dark.surface : neutral.light.bg;
  const borderNormal = neutrals(isDark).border;
  const borderHover = `${accentColor}40`;
  const fg = neutrals(isDark).ink;
  const muted = neutrals(isDark).muted;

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
          fontFamily: font.mono,
          fontSize: "0.7rem",
          color: accentColor,
          marginBottom: 8,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      <div style={{ fontFamily: font.display, fontSize: "1.2rem", color: fg, marginBottom: 10 }}>
        {title}
      </div>
      <div style={{ fontFamily: font.sans, fontSize: "0.85rem", color: muted, lineHeight: 1.6 }}>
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
        fontFamily: font.mono,
        fontSize: "0.72rem",
        color: neutrals(isDark).subtle,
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
  const t = neutrals(isDark);
  const fg = t.ink;
  const muted = t.subtle;
  const divider = t.divider;

  return (
    <section className="py-20 px-6 md:px-16" style={{ borderTop: `1px solid ${divider}` }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span
            className="text-xs tracking-widest uppercase mb-3 block"
            style={{ fontFamily: font.mono, color: accents(isDark).primary }}
          >
            04 — Composants
          </span>
          <h2 className="mb-4" style={{ fontFamily: font.display, color: fg }}>
            Bibliothèque UI
          </h2>
          <p style={{ color: muted, fontFamily: font.sans, maxWidth: 520 }}>
            Chaque composant s'adapte au mode clair et sombre tout en conservant
            l'énergie de la palette Flewo.
          </p>
        </div>

        {/* Boutons */}
        <div className="mb-16">
          <SectionLabel>Boutons</SectionLabel>
          <div className="space-y-5">
            <div className="flex flex-wrap gap-4 items-center">
              <NeonButton color={accents(isDark).primary} variant="filled">Primaire</NeonButton>
              <NeonButton color={brand.magenta} variant="filled">Accent</NeonButton>
              <NeonButton color={brand.yellow} variant="filled">Highlight</NeonButton>
              <NeonButton color={brand.cyan} variant="filled">Info</NeonButton>
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <NeonButton color={brand.green} variant="outline">Outline Vert</NeonButton>
              <NeonButton color={brand.magenta} variant="outline">Outline Rose</NeonButton>
              <NeonButton color={brand.cyan} variant="outline">Outline Cyan</NeonButton>
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <NeonButton color={accents(isDark).primary} variant="filled" size="sm">Petit</NeonButton>
              <NeonButton color={accents(isDark).primary} variant="filled" size="md">Moyen</NeonButton>
              <NeonButton color={accents(isDark).primary} variant="filled" size="lg">Grand</NeonButton>
              <NeonButton color={accents(isDark).primary} variant="ghost">Ghost</NeonButton>
              <NeonButton color={accents(isDark).primary} variant="filled" disabled>Désactivé</NeonButton>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="mb-16">
          <SectionLabel>Badges & Tags</SectionLabel>
          <div className="flex flex-wrap gap-3">
            <NeonBadge color={brand.green}>Disponible</NeonBadge>
            <NeonBadge color={brand.magenta}>Urgent</NeonBadge>
            <NeonBadge color={brand.yellow}>En cours</NeonBadge>
            <NeonBadge color={brand.cyan}>En révision</NeonBadge>
            <NeonBadge color={brand.purple}>Archivé</NeonBadge>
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
              accentColor={accents(isDark).primary}
            />
            <NeonCard
              label="Service 02"
              title="Conseil Technique"
              tag="Audit"
              description="Audit de code, architecture, migration et accompagnement stratégique pour vos projets."
              accentColor={brand.magenta}
            />
            <NeonCard
              label="Service 03"
              title="Design UI/UX"
              tag="Figma"
              description="Maquettes Figma, design systems et expériences utilisateur mémorables et accessibles."
              accentColor={brand.cyan}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
