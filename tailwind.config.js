/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        slate: {
          850: "#1a2332",
          950: "#0f1729",
        },
        navy: {
          DEFAULT: "#0c1222",
          light: "#151d30",
          card: "#1a2540",
        },
        teal: {
          DEFAULT: "#2dd4bf",
          soft: "#5eead4",
          muted: "#14b8a6",
          dark: "#0d9488",
        },
        mint: {
          DEFAULT: "#6ee7b7",
          soft: "#a7f3d0",
          dark: "#34d399",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "Nunito", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Fraunces", "Georgia", "serif"],
      },
      fontSize: {
        "body-lg": ["1.125rem", { lineHeight: "1.75rem" }],
        "heading": ["1.75rem", { lineHeight: "2.25rem" }],
        "display": ["2.25rem", { lineHeight: "2.75rem" }],
      },
      animation: {
        "fade-in": "fadeIn 1s ease-out forwards",
        "fade-in-up": "fadeInUp 0.8s ease-out forwards",
        "breathe": "breathe 4s ease-in-out infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.15)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
