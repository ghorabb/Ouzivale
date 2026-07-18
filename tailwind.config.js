/** @type {import('tailwindcss').Config} */
//eslint-disable-next-line
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      sans: "Roboto Mono, monoscape",
      secondary: ['"IM Fell DW Pica"', "serif"],
    },
    extend: {
      height: {
        screen: "100dvh",
      },
      colors: {
        lightBeige: "#F5F2EB", // Light Beige / Off-White background color
        Beige: "#E8E3D9", // optional: darker beige for navbar
        mainColor: "#1A2B16",
        darkRed: "#31492B",
      },
    },
  },
  plugins: [],
};
