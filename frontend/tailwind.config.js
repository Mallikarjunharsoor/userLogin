/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#f8fafc",
        card: "#ffffff",
        accent: "#3b82f6",
        ink: "#0f172a",
        muted: "#64748b"
      },
      boxShadow: {
        soft: "0 12px 30px -16px rgba(15, 23, 42, 0.28)"
      }
    }
  },
  plugins: []
};
