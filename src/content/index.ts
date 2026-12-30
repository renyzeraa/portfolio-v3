import { createContext, useContext } from 'react';
import type { Locale } from '../seo/site';
import { en } from './en';
import { pt, type Content } from './pt';

export const contents: Record<Locale, Content> = { pt, en };

export const LocaleContext = createContext<Locale>('pt');

export function useLocale() {
    return useContext(LocaleContext);
}

export function useContent() {
    return contents[useLocale()];
}
