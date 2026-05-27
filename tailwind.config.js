/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            "code::before": {
              content: '""',
            },
            "code::after": {
              content: '""',
            },
            code: {
              backgroundColor: "#f3f4f6", // Light gray for inline code
              padding: "2px 4px",
              borderRadius: "4px",
              fontWeight: "400",
              color: "#4f46e5", // Indigo text for inline code
            },
            pre: {
              backgroundColor: "#1e293b !important", // Dark slate background for blocks
              color: "#f8fafc !important", // White text for blocks
              borderRadius: "0.75rem",
              padding: "1.25rem",
            },
          },
        },
      },
    },
  },
  plugins: [require("daisyui"), require("@tailwindcss/typography")],
  daisyui: {
    themes: [
      {
        light: {
          primary: "#4f46e5",
          "primary-focus": "#4338ca",
          "primary-content": "#ffffff",
          secondary: "#818cf8",
          accent: "#c7d2fe",
          "base-100": "#ffffff",
        },
      },
    ],
  },
};
