/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {

      colors: {

        primary: "#7c3aed",     // Luxury Purple
        primaryHover: "#6d28d9",

        background: "#ffffff",
        section: "#f8f8f8",

        textPrimary: "#1f2937",
        textSecondary: "#6b7280",

        footer: "#0f172a"
      },

      fontFamily: {
        heading: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Inter", "sans-serif"]
      }

    },
  },
  plugins: [],
}