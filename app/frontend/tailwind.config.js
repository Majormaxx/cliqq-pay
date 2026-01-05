/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dark Mode Base
        'dark-bg': '#0B0E11',
        'dark-surface': '#1A1D23',
        'dark-card': '#262B33',
        
        // Light Mode Base
        'light-bg': '#F8F9FA',
        'light-surface': '#FFFFFF',
        'light-card': '#F0F3F7',
        
        // Neon Accents (PRD)
        'neon-cyan': '#00D4FF',
        'neon-mint': '#00FF88',
        'neon-gold': '#FFB800',
        'neon-coral': '#FF4D4D',
        'neon-violet': '#D946EF',
        
        // Pro Accents (PRD Light)
        'pro-blue': '#0066CC',
        'pro-emerald': '#10B981',
        'pro-amber': '#F59E0B',
        'pro-red': '#EF4444',
        'pro-purple': '#8B5CF6',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-neon': 'pulseNeon 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shatter': 'shatter 0.5s ease-out forwards',
        'wheel-spin': 'wheelSpin 8s cubic-bezier(0.15, 0, 0.15, 1) forwards',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        pulseNeon: {
          '0%, 100%': { opacity: '1', filter: 'drop-shadow(0 0 5px #00D4FF)' },
          '50%': { opacity: '0.8', filter: 'drop-shadow(0 0 15px #00D4FF)' },
        },
        shatter: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(1.2) translateY(-20px)', opacity: '0', filter: 'blur(10px)' },
        },
        wheelSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(3600deg)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backgroundImage: {
        'glass-dark': 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
        'glass-light': 'linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.4))',
        'neon-gradient': 'linear-gradient(135deg, #00D4FF 0%, #D946EF 100%)',
      },
    },
  },
  plugins: [],
}