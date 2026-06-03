export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy:    "#0B3D5C",
        teal:    "#2EA6A6",
        gold:    "#E0A458",
        success: "#3BA776",
        warn:    "#D9774E",
        ink:     "#1A2530",
        muted:   "#5A6573",
        line:    "#E8EBEF",
        mist:    "#F7F8FA",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16,40,64,.04), 0 4px 16px rgba(16,40,64,.06)",
        lift: "0 6px 16px rgba(16,40,64,.08), 0 18px 40px rgba(16,40,64,.10)",
      },
    },
  },
  plugins: [],
};
