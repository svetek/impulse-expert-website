import type { LocaleConfig } from '../interfaces/locale-config.interface';
import { supportedLocales, type Locale } from '../types/locale.type';

export { supportedLocales };

export const defaultLocale: Locale = 'en';

export const localeConfig = {
    en: {
        path: '/',
        openGraphLocale: 'en_US',
    },
} satisfies Record<Locale, LocaleConfig>;
