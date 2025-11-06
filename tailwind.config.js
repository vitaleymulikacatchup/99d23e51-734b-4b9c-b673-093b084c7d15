/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0a0f1c',
        'brand-navy': '#1a2332',
        'brand-blue': '#2563eb',
        'brand-light-blue': '#60a5fa',
        'brand-cyan': '#06b6d4',
        'brand-purple': '#8b5cf6',
        'brand-gradient-start': '#1e3a8a',
        'brand-gradient-end': '#3b82f6'
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.3) 0%, rgba(10, 15, 28, 0.8) 50%, rgba(10, 15, 28, 1) 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)'
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif']
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      }
    }
  },
  plugins: []
}