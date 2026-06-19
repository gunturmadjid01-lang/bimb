import './bootstrap';
import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

createInertiaApp({
    title: (title) => {
        const isAllBank =
            document.querySelector('meta[name="site-brand"]')?.content ===
            'all-bank';
        const siteName = isAllBank
            ? 'SemakHadiah'
            : 'BIMB Malaysia Rewards';

        return title ? `${title} | ${siteName}` : siteName;
    },
    resolve: (name) => {
        const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true });

        return pages[`./Pages/${name}.jsx`];
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: {
        color: '#16a34a',
    },
});
