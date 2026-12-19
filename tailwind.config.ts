import type { Config } from "tailwindcss";

// Neutrals stay as RGB channel tokens so `bg-paper/80` and friends keep working.
// Semantic hex/rgba tokens (`--bg`, `--line`, …) power the revamp chrome CSS.
const token = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Revamp semantic colors
        bg: "var(--bg)",
        text: "var(--text)",
        card: {
          DEFAULT: "var(--card)",
          2: "var(--card-2)",
        },
        muted: {
          DEFAULT: token("muted"),
          soft: "var(--muted)",
        },
        line: {
          DEFAULT: token("rule"),
          soft: "var(--line)",
          strong: "var(--line-strong)",
        },
        "line-strong": token("rule-strong"),
        primary: {
          DEFAULT: "var(--color-primary)",
          on: "var(--color-primary-on)",
        },
        secondary: {
          DEFAULT: "var(--color-secondary)",
          on: "var(--color-secondary-on)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          on: "var(--color-accent-on)",
        },
        tint: {
          DEFAULT: "var(--tint)",
          text: "var(--tint-text)",
        },
        link: "var(--link)",
        ph: "var(--ph)",
        err: "var(--err)",
        "fx-bg": "var(--fx-bg)",
        "fx-card": "var(--fx-card)",
        brand: {
          ink: "var(--color-ink)",
          "ink-on": "var(--color-ink-on)",
        },

        // Legacy aliases → new palette (existing pages keep working)
        orange: {
          DEFAULT: "#EC5800",
          500: "#EC5800",
          600: "#D14E00",
          700: token("orange-ink"),
          ink: token("orange-ink"),
        },
        ink: token("ink"),
        soft: token("soft"),
        paper: token("bg"),
        chalk: token("surface"),
        surface: token("surface"),
        "paper-dark": token("paper-2"),
        "paper-2": token("paper-2"),
        matte: token("matte"),
        "paper-light": token("paper-light"),
        bone: token("bone"),
        sand: token("bone"),
        "sand-2": token("paper-2"),
        "on-accent": "#111318",
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        heading: [
          "var(--font-sans)",
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        body: [
          "var(--font-sans)",
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        serif: [
          "var(--font-sans)",
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mega: [
          "var(--font-sans)",
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--font-sans)",
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "var(--font-sans)",
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        hand: [
          "var(--font-sans)",
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      spacing: {
        "space-1": "var(--space-1)",
        "space-2": "var(--space-2)",
        "space-3": "var(--space-3)",
        "space-4": "var(--space-4)",
        "space-5": "var(--space-5)",
        "space-6": "var(--space-6)",
        "space-7": "var(--space-7)",
        "space-8": "var(--space-8)",
        "space-9": "var(--space-9)",
        "space-10": "var(--space-10)",
        section: "var(--space-section)",
        "section-lg": "var(--space-section-lg)",
      },
      borderRadius: {
        chip: "var(--radius-chip)",
        input: "var(--radius-input)",
        thumb: "var(--radius-thumb)",
        card: "var(--radius-card)",
        panel: "var(--radius-panel)",
        section: "var(--radius-section)",
        lg: "var(--radius-input)",
        xl: "var(--radius-thumb)",
        "2xl": "var(--radius-card)",
        "3xl": "var(--radius-panel)",
      },
      boxShadow: {
        soft: "none",
        "soft-lg": "none",
        brutal: "none",
        "brutal-sm": "none",
        "brutal-lg": "none",
        "brutal-orange": "none",
      },
      transitionTimingFunction: {
        paper: "cubic-bezier(0.22, 1, 0.36, 1)",
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      maxWidth: {
        wrap: "var(--wrap)",
      },
    },
  },
  plugins: [],
};

export default config;
