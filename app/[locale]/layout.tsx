import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import '../globals.css';
import { FeedbackButton } from '@/components/FeedbackButton';
import { AdSocialBar } from '@/components/ads/AdSocialBar';

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as never)) notFound();

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7098271335538021" crossOrigin="anonymous"></script>
        <meta name="google-site-verification" content="WddgcbVJsL2BGHNAje5m6DK56IcR0Mw5UOqozI2Xtrc" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="robots" content="index, follow" />
        {routing.locales.map(l => (
          <link key={l} rel="alternate" hrefLang={l} href={`https://ai-price-board.vercel.app/${l}`} />
        ))}
      </head>
      <body style={{ margin: 0, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main style={{ flex: 1 }}>
            {children}
          </main>
      <AdSocialBar
            src1="https://pl29147267.profitablecpmratenetwork.com/72/15/80/721580072f56a7a733af8173e7b1b0b8.js"
            src2="https://pl29147269.profitablecpmratenetwork.com/ae/34/51/ae3451859bf5cc66d0a8fb98bc81b2d8.js"
          />
      <FeedbackButton siteName="AIPriceBoard" />
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
