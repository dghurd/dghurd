import animate from "tailwindcss-animate"

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B2545",
        steel: "#8DA9C4",
        gold: "#C7933D",
        "gold-hover": "#B5832F",
        stone: "#EEF0EB",
        ink: "#13151A",
        "logo-navy": "#012A5D",
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        ring: "hsl(var(--ring))",
      },
      fontFamily: {
        sans: ["Inter", "Inter Fallback", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "Plex Mono Fallback", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      maxWidth: {
        page: "72rem",
      },
    },
  },
  plugins: [animate],
}
