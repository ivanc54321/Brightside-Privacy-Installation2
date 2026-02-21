/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0A0A14', // Deep Void
                primary: '#0A0A14',
                accent: '#39FF14',    // Neon Green
                ghost: '#F0EFF4',     // Off-white
                graphite: '#18181B',
            },
            fontFamily: {
                sans: ['Sora', 'sans-serif'],
                drama: ['Instrument Serif', 'serif'],
                mono: ['Fira Code', 'monospace'],
            },
            borderRadius: {
                'large': '2rem',
                'extra': '3rem',
            }
        },
    },
    plugins: [],
}
