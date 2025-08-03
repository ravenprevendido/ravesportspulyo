
module.exports = {
    content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
    theme: {
        extend: {
            keyframes: {
                scrollTech: {
                    '0%': { transform: 'translateY(0)' },
                    '100%': { transform: 'translateY(-50%)' },
                },
            },
            animation: {
                scrollTech: 'scrollTech 10s ease-in-out infinite alternate',
            },
        },
    },
    plugins: [],
}