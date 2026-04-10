import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'mesh-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)',
        'radial-gradient': 'radial-gradient(ellipse at center, rgba(88, 28, 135, 0.15) 0%, rgba(0, 0, 0, 1) 70%)',
      },
      colors: {
        'neon-cyan': '#00f2fe',
        'neon-violet': '#a855f7',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          'from': { boxShadow: '0 0 20px rgba(0, 242, 254, 0.5)' },
          'to': { boxShadow: '0 0 30px rgba(168, 85, 247, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
