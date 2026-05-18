module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        grotesk: ['Inter', 'ui-sans-serif', 'system-ui'],
        serif: ['Georgia', 'ui-serif', 'serif'],
      },
      colors: {
        offwhite: '#efece3',
        chrome: '#c6c8cc',
        deepblue: '#07101f',
        neonred: '#ff1d3e',
      },
      boxShadow: {
        glow: '0 0 80px rgba(255,29,62,0.12)',
      },
      backgroundImage: {
        'grain': 'radial-gradient(circle at 50% -20%, rgba(255,255,255,0.04), transparent 20%), radial-gradient(circle at 20% 80%, rgba(255,255,255,0.03), transparent 15%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseSlow: 'pulse 5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
