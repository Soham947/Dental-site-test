/**
 * Srinidhi Dental Clinic — Tailwind CSS Theme Configuration
 * Extends default Tailwind theme with brand color palette, editorial typography,
 * custom animation timings, and organic morphing keyframes.
 */
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        peach: {
          50: '#FFF9F5',
          100: '#FFF2EA',
          200: '#FEDCCD',
          300: '#FDC4AD',
          400: '#F99F7A',
          500: '#F4794C',
          600: '#E05D2D',
        },
        terracotta: {
          DEFAULT: '#E0533C',
          hover: '#C7422C',
          light: '#F8836F',
          accent: '#E76F51',
        },
        warmwhite: '#FFFDFB',
        slatewarm: {
          700: '#4A3B34',
          800: '#2D221E',
          900: '#1A1310',
        },
        practoblue: '#28328C',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        editorial: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
      },
      animation: {
        'float-slow': 'float 7s ease-in-out infinite',
        'float-delayed': 'float 9s ease-in-out 2s infinite',
        'morph': 'morph 12s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        morph: {
          '0%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '35% 65% 65% 35% / 50% 60% 40% 50%' },
          '100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
        },
      },
    },
  },
};
