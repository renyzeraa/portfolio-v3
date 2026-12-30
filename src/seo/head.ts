import { contents } from '../content';
import {
    EMAIL, GITHUB_URL, GOOGLE_SITE_VERIFICATION, LINKEDIN_URL, LOCALES, LOCALE_INFO, PERSON_NAME, SITE_URL, type Locale,
} from './site';

const OG_IMAGE = `${SITE_URL}/og-image.png`;
const PERSON_ID = `${SITE_URL}/#renan`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function pageUrl(locale: Locale) {
    return SITE_URL + LOCALE_INFO[locale].path;
}

function escapeHtml(value: string) {
    return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function structuredData(locale: Locale) {
    const { seo, services } = contents[locale];
    const url = pageUrl(locale);
    const inLanguage = LOCALE_INFO[locale].htmlLang;

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': WEBSITE_ID,
                url: `${SITE_URL}/`,
                name: PERSON_NAME,
                inLanguage: LOCALES.map((item) => LOCALE_INFO[item].htmlLang),
                publisher: { '@id': PERSON_ID },
            },
            {
                '@type': 'ProfilePage',
                '@id': `${url}#webpage`,
                url,
                name: seo.title,
                description: seo.description,
                inLanguage,
                isPartOf: { '@id': WEBSITE_ID },
                primaryImageOfPage: OG_IMAGE,
                mainEntity: { '@id': PERSON_ID },
            },
            {
                '@type': 'Person',
                '@id': PERSON_ID,
                name: PERSON_NAME,
                url: `${SITE_URL}/`,
                jobTitle: seo.jobTitle,
                description: seo.description,
                email: `mailto:${EMAIL}`,
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Rio do Sul',
                    addressRegion: 'SC',
                    addressCountry: 'BR',
                },
                worksFor: { '@type': 'Organization', name: 'DB1 Itênex' },
                knowsAbout: ['TypeScript', 'React', 'Next.js', 'JavaScript', 'C#', '.NET', 'Microservices', 'REST API', 'Docker', 'Azure DevOps', 'Node.js', 'RAG', 'Model Context Protocol', 'Core Web Vitals'],
                sameAs: [GITHUB_URL, LINKEDIN_URL],
            },
            ...services.items.map((service, index) => ({
                '@type': 'Service',
                '@id': `${url}#service-${index + 1}`,
                name: service.name,
                description: service.description,
                provider: { '@id': PERSON_ID },
                areaServed: [{ '@type': 'State', name: 'Santa Catarina' }, { '@type': 'Country', name: 'Brasil' }, 'Worldwide'],
            })),
        ],
    };
}

export function renderHead(locale: Locale) {
    const { seo } = contents[locale];
    const url = pageUrl(locale);
    const title = escapeHtml(seo.title);
    const description = escapeHtml(seo.description);
    const imageAlt = escapeHtml(seo.imageAlt);

    return [
        `<title>${title}</title>`,
        `<meta name="description" content="${description}" />`,
        `<meta name="author" content="${PERSON_NAME}" />`,
        '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />',
        `<meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}" />`,
        `<link rel="canonical" href="${url}" />`,
        ...LOCALES.map((item) => `<link rel="alternate" hreflang="${LOCALE_INFO[item].htmlLang}" href="${pageUrl(item)}" />`),
        `<link rel="alternate" hreflang="x-default" href="${pageUrl('pt')}" />`,
        '<meta property="og:type" content="website" />',
        `<meta property="og:site_name" content="${PERSON_NAME}" />`,
        `<meta property="og:locale" content="${LOCALE_INFO[locale].ogLocale}" />`,
        ...LOCALES.filter((item) => item !== locale).map(
            (item) => `<meta property="og:locale:alternate" content="${LOCALE_INFO[item].ogLocale}" />`,
        ),
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${description}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:image" content="${OG_IMAGE}" />`,
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        `<meta property="og:image:alt" content="${imageAlt}" />`,
        '<meta name="twitter:card" content="summary_large_image" />',
        `<script type="application/ld+json">${JSON.stringify(structuredData(locale)).replace(/</g, '\\u003c')}</script>`,
    ].join('\n  ');
}

export function renderSitemap(lastmod: string) {
    const alternates = [
        ...LOCALES.map((item) => `    <xhtml:link rel="alternate" hreflang="${LOCALE_INFO[item].htmlLang}" href="${pageUrl(item)}"/>`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl('pt')}"/>`,
    ].join('\n');
    const urls = LOCALES.map(
        (item) => `  <url>\n    <loc>${pageUrl(item)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`,
    ).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}

export function renderRobots() {
    return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}
