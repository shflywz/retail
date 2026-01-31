import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/**/*.js',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#1877F2',
                },
                background: '#F5F7FA',
                surface: '#FFFFFF',
                text: {
                    primary: '#111827',
                    secondary: '#6B7280',
                },
            },
            borderRadius: {
                xl: '14px',
                '2xl': '18px',
            },
            boxShadow: {
                ios: '0 12px 32px rgba(0,0,0,0.08)',
                iosSoft: '0 6px 16px rgba(0,0,0,0.05)',
            },
        },
    },
    plugins: [],
};
