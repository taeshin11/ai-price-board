import { getTranslations } from 'next-intl/server';
import { getAllModels } from '@/lib/models';
import ModelCard from '@/components/pricing/ModelCard';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All AI Models & Pricing 2026 | AIPriceBoard',
  description: 'Browse all AI language models with pricing — GPT-4o, Claude, Gemini, Llama, Mistral, DeepSeek and more.',
};

export default async function ModelsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations();
  const models = getAllModels();

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontWeight: 800, color: '#1e1b4b', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', marginBottom: '0.5rem' }}>
          {t('nav.models')}
        </h1>
        <p style={{ color: '#6b7280' }}>Compare {models.length} AI models across all providers</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '1.25rem'
      }}>
        {models.map(model => (
          <ModelCard key={model.slug} model={model} locale={locale} />
        ))}
      </div>
    </div>
  );
}
