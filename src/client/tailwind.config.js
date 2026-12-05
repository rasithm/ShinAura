/** Tokens mirror root DESIGN.md. Change values there first, then here. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: '#6B1E2E',
        gold: '#B8864B',
        ink: '#3A2A22',
        muted: '#7A6A60',
        cream: '#F7EFE6',
        white: '#FFFFFF',
        green: '#1F4D3A',
        border: '#E6D8CC',
        danger: '#A4262C',
        tint: '#F4F1EE',
      },
      fontFamily: {
        heading: ['"Cormorant Garamond Variable"', 'Georgia', 'serif'],
        body: ['Montserrat Variable', 'Arial', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      borderRadius: { card: '12px', input: '8px', pill: '999px' },
      boxShadow: {
        card: '0 4px 14px rgba(58,42,34,0.08)',
        'card-hover': '0 14px 28px rgba(107,30,46,0.14)',
        sheet: '0 18px 40px rgba(0,0,0,0.12)',
      },
      backgroundImage: { silk: "url('/brand/silk-bg.jpg')" },
    },
  },
  plugins: [],
};
