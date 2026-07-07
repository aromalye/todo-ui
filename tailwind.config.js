/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12151C", // app background
          panel: "#1B1F29",   // card / row surface
          raised: "#232838",  // hovered / raised surface
          border: "#2A2F3B",
        },
        paper: "#EDEEF2",     // primary text on dark
        muted: "#8B92A4",     // secondary text
        amber: {
          DEFAULT: "#E8A33D", // signature accent (pending / focus)
          soft: "#3A2E1C",
        },
        signal: {
          progress: "#5B8DEF", // in_progress
          done: "#5FB49C",     // completed
          urgent: "#E1575A",   // urgent / errors
          idle: "#5B6272",     // cancelled / disabled
        },
      },
      fontFamily: {
        display: ["\"Space Grotesk\"", "system-ui", "sans-serif"],
        body: ["\"Inter\"", "system-ui", "sans-serif"],
        mono: ["\"JetBrains Mono\"", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        led: "0 0 8px 1px currentColor",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.45" },
        },
      },
      animation: {
        "pulse-soft": "pulse-soft 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
