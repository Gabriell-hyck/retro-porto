import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        retro: {
          brown: '#7B3F00',
          green: '#306230',
          darkgreen: '#0F380F',
          lightgreen: '#8BAC0F',
          beige: '#F5F0E8',
          cream: '#E8DCC8',
          darkpurple: '#1A1A2E',
          neonblue: '#4A90D9',
          neonpink: '#FF6B6B',
          neonyellow: '#FFD93D',
          neonorange: '#FF6B35',
          retroblue: '#4A90D9',
          red: '#EF4444',
          amber: '#F59E0B',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        pixel: '2px',
      },
      fontFamily: {
        pixel: ['var(--font-pixel)', 'monospace'],
        retro: ['var(--font-retro)', 'monospace'],
        mono: ['monospace'],
      },
      fontSize: {
        'pixel-xs': ['0.625rem', { lineHeight: '1rem' }],
        'pixel-sm': ['0.75rem', { lineHeight: '1.25rem' }],
        'pixel-base': ['0.875rem', { lineHeight: '1.5rem' }],
        'pixel-lg': ['1rem', { lineHeight: '1.75rem' }],
        'pixel-xl': ['1.25rem', { lineHeight: '2rem' }],
        'pixel-2xl': ['1.5rem', { lineHeight: '2.25rem' }],
        'pixel-3xl': ['2rem', { lineHeight: '2.5rem' }],
        'pixel-4xl': ['2.5rem', { lineHeight: '3rem' }],
      },
      boxShadow: {
        pixel: '4px 4px 0px 0px hsl(var(--pixel-shadow))',
        'pixel-sm': '2px 2px 0px 0px hsl(var(--pixel-shadow))',
        'pixel-lg': '6px 6px 0px 0px hsl(var(--pixel-shadow))',
        'pixel-xl': '8px 8px 0px 0px hsl(var(--pixel-shadow))',
        'pixel-inset': 'inset 4px 4px 0px 0px hsl(var(--pixel-shadow))',
        'pixel-neon': '0px 0px 10px hsl(var(--primary)), 0px 0px 20px hsl(var(--primary))',
      },
      borderWidth: {
        '3': '3px',
        '6': '6px',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'pixel-bounce': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        'pixel-jump': {
          '0%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-10px) scale(1.05)' },
          '100%': { transform: 'translateY(0) scale(1)' },
        },
        'pixel-fade-in': {
          '0%': { opacity: '0', transform: 'scale(0.9) translateY(10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'pixel-glitch': {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'pixel-bounce': 'pixel-bounce 0.5s ease-in-out',
        'pixel-jump': 'pixel-jump 0.3s ease-in-out',
        'pixel-fade-in': 'pixel-fade-in 0.3s ease-out',
        'pixel-glitch': 'pixel-glitch 0.2s ease-in-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;