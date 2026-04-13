import { getAllProviders, getProviderBySlug, getModelsByProvider, getAllModels } from '@/lib/models';
import { formatPrice, formatContext } from '@/lib/utils';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ModelCard from '@/components/pricing/ModelCard';
import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';

export function generateStaticParams() {
  return getAllProviders().map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const provider = getProviderBySlug(slug);
  if (!provider) return { title: 'Provider Not Found' };
  return {
    title: `${provider.name} AI Models & Pricing 2026 | AIPriceBoard`,
    description: `${provider.name} AI models — ${provider.description}`,
  };
}

export default async function ProviderDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const provider = getProviderBySlug(slug);
  if (!provider) notFound();

  const models = getModelsByProvider(slug);

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1rem' }}>
      {/* Breadcrumb */}
      <nav style={{ marginBottom: '1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
        <Link href={`/${locale}`} style={{ color: '#7c3aed', textDecoration: 'none' }}>Home</Link>
        {' / '}
        <Link href={`/${locale}/providers`} style={{ color: '#7c3aed', textDecoration: 'none' }}>Providers</Link>
        {' / '}
        <span style={{ color: '#1e1b4b', fontWeight: 600 }}>{provider.name}</span>
      </nav>

      {/* Header */}
      <div style={{ background: '#ffffff', border: '1px solid #e9d5ff', borderRadius: '16px', padding: '2rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontWeight: 800, color: '#1e1b4b', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', marginBottom: '0.5rem' }}>
              {provider.name}
            </h1>
            <p style={{ color: '#6b7280', maxWidth: '500px', lineHeight: 1.6 }}>{provider.description}</p>
          </div>
          <a
            href={provider.website}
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
            Visit Website <ExternalLink size={14} />
          </a>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
          {[
            { label: 'Founded', value: provider.founded.toString() },
            { label: 'Headquarters', value: provider.hq },
            { label: 'Funding', value: provider.fundingStage },
            { label: 'Models', value: models.length.toString() },
          ].map(item => (
            <div key={item.label} style={{ background: '#f5f0ff', borderRadius: '10px', padding: '10px 16px' }}>
              <div style={{ fontSize: '0.7rem', color: '#6b7280', marginBottom: '2px' }}>{item.label}</div>
              <div style={{ fontWeight: 700, color: '#1e1b4b', fontSize: '0.95rem' }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Models */}
      <h2 style={{ fontWeight: 700, color: '#1e1b4b', marginBottom: '1rem' }}>
        All {provider.name} Models
      </h2>
      {models.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {models.map(model => (
            <ModelCard key={model.slug} model={model} locale={locale} />
          ))}
        </div>
      ) : (
        <p style={{ color: '#6b7280' }}>No models listed for this provider yet.</p>
      )}
    </div>
  );
}
