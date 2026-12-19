module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F172A",
        char: "#1A1A1A",
        obsidian: "#141416",
        panel: "#1C1A17",
        amberbrand: { DEFAULT: "#F59E0B", light: "#FBBF24", soft: "#FACC15" },
        sky: { DEFAULT: "#0EA5E9", deep: "#0284C7" },
        sun: "#FACC15",
        tot: "#E60000",
      },
      fontFamily: {
        head: ["var(--f-head)", "sans-serif"],
        body: ["var(--f-body)", "sans-serif"],
        serif: ["var(--f-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
