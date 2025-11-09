/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#FFF4E6',
          100: '#FFE8CC',
          200: '#FFD199',
          300: '#FFBA66',
          400: '#FFA333',
          500: '#FF6B35',
          600: '#F7931E',
          700: '#E67E22',
          800: '#D35400',
          900: '#A04000',
        },
        royal: {
          50: '#E8EAF6',
          100: '#C5CAE9',
          200: '#9FA8DA',
          300: '#7986CB',
          400: '#5C6BC0',
          500: '#1B365D',
          600: '#162B4D',
          700: '#11203D',
          800: '#0C152D',
          900: '#070A1D',
        },
        gold: {
          50: '#FFFEF0',
          100: '#FFFCDB',
          200: '#FFF9B8',
          300: '#FFF594',
          400: '#FFF271',
          500: '#D4AF37',
          600: '#C19A2E',
          700: '#A08426',
          800: '#80691D',
          900: '#604F15',
        },
        purple: {
          50: '#F3E5F5',
          100: '#E1BEE7',
          200: '#CE93D8',
          300: '#BA68C8',
          400: '#AB47BC',
          500: '#4A148C',
          600: '#3C1070',
          700: '#2E0C54',
          800: '#200838',
          900: '#12041C',
        }
      },
      fontFamily: {
        'grotesk': ['var(--font-space-grotesk)', 'sans-serif'],
        'devanagari': ['Noto Sans Devanagari', 'sans-serif'],
        'cinzel': ['Cinzel', 'serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.6s ease-out',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #FF6B35, 0 0 10px #FF6B35' },
          '100%': { boxShadow: '0 0 20px #FF6B35, 0 0 30px #FF6B35, 0 0 40px #FF6B35' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(255, 107, 53, 0.5)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(255, 107, 53, 0.8)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'ramayana-pattern': "url('/patterns/paisley.svg')",
      },
    },
  },
  plugins: [],
}
