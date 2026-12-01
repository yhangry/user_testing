/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './shared/**/*.{js,jsx}',
        './prototypes/**/*.{html,js,jsx}',
    ],
    theme: {
        screens: {
            // Match Bootstrap breakpoints used in the app
            sm: '576px',
            md: '768px',
            lg: '1200px', // Bootstrap lg - when desktop header shows
            xl: '1400px',
            '2xl': '1536px',
        },
        extend: {
            spacing: {
                '1/2': '50%',
                '1/3': '33.333333%',
                '2/3': '66.666667%',
                '1/4': '25%',
                '2/4': '50%',
                '3/4': '75%',
                '1/5': '20%',
                '2/5': '40%',
                '3/5': '60%',
                '4/5': '80%',
                '1/6': '16.666667%',
                '2/6': '33.333333%',
                '3/6': '50%',
                '4/6': '66.666667%',
                '5/6': '83.333333%',
                '1/12': '8.333333%',
                '2/12': '16.666667%',
                '3/12': '25%',
                '4/12': '33.333333%',
                '5/12': '41.666667%',
                '6/12': '50%',
                '7/12': '58.333333%',
                '8/12': '66.666667%',
                '9/12': '75%',
                '10/12': '83.333333%',
                '11/12': '91.666667%',
            },
            colors: {
                'brand-primary': '#F95738',
                beige: '#E7DDD4',
                'beige-lighter': '#F8F5F2',
                'brand-violet-100': '#F2EFFB',
                'brand-violet-200': '#E5DFF6',
                'brand-violet-300': '#C1B2EA',
                'brand-violet-400': '#A58FE0',
                'brand-violet-650': '#5A35C0',
                'brand-violet-700': '#432790',
                'brand-violet-darker': '#2D1A60',
                'brand-black-lighter': '#33335C',
                'brand-black': '#1d1d35',
                'brand-grey-200': '#E6E9F0',
                'brand-grey-300': '#CED3DB',
                'brand-grey-600': '#646C7A',
                'brand-grey-700': '#40495C',
                'brand-grey-900': '#101828',
                'new-copy': '#586070',
                'brand-beige-200': '#F0EAE5',
                'brand-blue-200': '#E5E5F1',
                'brand-tertiary': '#FFCF00',
            },
            boxShadow: {
                xs: '0px 4px 8px 0px rgba(38, 50, 56, 0.08)',
                'brand-lg':
                    '0px 4px 6px -2px rgba(16, 24, 40, 0.05), 0px 12px 16px -4px rgba(16, 24, 40, 0.1)',
            },
            keyframes: {
                'butler-msg-in': {
                    from: {
                        opacity: '0',
                        transform: 'translateY(10px) scale(0.97)',
                    },
                    to: { opacity: '1', transform: 'translateY(0) scale(1)' },
                },
                'butler-dot': {
                    '0%, 60%, 100%': { opacity: '0.25' },
                    '30%': { opacity: '1' },
                },
                'butler-pulse': {
                    '0%': { boxShadow: '0 0 0 0 rgba(4, 167, 119, 0.5)' },
                    '70%': { boxShadow: '0 0 0 6px rgba(4, 167, 119, 0)' },
                    '100%': { boxShadow: '0 0 0 0 rgba(4, 167, 119, 0)' },
                },
                'butler-twinkle': {
                    '0%, 100%': { opacity: '0.35', transform: 'scale(0.85)' },
                    '50%': { opacity: '1', transform: 'scale(1.1)' },
                },
            },
            animation: {
                'butler-msg-in':
                    'butler-msg-in 260ms cubic-bezier(0.23, 1, 0.32, 1)',
                'butler-dot': 'butler-dot 1.1s ease infinite',
                'butler-pulse': 'butler-pulse 1.6s ease infinite',
                'butler-twinkle': 'butler-twinkle 3.2s ease-in-out infinite',
            },
        },
    },
    plugins: [],
};
