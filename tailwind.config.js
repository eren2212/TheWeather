/** @type {import('tailwindcss').Config} */
import COLORS from "./src/theme/color";
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: COLORS.primary,
        secondary: COLORS.secondary,
        tertiary: COLORS.tertiary,
        quaternary: COLORS.quaternary,
        linear1: COLORS.linear1,
        linear2: COLORS.linear2,
        radial1: COLORS.radial1,
        radial2: COLORS.radial2,
      },
      fontFamily: {
        ozel: ["NovaSquare-Regular"],
      },
    },
  },
  plugins: [],
};
