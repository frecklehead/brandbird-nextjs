import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '20px',
			screens: {
				'2xl': '1280px'
			}
		},
		extend: {
            colors: {
				border: '#E5E5E5',
				input: '#E5E5E5',
				ring: '#E53935',
				background: '#FFFFFF',
				foreground: '#111111',
                red: {
                    DEFAULT: '#E53935',
                    dark: '#C62828',
                    light: '#FFEBEE',
                },
                ink: '#111111',
                muted: '#555555',
				primary: {
					DEFAULT: '#E53935',
					foreground: '#FFFFFF'
				},
				secondary: {
					DEFAULT: '#FFFFFF',
					foreground: '#E53935'
				},
				destructive: {
					DEFAULT: '#E53935',
					foreground: '#FFFFFF'
				},
				accent: {
					DEFAULT: '#E53935',
					foreground: '#FFFFFF'
				},
				popover: {
					DEFAULT: '#FFFFFF',
					foreground: '#111111'
				},
				card: {
					DEFAULT: '#FFFFFF',
					foreground: '#111111'
				},
                white: '#FFFFFF',
                black: '#111111'
			},
			borderRadius: {
				lg: '16px',
				md: '14px',
				sm: '8px',
                '2xl': '24px',
                '3xl': '32px',
                '4xl': '40px',
			},
            maxWidth: {
                '7xl': '1280px',
            },
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
        'draw-path': {
          to: { strokeDashoffset: '0' }
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        }
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
        'draw-path': 'draw-path 1.5s ease forwards',
        marquee: 'marquee 25s linear infinite'
			}
		}
	},
	plugins: [
		require("tailwindcss-animate"),
		require("@tailwindcss/typography")
	],
} satisfies Config;
