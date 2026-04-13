import { getAllProviders, getModelsByProvider } from '@/lib/models';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Providers — OpenAI, Anthropic, Google & More | AIPriceBoard',
  description: 'Browse all AI providers and compare their models, pricing, and capabilities.',
};

export default async function ProvidersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const providers = getAllProviders();

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontWeight: 800, color: '#1e1b4b', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', marginBottom: '0.5rem' }}>
          AI Providers
        </h1>
        <p style={{ color: '#6b7280' }}>Explore {providers.length} AI providers and their models</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
        {providers.map(provider => {
          const models = getModelsByProvider(provider.slug);
          const cheapest = models.sort((a, b) => a.inputPer1M - b.inputPer1M)[0];
          return (
            <Link
              key={provider.slug}
              href={`/${locale}/providers/${provider.slug}`}
              style={{ textDecoration: 'none' }}
            >
              <div style={{
                background: '#ffffff',
                border: '1px solid #e9d5ff',
                borderRadius: '16px',
                padding: '1.5rem',
                height: '100%',
                transition: 'box-shadow 0.2s'
              }}
              className="hover:shadow-md"
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <h2 style={{ fontWeight: 700, color: '#1e1b4b', fontSize: '1.125rem', margin: 0 }}>{provider.name}</h2>
                  <span style={{
                    background: '#f5f0ff',
                    color: '#7c3aed',
                    padding: '2px 8px',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}>
                    {models.length} models
                  </span>
                </div>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', lineHeight: 1.6, marginBottom: '1rem' }}>
                  {provider.description}
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', fontSize: '0.75rem' }}>
                  <span style={{ background: '#f3f4f6', color: '#374151', padding: '2px 8px', borderRadius: '6px' }}>
                    Founded {provider.founded}
                  </span>
                  <span style={{ background: '#f3f4f6', color: '#374151', padding: '2px 8px', borderRadius: '6px' }}>
                    {provider.fundingStage}
                  </span>
                  {cheapest && (
                    <span style={{ background: '#d1fae5', color: '#065f46', padding: '2px 8px', borderRadius: '6px', fontWeight: 600 }}>
                      From ${cheapest.inputPer1M}/1M
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
