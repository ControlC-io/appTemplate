/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Brand: Baatz blue (fills stay navy in both themes for contrast)
        primary: "#0057A4",
        "primary-hover": "#00457F",
        "primary-muted": "#DCEBF8",
        "primary-dark": "#A8CDEC",
        "primary-hover-dark": "#3D8FD6",
        "primary-muted-dark": "#073562",

        // Brand accent: Baatz gold
        secondary: "#F2A600",
        "secondary-hover": "#D98200",
        "secondary-muted": "#FFF4DC",
        "secondary-dark": "#E0C388",
        "secondary-hover-dark": "#F2A600",
        "secondary-muted-dark": "#241800",

        // Backgrounds
        background: "#F7F9FA",
        "background-dark": "#0F1720",
        surface: "#FFFFFF",
        "surface-dark": "#1F2A35",

        // Borders
        border: "#D5DBE0",
        "border-dark": "#3A4855",
        "navbar-border-dark": "#00457F",

        // Navbar
        navbar: "#0057A4",
        "navbar-dark": "#0F1720",

        // Text
        textPrimary: "#0F1720",
        "textPrimary-dark": "#F7F9FA",
        textSecondary: "#55636F",
        "textSecondary-dark": "#8A97A2",

        // Icon surfaces
        "icon-dark": "#3A4855",

        // Contrast on brand fills
        "primary-on-light": "#FFFFFF",
        "primary-on-dark": "#FFFFFF",
        "secondary-on-light": "#241800",
        "secondary-on-dark": "#241800",

        // Status — light
        "status-success": "#1B8A4B",
        "status-success-bg": "#E6F4EB",
        "status-error": "#C3352B",
        "status-error-bg": "#FBE9E7",
        "status-warning": "#B87700",
        "status-warning-bg": "#FFF4DC",

        // Status — dark
        "status-success-dark": "#4ADE80",
        "status-success-bg-dark": "rgba(27,138,75,0.22)",
        "status-error-dark": "#F28B82",
        "status-error-bg-dark": "rgba(195,53,43,0.22)",
        "status-warning-dark": "#E0C388",
        "status-warning-bg-dark": "rgba(242,166,0,0.18)",
      },
      borderRadius: {
        lg: "10px",
        xl: "14px",
      },
      fontFamily: {
        sans: [
          "Barlow",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "\"Segoe UI\"",
          "sans-serif",
        ],
        display: [
          "\"Barlow Condensed\"",
          "Barlow",
          "system-ui",
          "sans-serif",
        ],
      },
      fontSize: {
        sm: ["0.9375rem", { lineHeight: "1.4" }],
        base: ["1.125rem", { lineHeight: "1.4" }],
        lg: ["1.375rem", { lineHeight: "1.3" }],
        xl: ["1.5rem", { lineHeight: "1.25" }],
        "2xl": ["1.875rem", { lineHeight: "1.2" }],
        display: ["2.75rem", { lineHeight: "1.05", letterSpacing: "0.04em", fontWeight: "700" }],
      },
      minHeight: {
        touch: "4rem",
        "touch-lg": "4.5rem",
        "touch-xl": "5rem",
      },
      spacing: {
        touch: "1.25rem",
        "touch-y": "1rem",
      },
    },
  },
  plugins: [],
}
