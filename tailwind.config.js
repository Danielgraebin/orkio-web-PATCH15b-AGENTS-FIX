/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        orkio: {
          950: '#0B1220',
          900: '#0F172A',
          800: '#111827',
          700: '#1F2937',
          600: '#374151',
          500: '#6B7280',
          300: '#D1D5DB',
          200: '#E5E7EB',
          100: '#F3F4F6',
          purple: '#6D28D9',
          purple2: '#8B5CF6',
          cyan: '#38BDF8',
          green: '#22C55E',
          amber: '#F59E0B',
          red: '#EF4444'
        }
      }
    },
  },
  plugins: [],
}
