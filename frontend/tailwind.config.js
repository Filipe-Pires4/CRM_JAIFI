/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Status colors
        'status-novo': '#3B82F6',
        'status-aquecimento': '#F59E0B',
        'status-qualificado': '#8B5CF6',
        'status-convertido': '#10B981',
        'status-perdido': '#EF4444',
        // Temperatura colors
        'temp-quente': '#EF4444',
        'temp-morno': '#F59E0B',
        'temp-frio': '#3B82F6',
      },
    },
  },
  plugins: [],
}
