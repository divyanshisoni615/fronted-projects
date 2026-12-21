
/** @type {import('tailwindcss').Config} */

module.exports = {
    content: [
        "./index.html",
        "./js/**/*.js"
    ],

    theme: {
        extend: {
            colors: {
                brand: {
                    400: "#60A5FA",
                    500: "#3B82F6",
                    600: "#2563EB"
                },

                dark: {
                    bg: "#080D18",
                    card: "#111C30"
                }
            }
        },
    },

    plugins: [],
}
