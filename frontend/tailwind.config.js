/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: "#000000",
        foreground: "#ffffff",
        card: "#0a0a0a",
        "card-foreground": "#ffffff",
        popover: "#0a0a0a",
        "popover-foreground": "#ffffff",
        primary: "#ffffff",
        "primary-foreground": "#000000",
        secondary: "#171717",
        "secondary-foreground": "#ffffff",
        muted: "#171717",
        "muted-foreground": "#a1a1aa",
        accent: "#171717",
        "accent-foreground": "#ffffff",
        destructive: "#7f1d1d",
        "destructive-foreground": "#f87171",
        border: "#27272a",
        input: "#27272a",
        ring: "#d4d4d8",
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          900: '#0c4a6e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "shimmer": {
          "100%": { transform: "translateX(100%)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: 0.5, transform: "scale(1)" },
          "50%": { opacity: 1, transform: "scale(1.05)" }
        }
      },
      animation: {
        "fade-in-up": "fade-in-up 0.8s ease-out forwards",
        "shimmer": "shimmer 2s infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite"
      },
    },
  },
  plugins: [],
}
