/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./services/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                heading: ['Cinzel', 'serif'],
                body: ['Manrope', 'sans-serif'],
            },
            colors: {
                brand: {
                    dark: '#0a0a0f',
                    surface: '#12121a',
                    highlight: '#4fb7b3',
                }
            }
        },
    },
    plugins: [],
}
