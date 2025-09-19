/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/_layout.tsx", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
   theme: {
    extend: {
      colors: {
        primary: '#8257E5',          // Roxo principal Rocketseat
        primaryDark: '#633BBC',      // Roxo escuro para hover/press
        primaryLight: '#996DFF',     // Roxo claro
        background: '#FFFFFF',       // Fundo branco
        textMain: '#1A1A1A',         // Texto escuro principal
        textSecondary: '#4A4A4A',    // Texto secundário cinza
        border: '#E1E1E6',           // Borda/divisor clara
        footer: '#F8F8FC',           // Fundo do footer fixo
        backgroundMuted: '#F4F0FF',  // Fundo suave, para seções
        danger: '#E83F5B',           // Vermelho para erros/alertas
      },
    },
  },
  plugins: [],
}