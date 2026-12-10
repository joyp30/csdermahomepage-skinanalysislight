import type { Metadata } from 'next';
import { Noto_Sans_KR, Playfair_Display } from 'next/font/google';
import '../globals.css';
import { cn } from '@/lib/utils';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { AppModeProvider } from '@/context/AppModeContext';


const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['100', '300', '400', '500', '700', '900'],
  variable: '--font-noto-sans-kr'
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-playfair'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ai.csderma.kr'),
  title: '서울엔피부과의원 Skin Analysis System',
  description: '서울엔피부과의원 AI 피부 분석 후 시술 추천 시스템',
  alternates: {
    canonical: './',
    languages: {
      ko: '/ko',
      en: '/en',
      zh: '/zh',
      ja: '/ja',
      'x-default': '/ko',
    },
  },
};

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={cn(notoSansKr.className, playfair.variable, "antialiased min-h-screen bg-slate-50")} suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <AppModeProvider>
            {children}
          </AppModeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
