/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        device: "0 18px 40px -12px rgba(0, 0, 0, 0.45)",
      },
      colors: {
        page: "#f8f9fb",
        card: "#ffffff",
        raised: "#eef1f5",
        line: "rgba(0, 31, 63, 0.12)",
        ink: "#001f3f",
        soft: "#43505f",
        muted: "#5f6b7a",
        // Same blue as the pins on the maps in the project screenshots
        pin: "#2a6cb0",
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
