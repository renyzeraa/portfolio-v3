import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { NotFound } from './components/not-found';
import type { Locale } from './seo/site';

export { renderHead, renderRobots, renderSitemap } from './seo/head';
export { LOCALES, LOCALE_INFO } from './seo/site';

export function renderApp(locale: Locale) {
    return renderToString(
        <StrictMode>
            <App locale={locale} />
        </StrictMode>,
    );
}

export function renderNotFound() {
    return renderToString(<NotFound />);
}
