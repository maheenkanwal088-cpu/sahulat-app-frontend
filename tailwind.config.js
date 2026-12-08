/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Sea-glass teal (primary), marigold (accent), hibiscus (alerts), deep-sea ink (text)
        brand: { DEFAULT: "#0B7A75", deep: "#06424B", soft: "#D8F1EE", glow: "#2DD4BF" },
        gold: { DEFAULT: "#FFB21E", soft: "#FFF1CF", deep: "#E08A00" },
        coral: { DEFAULT: "#FF5A7A", soft: "#FFE4EA", deep: "#C93556" },
        ink: "#0A1F2E",
        paper: "#EEF5F4",
      },
      fontFamily: {
        display: ["Unbounded", "sans-serif"],
        body: ['"Albert Sans"', "sans-serif"],
        urdu: ['"Aref Ruqaa"', "serif"],
      },
      boxShadow: {
        glow: "0 16px 36px -14px rgba(11,122,117,0.6)",
        gold: "0 16px 36px -14px rgba(255,178,30,0.75)",
        coral: "0 16px 36px -14px rgba(255,90,122,0.6)",
        soft: "0 10px 40px -18px rgba(6,66,75,0.35)",
        lift: "0 30px 60px -26px rgba(6,66,75,0.5)",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        drift: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(24px,-16px) scale(1.06)" },
        },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        spinSlowReverse: { to: { transform: "rotate(-360deg)" } },
        marquee: { to: { transform: "translateX(-50%)" } },
        shimmer: { to: { transform: "translateX(100%)" } },
        gradientShift: { "0%,100%": { backgroundPosition: "0% 50%" }, "50%": { backgroundPosition: "100% 50%" } },
        pulseRing: {
          "0%": { boxShadow: "0 0 0 0 rgba(255,178,30,0.55)" },
          "70%": { boxShadow: "0 0 0 14px rgba(255,178,30,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(255,178,30,0)" },
        },
        rise: { from: { opacity: 0, transform: "translateY(12px)" }, to: { opacity: 1, transform: "none" } },
        ping2: { "75%,100%": { transform: "scale(2.2)", opacity: 0 } },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        drift: "drift 12s ease-in-out infinite",
        "spin-slow": "spinSlow 70s linear infinite",
        "spin-slow-reverse": "spinSlowReverse 90s linear infinite",
        marquee: "marquee 38s linear infinite",
        gradient: "gradientShift 10s ease infinite",
        "pulse-ring": "pulseRing 2s infinite",
        rise: "rise 0.45s cubic-bezier(0.2,0.7,0.2,1) both",
        ping2: "ping2 1.6s cubic-bezier(0,0,0.2,1) infinite",
      },
    },
  },
  plugins: [],
};
