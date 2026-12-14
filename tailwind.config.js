/** Ported 1:1 from the inline `tailwind.config` the PHP header used with the CDN build. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter Variable', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Outfit Variable', 'Inter Variable', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
        },
        ember: {
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
        },
        ink: {
          600: '#2b3040',
          700: '#1e222d',
          800: '#14171f',
          900: '#0d0f14',
        },
        cream: '#fffaf4',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,0.04), 0 10px 26px -14px rgba(15,23,42,0.14)',
        'card-hover': '0 1px 2px rgba(15,23,42,0.05), 0 28px 52px -20px rgba(234,88,12,0.30)',
        glow: '0 0 0 1px rgba(249,115,22,0.14), 0 18px 45px -14px rgba(249,115,22,0.38)',
        'glow-lg': '0 32px 74px -22px rgba(234,88,12,0.48)',
        'inner-light': 'inset 0 1px 0 rgba(255,255,255,0.65)',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-out both',
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.22,0.61,0.36,1) both',
        'fade-down': 'fadeDown 0.8s cubic-bezier(0.22,0.61,0.36,1) both',
        'scale-in': 'scaleIn 0.6s cubic-bezier(0.22,0.61,0.36,1) both',
        'slide-up': 'slideUp 0.7s ease-out both',
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 11s ease-in-out infinite',
        blob: 'blob 20s ease-in-out infinite',
        shimmer: 'shimmer 2.6s linear infinite',
        'gradient-x': 'gradientX 7s ease infinite',
        'pulse-ring': 'pulseRing 2.6s cubic-bezier(0.4,0,0.6,1) infinite',
        'nudge-x': 'nudgeX 1.6s ease-in-out infinite',
        'spin-slow': 'spin 16s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeDown: {
          '0%': { opacity: '0', transform: 'translateY(-18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(26px, -32px) scale(1.08)' },
          '66%': { transform: 'translate(-22px, 18px) scale(0.94)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '70%': { transform: 'scale(1.7)', opacity: '0' },
          '100%': { transform: 'scale(1.7)', opacity: '0' },
        },
        nudgeX: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(4px)' },
        },
      },
    },
  },
  plugins: [],
};
