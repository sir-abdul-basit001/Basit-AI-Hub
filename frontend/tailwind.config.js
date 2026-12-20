export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#06111B",
        navy: "#091B29",
        panel: "#102738",
        "panel-light": "#163448",
        line: "#244354",
        electric: "#38BDF8",
        cyan: "#55E6D0",
        mint: "#7CEBD0",
        muted: "#91AAB8",
        ocean: "#123E52",
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0, 10, 20, 0.24)",
        glow: "0 0 28px rgba(85, 230, 208, 0.12)",
      },
      backgroundImage: {
        "ocean-gradient":
          "linear-gradient(135deg, #06111B 0%, #0A2636 50%, #102738 100%)",
        "mint-gradient": "linear-gradient(120deg, #55E6D0, #38BDF8)",
      },
    },
  },
  plugins: [],
}
