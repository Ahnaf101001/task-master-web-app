/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Barlow', 'system-ui', 'sans-serif'],
                display: ['"Barlow Condensed"', 'Barlow', 'system-ui', 'sans-serif'],
            },
            boxShadow: { glow: '0 0 40px rgb(45 212 191 / 0.25)' },
            keyframes: {
                burst: {
                    '0%': { opacity: 0, transform: 'translateY(24px) scale(0.85)' },
                    '15%, 70%': { opacity: 1, transform: 'translateY(0) scale(1)' },
                    '100%': { opacity: 0, transform: 'translateY(-40px) scale(1)' },
                },
                pop: { from: { opacity: 0, transform: 'scale(0.95)' } },
                levelup: {
                    '0%': { transform: 'scale(0) rotate(-90deg)' },
                    '70%': { transform: 'scale(1.15) rotate(6deg)' },
                    '100%': { transform: 'scale(1) rotate(0)' },
                },
            },
            animation: {
                burst: 'burst 1.5s ease-out both',
                pop: 'pop 0.18s ease-out',
                levelup: 'levelup 0.6s ease-out',
            },
        },
    },
};
