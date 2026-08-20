/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#080D1A',
        surface: {
          DEFAULT: '#0D1424',
          light: '#111A2E',
          card: 'rgba(17, 26, 46, 0.75)',
        },
        accent: {
          blue: '#3B82F6',
          indigo: '#60A5FA',
          cyan: '#60A5FA',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(59, 130, 246, 0.22)',
        'glow-blue-sm': '0 0 12px rgba(59, 130, 246, 0.16)',
        'glow-indigo': '0 0 20px rgba(99, 102, 241, 0.22)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
