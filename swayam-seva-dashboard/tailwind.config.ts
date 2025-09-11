import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  // This line tells Tailwind to enable dark mode when a "dark" class is found on a parent element.
  darkMode: 'class', 
  theme: {
    extend: {},
  },
  plugins: [],
}
export default config

