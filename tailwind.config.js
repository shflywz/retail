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
    darkMode: ['class', '[data-theme="dark"]'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                /* ============ BRAND CORE ============ */
                brand: {
                    DEFAULT: 'var(--iv-brand-main)',
                    soft: 'var(--iv-brand-soft)',
                    secondary: 'var(--iv-brand-secondary)',
                    accent: 'var(--iv-brand-accent)',
                    muted: 'var(--iv-brand-muted)',
                },

                /* ============ APP BACKGROUND ============ */
                app: {
                    bg: 'var(--iv-bg-app)',
                    surface: 'var(--iv-bg-surface)',
                    muted: 'var(--iv-bg-surface-muted)',
                    alt: 'var(--iv-bg-surface-alt)',
                },

                /* ============ TYPOGRAPHY ============ */
                font: {
                    header: 'var(--iv-text-header)',
                    body: 'var(--iv-text-body)',
                    desc: 'var(--iv-text-description)',
                    placeholder: 'var(--iv-text-placeholder)',
                    inverse: 'var(--iv-text-on-dark)',
                    link: 'var(--iv-text-link)',
                },

                /* ============ ACTION / BUTTON ============ */
                action: {
                    primary: 'var(--iv-action-primary)',
                    primaryHover: 'var(--iv-action-primary-hover)',

                    secondary: 'var(--iv-action-secondary)',
                    secondaryHover: 'var(--iv-action-secondary-hover)',

                    accent: 'var(--iv-action-accent)',
                    accentHover: 'var(--iv-action-accent-hover)',

                    disabled: 'var(--iv-action-disabled)',
                    focus: 'var(--iv-action-focus-ring)',
                },

                /* ============ BORDER ============ */
                border: {
                    DEFAULT: 'var(--iv-border-base)',
                    subtle: 'var(--iv-border-subtle)',
                    strong: 'var(--iv-border-strong)',
                },

                /* ============ STATUS ============ */
                status: {
                    success: 'var(--iv-status-success)',
                    warning: 'var(--iv-status-warning)',
                    error: 'var(--iv-status-error)',
                    info: 'var(--iv-status-info)',
                },
            },
        },
    },
    plugins: [forms],
};
