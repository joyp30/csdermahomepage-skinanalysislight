import type { MetadataRoute } from 'next';

const BASE_URL = 'https://ai.csderma.kr';
const SUPPORTED_LOCALES = ['ko', 'en', 'zh', 'ja'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();

    const languages = Object.fromEntries(
        SUPPORTED_LOCALES.map((locale) => [locale, `${BASE_URL}/${locale}`])
    );

    return SUPPORTED_LOCALES.map((locale) => ({
        url: `${BASE_URL}/${locale}`,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: locale === 'ko' ? 1 : 0.8,
        alternates: { languages },
    }));
}
