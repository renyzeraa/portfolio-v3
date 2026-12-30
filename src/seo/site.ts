/** Trocar de domínio? Altere só aqui: canonical, sitemap, robots e JSON-LD usam este valor. */
export const SITE_URL = 'https://devrenansilva.netlify.app';
/** Código público do Google Search Console. Não remova: a verificação é refeita periodicamente. */
export const GOOGLE_SITE_VERIFICATION = 'KQ9gSmLMaW4Hhvr9z7QP2m5hoikhZlmeSXN4hrtee7A';
export const PERSON_NAME = 'Renan Leandro da Silva';
export const EMAIL = 'renansilvaytb@gmail.com';
export const GITHUB_URL = 'https://github.com/renyzeraa';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/renyzeraa';

export const LOCALES = ['pt', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_INFO: Record<Locale, { path: string; htmlLang: string; ogLocale: string }> = {
    pt: { path: '/', htmlLang: 'pt-BR', ogLocale: 'pt_BR' },
    en: { path: '/en/', htmlLang: 'en', ogLocale: 'en_US' },
};

export function localeFromPath(pathname: string): Locale {
    return /^\/en(\/|$)/.test(pathname) ? 'en' : 'pt';
}
