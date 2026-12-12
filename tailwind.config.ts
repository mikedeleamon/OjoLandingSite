import type { Config } from "tailwindcss";
import { glass, text, radius, spacing, glassShadow, animation, brandHeroTint } from "./lib/tokens";

// The theme is generated from lib/tokens.ts, which is itself a port of the Ojo
// app's src/theme/tokens.ts. Add values there, not here, so the site and the
// app keep sharing literal numbers.

const px = (n: number) => `${n}px`;

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // App: fonts.hero — Fraunces SemiBold at optical size 72. Hero only.
        hero: ["var(--font-fraunces)", "Georgia", "serif"],
        // App: fonts.display — DM Serif Display. Section titles.
        display: ["var(--font-dm-serif)", "Georgia", "serif"],
        // App: fonts.body — Outfit. Everything else, and the site default.
        outfit: ["var(--font-outfit)", "sans-serif"],
        // Nomwheel pages only: Bricolage Grotesque, as on its Gumball theme.
        nw: ["var(--font-bricolage)", "system-ui", "sans-serif"],
      },
      colors: {
        // Text hierarchy — app: textPrimary / textSecondary / textMuted
        ink: {
          DEFAULT: text.primary,
          primary: text.primary,
          secondary: text.secondary,
          muted: text.muted,
        },
        glass: {
          DEFAULT: glass.bg,
          strong: glass.bgStrong,
          subtle: glass.bgSubtle,
          border: glass.border,
        },
        // The logo's mint→leaf, kept for accents. Not a page background.
        mint: "#4FEEC3",
        leaf: "#65BA02",
        // Nomwheel's Gumball theme (light), from src/theme/themes.ts in its repo.
        nw: {
          bg: "#E8DEFF",
          surface: "#FFFFFF",
          alt: "#F4EFFF",
          ink: "#111111",
          muted: "#463C5E",
          border: "#C9BCEB",
          coral: "#FF6B6B",
          "coral-ink": "#A8201A",
          "coral-soft": "#FFE1E1",
          yellow: "#FFD93D",
          teal: "#4ECDC4",
          purple: "#6C5CE7",
          pink: "#FF9FF3",
          mint: "#1DD1A1",
        },
      },
      borderRadius: {
        sm: px(radius.sm),      // 10
        md: px(radius.md),      // 18
        lg: px(radius.lg),      // 28
        pill: px(radius.pill),
      },
      spacing: {
        xs: px(spacing.xs),
        "xs-plus": px(spacing.xsPlus),
        sm: px(spacing.sm),
        "sm-plus": px(spacing.smPlus),
        md: px(spacing.md),
        lg: px(spacing.lg),
        xl: px(spacing.xl),
      },
      boxShadow: {
        glass: glassShadow,
        // Gumball's hard offset shadows.
        nw: "4px 4px 0 #111111",
        "nw-sm": "2px 2px 0 #111111",
        "nw-lg": "6px 6px 0 #111111",
      },
      transitionTimingFunction: {
        ojo: animation.easing,
      },
      transitionDuration: {
        ojo: `${animation.durationMs}ms`,
      },
      backgroundImage: {
        // App: brandHeroTint — laid OVER glass, never used as a solid fill.
        "brand-tint": `linear-gradient(135deg, ${brandHeroTint[0]} 0%, ${brandHeroTint[1]} 100%)`,
        "glass-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.08) 100%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        // Duration and delay are set per layer by StarField; the app's twinkle
        // floor is 0.15 (ClearNightIcon's TWINKLE_RANGE).
        twinkle: "twinkle 3s ease-in-out infinite",
        // Hero entrance. Delay is set inline; fill-mode `both` holds the
        // hidden start state through the delay.
        rise: "rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "none" },
        },
        twinkle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.15" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
