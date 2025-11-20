/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // ARGHYA Brand Colors - Flattened for direct Tailwind utility classes
        'brand-navy': '#0A1727',      // Deep Navy Blue - Headers, Text
        'brand-orange': '#F47D31',    // Vibrant Orange - CTA Buttons, Accent
        'brand-purple': '#6F1F70',    // Deep Purple - Secondary Actions
        'brand-cream': '#E7D9AE',     // Warm Cream - Backgrounds, Cards
        'brand-gold': '#EEBA67', 
        'brand-teal': '#132232',      // Teal - Highlights, Badges
        
        // Primary color palette (Orange as primary)
        primary: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#F47D31',  // Main Orange
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        
        // Secondary color palette (Purple as secondary)
        secondary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#6F1F70',  // Main Purple
          600: '#5a1959',
          700: '#4c1349',
          800: '#3e0f3a',
          900: '#2e0b2b',
        },
        
        // Accent color (Navy)
        accent: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#0A1727',  // Main Navy
          600: '#080f1a',
          700: '#060b13',
          800: '#04070d',
          900: '#020406',
        },
        
        // Neutral colors (Cream & Light tones)
        neutral: {
          50: '#FFFFFF',    // Pure White
          100: '#fafaf9',
          200: '#f5f5f4',
          300: '#E7D9AE',   // Cream
          400: '#d4c5a0',
          500: '#c1b08f',
          600: '#9d8b6f',
          700: '#7a6b54',
          800: '#5c5142',
          900: '#3d3630',
        },
      },
      
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'brand-gradient': 'linear-gradient(135deg, #F47D31 0%, #6F1F70 100%)',
        'light-gradient': 'linear-gradient(135deg, #FFFFFF 0%, #E7D9AE 100%)',
      },
      
      boxShadow: {
        'brand': '0 4px 14px 0 rgba(244, 125, 49, 0.39)',
        'brand-lg': '0 10px 40px 0 rgba(244, 125, 49, 0.35)',
      },
    },
  },
  plugins: [],
}
