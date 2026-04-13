import { getTranslations } from 'next-intl/server';
import { getAllModels, getModelBySlug, getModelsByProvider, getProviderBySlug } from '@/lib/models';
import { formatPrice, formatContext } from '@/lib/utils';
import CostCalculator from '@/components/pricing/CostCalculator';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';

export function generateStaticParams() {
  return getAllModels().map(m => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const model = getModelBySlug(slug);
  if (!model) return { title: 'Model Not Found' };
  return {
    title: `${model.name} Pricing (April 2026): Cost per Token, Free Tier | AIPriceBoard`,
    description: `${model.name} by ${model.provider} — Input: ${formatPrice(model.inputPer1M)}/1M tokens, Output: ${formatPrice(model.outputPer1M)}/1M tokens. Context: ${formatContext(model.contextWindow)}.`,
  };
}

export default async function ModelDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const model = getModelBySlug(slug);
  if (!model) notFound();

  const t = await getTranslations('tool');
  const provider = getProviderBySlug(model.provider);
  const allModels = getAllModels();
  const relatedModels = getModelsByProvider(model.provider).filter(m => m.slug !== slug).slice(0, 4);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: model.name,
    applicationCategory: 'DeveloperApplication',
    url: model.apiUrl,
    offers: {
      '@type': 'Offer',
      price: model.inputPer1M.toFixed(2),
      priceCurrency: 'USD',
      description: `$${model.inputPer1M}/1M input tokens, $${model.outputPer1M}/1M output tokens`
    },
    publisher: { '@type': 'Organization', name: provider?.name || model.provider }
  };

  const featureDescriptions: Record<string, string> = {
    vision: 'Processes images and visual content',
    multimodal: 'Handles text, images, and other media',
    'function-calling': 'Structured tool/function calling support',
    streaming: 'Real-time token streaming',
    'open-source': 'Open-source model weights',
    'computer-use': 'Can control computer interfaces',
    rag: 'Optimized for retrieval-augmented generation',
    'real-time-data': 'Access to real-time information',
    'web-search': 'Built-in web search capability',
    citations: 'Provides source citations',
    multilingual: 'Strong multilingual support',
    'json-mode': 'Guaranteed JSON output mode',
    'live-api': 'Real-time streaming API',
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1rem' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Breadcrumb */}
      <nav style={{ marginBottom: '1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
        <Link href={`/${locale}`} style={{ color: '#7c3aed', textDecoration: 'none' }}>Home</Link>
        {' / '}
        <Link href={`/${locale}/models`} style={{ color: '#7c3aed', textDecoration: 'none' }}>Models</Link>
        {' / '}
        <span style={{ color: '#1e1b4b', fontWeight: 600 }}>{model.name}</span>
      </nav>

      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontWeight: 800, color: '#1e1b4b', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', marginBottom: '0.5rem' }}>
              {model.name}
            </h1>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link
                href={`/${locale}/providers/${model.provider}`}
                style={{
                  background: '#f5f0ff',
                  color: '#7c3aed',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  textDecoration: 'none'
                }}
              >
                {model.provider}
              </Link>
              <span style={{
                background: model.freeOrPaid === 'free' ? '#dbeafe' : '#fef3c7',
                color: model.freeOrPaid === 'free' ? '#1d4ed8' : '#92400e',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: 700
              }}>
                {model.freeOrPaid.toUpperCase()}
              </span>
              <span style={{
                background: '#e0e7ff',
                color: '#3730a3',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: 600
              }}>
                {model.category.toUpperCase()}
              </span>
            </div>
          </div>
          <a
            href={model.apiUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: '#7c3aed',
              color: '#ffffff',
              padding: '10px 20px',
              borderRadius: '10px',
              fontSize: '0.875rem',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            {t('apiUrl')} <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {/* Pricing Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { label: t('inputCost'), value: formatPrice(model.inputPer1M), color: '#d1fae5', textColor: '#065f46' },
          { label: t('outputCost'), value: formatPrice(model.outputPer1M), color: '#fef3c7', textColor: '#92400e' },
          { label: t('contextWindow'), value: formatContext(model.contextWindow), color: '#e0e7ff', textColor: '#3730a3' },
          { label: t('freeTier'), value: model.freeOrPaid === 'free' ? 'Available' : 'Not available', color: model.freeOrPaid === 'free' ? '#dbeafe' : '#fee2e2', textColor: model.freeOrPaid === 'free' ? '#1d4ed8' : '#dc2626' },
        ].map(card => (
          <div key={card.label} style={{ background: card.color, borderRadius: '12px', padding: '1.25rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: card.textColor, marginBottom: '0.5rem', opacity: 0.8 }}>{card.label}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: card.textColor }}>{card.value}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div style={{ background: '#ffffff', border: '1px solid #e9d5ff', borderRadius: '16px', padding: '1.5rem', marginBottom: '2rem' }}>
        <h2 style={{ fontWeight: 700, color: '#1e1b4b', marginBottom: '1rem' }}>{t('features')}</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {model.features.map(f => (
            <div key={f} style={{
              background: '#f5f0ff',
              border: '1px solid #e9d5ff',
              borderRadius: '8px',
              padding: '8px 14px'
            }}>
              <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#7c3aed' }}>{f}</div>
              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>{featureDescriptions[f] || 'Advanced capability'}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Adsterra Display Banner */}
      <div id="adsterra-display-banner" style={{ margin: '2rem 0', display: 'flex', justifyContent: 'center' }}></div>

      {/* Cost Calculator */}
      <div style={{ marginBottom: '2rem' }}>
        <CostCalculator models={allModels} preselectedSlug={model.slug} />
      </div>

      {/* Related Models */}
      {relatedModels.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontWeight: 700, color: '#1e1b4b', marginBottom: '1rem' }}>
            More from {provider?.name || model.provider}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
            {relatedModels.map(m => (
              <Link
                key={m.slug}
                href={`/${locale}/models/${m.slug}`}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e9d5ff',
                  borderRadius: '12px',
                  padding: '1rem',
                  textDecoration: 'none',
                  display: 'block'
                }}
                className="hover:shadow-md transition-shadow"
              >
                <div style={{ fontWeight: 600, color: '#1e1b4b', marginBottom: '4px' }}>{m.name}</div>
                <div style={{ fontSize: '0.8rem', color: '#7c3aed', fontWeight: 700 }}>{formatPrice(m.inputPer1M)}/1M in</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
