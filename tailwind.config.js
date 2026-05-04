/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blush: "#f7e8e5",
        petal: "#f2d9dd",
        rosewood: "#7f495d",
        berry: "#5b2d40",
        cream: "#fffaf3",
        paper: "#fdf8f0",
        dusk: "#a56c7a",
        plumDust: "#d6c2cf",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "serif"],
        body: ['"Newsreader"', "serif"],
        note: ['"Caveat"', "cursive"],
      },
      boxShadow: {
        polaroid: "0 24px 55px rgba(84, 45, 56, 0.16)",
        soft: "0 16px 40px rgba(127, 73, 93, 0.12)",
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.22), transparent 38%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.18), transparent 28%), linear-gradient(125deg, rgba(255,255,255,0.12), rgba(255,255,255,0))",
      },
      animation: {
        drift: "drift 12s ease-in-out infinite",
        pulseSoft: "pulseSoft 4.5s ease-in-out infinite",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.08)" },
        },
      },
    },
  },
  plugins: [],
};

