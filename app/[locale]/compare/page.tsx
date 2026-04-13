import { getTranslations } from 'next-intl/server';
import { getAllModels } from '@/lib/models';
import CompareWidget from '@/components/pricing/CompareWidget';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compare AI Models Side by Side 2026 | AIPriceBoard',
  description: 'Compare any two AI models side by side — pricing, context window, features, and capabilities.',
};

export default async function ComparePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('compare');
  const models = getAllModels();

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '2rem 1rem' }}>
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontWeight: 800, color: '#1e1b4b', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', marginBottom: '0.5rem' }}>
          {t('title')}
        </h1>
        <p style={{ color: '#6b7280' }}>{t('subtitle')}</p>
      </div>

      <CompareWidget models={models} />

      {/* Popular Comparisons */}
      <div style={{ marginTop: '2rem', background: '#ffffff', border: '1px solid #e9d5ff', borderRadius: '16px', padding: '1.5rem' }}>
        <h2 style={{ fontWeight: 700, color: '#1e1b4b', marginBottom: '1rem' }}>Popular Comparisons</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.75rem' }}>
          {[
            ['gpt-4o', 'claude-3-5-sonnet'],
            ['gpt-4o-mini', 'gemini-1-5-flash'],
            ['claude-3-opus', 'gpt-4-turbo'],
            ['deepseek-v3', 'gpt-4o-mini'],
            ['llama-3-1-70b', 'mixtral-8x7b'],
            ['gemini-2-0-flash', 'gpt-4o-mini'],
          ].map(([a, b]) => {
            const modelA = models.find(m => m.slug === a);
            const modelB = models.find(m => m.slug === b);
            if (!modelA || !modelB) return null;
            return (
              <div key={`${a}-${b}`} style={{
                background: '#f5f0ff',
                border: '1px solid #e9d5ff',
                borderRadius: '10px',
                padding: '12px',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: '#1e1b4b',
                textAlign: 'center'
              }}>
                {modelA.name} vs {modelB.name}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
