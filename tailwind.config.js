/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#D4AF37',      // Gold (Brand highlight)
        secondary: '#111111',    // Deep Black (Background / Navbar)
        bgLight: '#F5F5F5',      // Light background
        textDark: '#333333',     // Body text color
        accent: '#777777',       // Muted grey for borders / captions
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        scroll: 'scroll 40s linear infinite',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),       // For better form inputs
    require('@tailwindcss/typography'),  // For rich content styling
    require('@tailwindcss/aspect-ratio') // For responsive iframes/images
  ],
}
