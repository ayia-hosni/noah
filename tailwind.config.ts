import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        fantasy: ["Amiri", "serif"],
        arabic: ["Noto Naskh Arabic", "Amiri", "serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          glow: "hsl(var(--primary-glow))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
          glow: "hsl(var(--secondary-glow))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          glow: "hsl(var(--accent-glow))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Fantasy realm colors
        demon: {
          fire: "hsl(var(--demon-fire))",
          ember: "hsl(var(--demon-ember))",
        },
        elven: {
          glow: "hsl(var(--elven-glow))",
          mist: "hsl(var(--elven-mist))",
        },
        human: {
          smoke: "hsl(var(--human-smoke))",
          ash: "hsl(var(--human-ash))",
        },
        void: {
          black: "hsl(var(--void-black))",
        },
        ancient: {
          gold: "hsl(var(--ancient-gold))",
        },
        crimson: {
          300: "#F87171",
          400: "#EF4444",
          500: "#DC143C",
          600: "#B91C1C",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slow-zoom": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.1)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.5", filter: "blur(20px)" },
          "50%": { opacity: "0.8", filter: "blur(30px)" },
        },
        "shake": {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-2px)" },
          "75%": { transform: "translateX(2px)" },
        },
        "typing-cursor": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "ember-rise": {
          "0%": { transform: "translateY(0) scale(1)", opacity: "1" },
          "100%": { transform: "translateY(-100px) scale(0)", opacity: "0" },
        },
        "rune-glow": {
          "0%, 100%": { textShadow: "0 0 10px hsl(180 70% 50% / 0.5)" },
          "50%": { textShadow: "0 0 30px hsl(180 70% 50% / 0.8), 0 0 50px hsl(180 70% 50% / 0.5)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in-up": "fade-in-up 1s ease-out forwards",
        "fade-in": "fade-in 1s ease-out forwards",
        "slow-zoom": "slow-zoom 20s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "shake": "shake 0.5s ease-in-out",
        "typing-cursor": "typing-cursor 1s ease-in-out infinite",
        "ember-rise": "ember-rise 3s ease-out infinite",
        "rune-glow": "rune-glow 2s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-demon": "var(--gradient-demon)",
        "gradient-elven": "var(--gradient-elven)",
        "gradient-human": "var(--gradient-human)",
        "gradient-void": "var(--gradient-void)",
      },
      boxShadow: {
        "demon": "var(--shadow-demon)",
        "elven": "var(--shadow-elven)",
        "human": "var(--shadow-human)",
        "glow-crimson": "var(--glow-crimson)",
        "glow-purple": "var(--glow-purple)",
        "glow-cyan": "var(--glow-cyan)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
