import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Aurora colours are CSS variables (globals.css), so light/dark switch without re-rendering.
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        line: "var(--border)",
        fg: "var(--text)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
      },
      backgroundImage: {
        grad: "var(--grad)",
        btn: "var(--btn)",
      },
      borderRadius: {
        glass: "22px",
      },
      fontFamily: {
        sans: ["var(--font-sora)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1160px",
      },
    },
  },
  plugins: [],
};

export default config;
