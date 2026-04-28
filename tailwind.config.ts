import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#17392F",
        secondary: "#000000",
        accent: {
          DEFAULT: "#EF8943",
          hover: "#F0711B"
        },
        mint: "#80BAA5",
        emerald: "#00774B",
        deep: "#001A00",
        muted: "#ADADAD"
      },
      fontFamily: {
        display: ["var(--font-montserrat)", "Montserrat", "system-ui", "sans-serif"],
        body: ["var(--font-roboto)", "Roboto", "system-ui", "sans-serif"]
      },
      boxShadow: {
        "glow-orange": "0 0 29px 0 #EF8943",
        "glow-orange-strong": "0 0 40px 4px #EF8943",
        "glow-green": "0 0 10px 0 #00774B",
        "glow-green-strong": "0 0 28px 4px #00774B"
      },
      backgroundImage: {
        "hero-vignette":
          "radial-gradient(ellipse at center, rgba(0,0,0,0) 0%, rgba(0,10,5,0.55) 60%, rgba(0,0,0,0.95) 100%)",
        "section-green":
          "linear-gradient(180deg, #001A00 0%, #17392F 50%, #001A00 100%)",
        "orbit":
          "radial-gradient(circle at 50% 50%, rgba(0,119,75,0.25) 0%, rgba(0,26,0,0) 60%)"
      },
      keyframes: {
        bounceDown: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" }
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" }
        }
      },
      animation: {
        bounceDown: "bounceDown 1.6s ease-in-out infinite",
        fadeUp: "fadeUp 0.7s ease-out both",
        spinSlow: "spinSlow 60s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
