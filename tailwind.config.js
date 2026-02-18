/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    light: '#e0f2fe', // Sky 100
                    DEFAULT: '#0ea5e9', // Sky 500
                    dark: '#0369a1', // Sky 700
                },
                secondary: {
                    light: '#fde68a', // Amber 200
                    DEFAULT: '#d97706', // Amber 600
                    dark: '#92400e', // Amber 800
                },
                gold: {
                    light: '#fbf5e6',
                    DEFAULT: '#cbb26a',
                    dark: '#a68b3d'
                },
                medical: {
                    blue: '#1e3a8a', // Dark Blue
                    clean: '#f8fafc', // Slate 50
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            },
        },
    },
    plugins: [],
}
