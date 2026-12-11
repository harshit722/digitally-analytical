import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { paper: "#F7F6F2", ink: "#181817", lime: "#D4FF33" }, fontFamily: { sans: ["Arial", "sans-serif"] } } },
  plugins: []
};
export default config;