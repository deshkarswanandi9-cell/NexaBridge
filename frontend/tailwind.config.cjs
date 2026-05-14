/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: { 
          DEFAULT: '#0F172A', 
          light: '#1E293B', 
          dark: '#020617',
          accent: '#38BDF8' 
        },
        secondary: { 
          DEFAULT: '#334155', 
          light: '#475569', 
          dark: '#1E293B' 
        },
        accent: { 
          DEFAULT: '#10B981', 
          light: '#34D399', 
          dark: '#059669',
          neon: '#00FFB3'
        },
        warning: { DEFAULT: '#F59E0B', light: '#FBBF24', dark: '#D97706' },
        danger: { DEFAULT: '#EF4444', light: '#F87171', dark: '#B91C1C' },
        surface: { DEFAULT: '#F8FAFC', dark: '#020617' },
        card: { DEFAULT: '#FFFFFF', dark: '#0F172A' },
      },
      fontFamily: { 
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Outfit', 'Inter', 'system-ui', 'sans-serif']
      },
      borderRadius: { 
        card: '16px', 
        btn: '10px', 
        input: '8px',
        xl: '24px'
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(0,0,0,0.05), 0 2px 10px -2px rgba(0,0,0,0.02)',
        glow: '0 0 20px rgba(16,185,129,0.3)',
        'glow-blue': '0 0 20px rgba(56,189,248,0.3)',
        glass: '0 8px 32px 0 rgba(15, 23, 42, 0.08)',
        premium: '0 20px 40px -15px rgba(15, 23, 42, 0.1)'
      },
      backdropBlur: { 
        glass: '12px',
        heavy: '24px' 
      },
      animation: {
        'count-up': 'countUp 2s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-20px)' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
      },
    },
  },
  plugins: [],
};
