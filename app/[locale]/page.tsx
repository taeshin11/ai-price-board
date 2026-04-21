import { getTranslations } from 'next-intl/server';
import { getAllModels } from '@/lib/models';
import ModelTable from '@/components/pricing/ModelTable';
import CostCalculator from '@/components/pricing/CostCalculator';
import type { Metadata } from 'next';
import { AdsterraNativeBanner } from '@/components/ads/AdsterraNativeBanner';
import { AdsterraDisplay } from '@/components/ads/AdsterraDisplay';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const BASE = 'https://ai-price-board.vercel.app';
  const title = 'AI API Pricing Comparison — GPT-4.1, Claude 4.6, Gemini 2.5 & More | AIPriceBoard';
  const description = 'Compare AI API prices for 29+ models: GPT-4.1, o3, Claude Opus 4.6, Gemini 2.5 Pro, DeepSeek R1 and more. Find the cheapest LLM for your use case. Updated April 2026.';
  return {
    title,
    description,
    keywords: ['AI API pricing', 'LLM pricing', 'GPT-4 price', 'Claude API cost', 'Gemini API pricing', 'AI cost comparison', 'AI token cost', 'cheapest AI API'],
    alternates: {
      canonical: `${BASE}/${locale}`,
      languages: {
        en: `${BASE}/en`,
        ko: `${BASE}/ko`,
        ja: `${BASE}/ja`,
        zh: `${BASE}/zh`,
        es: `${BASE}/es`,
        fr: `${BASE}/fr`,
        de: `${BASE}/de`,
        pt: `${BASE}/pt`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${BASE}/${locale}`,
      siteName: 'AIPriceBoard',
      type: 'website',
      locale: locale,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      site: '@aiPriceBoard',
    },
    other: {
      'google-adsense-account': 'ca-pub-7098271335538021',
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('hero');
  const tf = await getTranslations('faq');
  const models = getAllModels();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'AIPriceBoard',
        url: 'https://ai-price-board.vercel.app',
        description: 'Compare AI tool pricing — tokens, costs, and features side by side.',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
      },
      {
        '@type': 'FAQPage',
        mainEntity: [1,2,3,4,5].map(i => ({
          '@type': 'Question',
          name: tf(`q${i}`),
          acceptedAnswer: { '@type': 'Answer', text: tf(`a${i}`) }
        }))
      }
    ]
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '3rem 1rem 2rem' }}>
        <div style={{
          display: 'inline-block',
          background: '#ede9fe',
          color: '#7c3aed',
          padding: '4px 14px',
          borderRadius: '20px',
          fontSize: '0.8rem',
          fontWeight: 700,
          marginBottom: '1rem'
        }}>
          {t('badge')}
        </div>
        <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontWeight: 800, color: '#1e1b4b', marginBottom: '1rem', lineHeight: 1.2 }}>
          {t('title')}
        </h1>
        <p style={{ fontSize: '1.125rem', color: '#6b7280', maxWidth: '600px', margin: '0 auto 2rem' }}>
          {t('subtitle', { count: models.length })}
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { label: '20+ Models', icon: '🤖' },
            { label: '10 Providers', icon: '🏢' },
            { label: 'Free Comparison', icon: '✨' },
            { label: 'Real-time Calculator', icon: '💰' },
          ].map(stat => (
            <div key={stat.label} style={{
              background: '#ffffff',
              border: '1px solid #e9d5ff',
              borderRadius: '12px',
              padding: '8px 16px',
              fontSize: '0.875rem',
              fontWeight: 600,
              color: '#1e1b4b',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span>{stat.icon}</span> {stat.label}
            </div>
          ))}
        </div>
      </section>

      <AdsterraNativeBanner />
      <AdsterraDisplay />

      {/* Model Table */}
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontWeight: 700, color: '#1e1b4b', fontSize: '1.5rem', marginBottom: '1.5rem' }}>
          Compare All AI Models
        </h2>
        <ModelTable models={models} locale={locale} />
      </section>

      {/* Cost Calculator */}
      <section style={{ marginBottom: '3rem' }}>
        <CostCalculator models={models} />
      </section>

      {/* FAQ */}
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontWeight: 700, color: '#1e1b4b', fontSize: '1.5rem', marginBottom: '1.5rem' }}>
          {tf('title')}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[1,2,3,4,5].map(i => (
            <details key={i} style={{
              background: '#ffffff',
              border: '1px solid #e9d5ff',
              borderRadius: '12px',
              padding: '1.25rem'
            }}>
              <summary style={{ fontWeight: 600, color: '#1e1b4b', cursor: 'pointer', fontSize: '1rem', marginBottom: '0.5rem' }}>
                {tf(`q${i}`)}
              </summary>
              <p style={{ color: '#6b7280', lineHeight: 1.7, fontSize: '0.9rem', marginTop: '0.75rem' }}>
                {tf(`a${i}`)}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
