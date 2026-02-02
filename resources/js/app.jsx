import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { useEffect } from 'react';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

function Root({ App, props }) {
    useEffect(() => {
        // 🔥 matikan tombol BACK
        window.history.pushState(null, '', window.location.href);

        const handlePopState = () => {
            window.history.go(1);
        };

        window.addEventListener('popstate', handlePopState);

        return () => {
            window.removeEventListener('popstate', handlePopState);
        };
    }, []);

    return <App {...props} />;
}

createInertiaApp({
    title: (title) => `${appName} :: ${title}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<Root App={App} props={props} />);
    },
    progress: {
        color: '#4B5563',
    },
});
