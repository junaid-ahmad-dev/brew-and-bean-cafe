/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        cream: "#F7F2EA",
        oatmeal: "#EFE6DA",
        espresso: "#4B3023",
        coffee: "#6B442D",
        caramel: "#B87945",
        ink: "#251D19",
        sage: "#61735E",
        rosewood: "#8C4E43"
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        sans: ["Manrope", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 45px rgba(74, 48, 35, 0.12)",
        lift: "0 24px 70px rgba(37, 29, 25, 0.16)"
      }
    }
  },
  plugins: []
};
