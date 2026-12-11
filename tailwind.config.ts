import type { Config } from "tailwindcss"
import typography from '@tailwindcss/typography'

const config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx,mdx}',
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx,mdx}',
    './src/**/*.{ts,tsx,mdx}',
  ],
  prefix: "",
  theme: {
  	container: {
  		center: true,
  		padding: '2rem',
  		screens: {
  			'2xl': '1400px'
  		}
  	},
  	extend: {
  		fontFamily: {
  			tight: ['var(--font-inter-tight)', 'system-ui', 'sans-serif'],
  			inter: ['var(--font-inter)', 'system-ui', 'sans-serif'],
  			instrument: ['var(--font-instrument)', 'system-ui', 'sans-serif'],
  			jet: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
  			plex: ['var(--font-plex)', 'system-ui', 'sans-serif'],
  			plexmono: ['var(--font-plex-mono)', 'ui-monospace', 'monospace'],
  		},
  		// borderRadius: {
  		// 	lg: 'var(--radius)',
  		// 	md: 'calc(var(--radius) - 2px)',
  		// 	sm: 'calc(var(--radius) - 4px)'
  		// },
  		// colors: {
  		// 	background: 'hsl(var(--background))',
  		// 	foreground: 'hsl(var(--foreground))',
  		// 	card: {
  		// 		DEFAULT: 'hsl(var(--card))',
  		// 		foreground: 'hsl(var(--card-foreground))'
  		// 	},
  		// 	popover: {
  		// 		DEFAULT: 'hsl(var(--popover))',
  		// 		foreground: 'hsl(var(--popover-foreground))'
  		// 	},
  		// 	primary: {
  		// 		DEFAULT: 'hsl(var(--primary))',
  		// 		foreground: 'hsl(var(--primary-foreground))'
  		// 	},
  		// 	secondary: {
  		// 		DEFAULT: 'hsl(var(--secondary))',
  		// 		foreground: 'hsl(var(--secondary-foreground))'
  		// 	},
  		// 	muted: {
  		// 		DEFAULT: 'hsl(var(--muted))',
  		// 		foreground: 'hsl(var(--muted-foreground))'
  		// 	},
  		// 	accent: {
  		// 		DEFAULT: 'hsl(var(--accent))',
  		// 		foreground: 'hsl(var(--accent-foreground))'
  		// 	},
  		// 	destructive: {
  		// 		DEFAULT: 'hsl(var(--destructive))',
  		// 		foreground: 'hsl(var(--destructive-foreground))'
  		// 	},
  		// 	border: 'hsl(var(--border))',
  		// 	input: 'hsl(var(--input))',
  		// 	ring: 'hsl(var(--ring))',
  		// 	chart: {
  		// 		'1': 'hsl(var(--chart-1))',
  		// 		'2': 'hsl(var(--chart-2))',
  		// 		'3': 'hsl(var(--chart-3))',
  		// 		'4': 'hsl(var(--chart-4))',
  		// 		'5': 'hsl(var(--chart-5))'
  		// 	}
  		// }
  	}
  },
  plugins: [
    typography, // this is where prose comes in 
      require("tailwindcss-animate")
],
} satisfies Config

export default config