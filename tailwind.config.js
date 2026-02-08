export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#030712', // Richer, darker background (Gray 950)
        secondary: '#0f172a', // Slightly lighter for cards (Slate 900)
        tertiary: '#1e293b', // Borders/Accents (Slate 800)
        accent: '#8b5cf6', // Electric Violet
        'accent-hover': '#7c3aed',
        'accent-cyan': '#06b6d4', // Cyan for gradients
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Cal Sans', 'Inter', 'sans-serif'], // Added for headings if desired later
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to right bottom, rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.1))',
      },
    },
  },
  plugins: [],
}
