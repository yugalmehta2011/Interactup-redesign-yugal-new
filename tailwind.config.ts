import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "Inter", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        cobalt: {
          400: "#5A78FF",
          500: "#365BFF",
          600: "#2248FC",
          700: "#1837D1",
        },
        limeacid: "#CEFC38",
        obsidian: "#080C1C",
        ink: {
          1: "#0B1023",
          2: "#51596C",
          3: "#7A8499",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
