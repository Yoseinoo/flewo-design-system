import { useTheme } from "./ThemeContext";
import { accent, accents, font, neutral } from "../theme/tokens";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "full" | "mark";
  forceColor?: string;
}

const sizes = {
  sm: { mark: 28, wordmarkSize: "1.25rem" },
  md: { mark: 40, wordmarkSize: "1.875rem" },
  lg: { mark: 56, wordmarkSize: "3rem" },
  xl: { mark: 80, wordmarkSize: "4.5rem" },
};

export function LogoMark({ size = 40, color = accent.light.primary }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 2L38 20L20 38L2 20L20 2Z"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M13 12H27V16H17V19H25V23H17V28"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="28" cy="27" r="2.5" fill={color} />
    </svg>
  );
}

export function Logo({ size = "md", variant = "full", forceColor }: LogoProps) {
  const { isDark } = useTheme();
  const s = sizes[size];

  const markColor = forceColor ?? accents(isDark).primary;
  const wordColor = forceColor ?? (isDark ? accents(isDark).primary : neutral.light.ink);

  const glowStyle = isDark
    ? `drop-shadow(0 0 8px ${accents(isDark).primary}80) drop-shadow(0 0 18px ${accents(isDark).primary}30)`
    : "none";

  if (variant === "mark") {
    return (
      <div style={{ filter: isDark ? glowStyle : "none" }}>
        <LogoMark size={s.mark} color={markColor} />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div style={{ filter: isDark ? glowStyle : "none" }}>
        <LogoMark size={s.mark} color={markColor} />
      </div>
      <span
        style={{
          fontFamily: font.display,
          fontSize: s.wordmarkSize,
          color: wordColor,
          filter: isDark ? glowStyle : "none",
          letterSpacing: "-0.02em",
          lineHeight: 1,
        }}
      >
        flewo
      </span>
    </div>
  );
}
