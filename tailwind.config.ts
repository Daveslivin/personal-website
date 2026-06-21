import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      colors: {
        brand: {
          50: "#f0f4ff",
          100: "#dde8ff",
          200: "#c3d4ff",
          300: "#9db7ff",
          400: "#7091ff",
          500: "#4a6cf7",
          600: "#3348eb",
          700: "#2b37d8",
          800: "#2930ae",
          900: "#282f89",
          950: "#1a1d55",
        },
      },
    },
  },
  plugins: [],
};

export default config;
