/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Space Grotesk", "DM Sans", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
      colors: {
        cream: "#FFFDF5",
        ink: "#000000",
        brand: {
          yellow: "#FFDE59",
          coral: "#FF6B6B",
          mint: "#7BF1A8",
          orange: "#FF9F45",
          purple: "#B8A9FF",
          blue: "#6EC1FF",
          pink: "#FF82AC",
        },
      },
      boxShadow: {
        brutal: "6px 6px 0px 0px #000",
        "brutal-lg": "8px 8px 0px 0px #000",
        "brutal-sm": "4px 4px 0px 0px #000",
      },
      borderWidth: {
        3: "3px",
      },
    },
  },
  plugins: [],
}

