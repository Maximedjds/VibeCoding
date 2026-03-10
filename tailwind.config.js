/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                gold: {
                    DEFAULT: '#D7C378',
                    light: '#E8D89A',
                    dark: '#B8A355',
                },
                navy: {
                    DEFAULT: '#1D2228',
                    light: '#2C3440',
                    dark: '#0F1318',
                },
                cream: '#F5F0E8',
            },
            fontFamily: {
                display: ['Cormorant Garamond', 'serif'],
                heading: ['Oswald', 'sans-serif'],
                body: ['Inter', 'sans-serif'],
            },
            backgroundImage: {
                'gold-gradient': 'linear-gradient(135deg, #D7C378 0%, #E8D89A 50%, #B8A355 100%)',
                'navy-gradient': 'linear-gradient(180deg, #1D2228 0%, #0F1318 100%)',
                'hero-gradient': 'radial-gradient(ellipse at top, #2C3440 0%, #1D2228 50%, #0F1318 100%)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'shimmer': 'shimmer 2.5s linear infinite',
                'pulse-gold': 'pulseGold 2s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% center' },
                    '100%': { backgroundPosition: '200% center' },
                },
                pulseGold: {
                    '0%, 100%': { boxShadow: '0 0 0 0 rgba(215, 195, 120, 0.4)' },
                    '50%': { boxShadow: '0 0 0 20px rgba(215, 195, 120, 0)' },
                },
            },
        },
    },
    plugins: [],
}
