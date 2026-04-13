import { getTranslations } from 'next-intl/server';
import { getAllModels } from '@/lib/models';
import CostCalculator from '@/components/pricing/CostCalculator';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Token Cost Calculator 2026 — Estimate Monthly API Costs | AIPriceBoard',
  description: 'Calculate your AI API costs. Enter input and output tokens to get monthly cost estimates for GPT-4o, Claude, Gemini, and more.',
};

export default async function CalculatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('calculator');
  const models = getAllModels();

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '2rem 1rem' }}>
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontWeight: 800, color: '#1e1b4b', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', marginBottom: '0.5rem' }}>
          {t('title')}
        </h1>
        <p style={{ color: '#6b7280' }}>{t('subtitle')}</p>
      </div>

      <CostCalculator models={models} />

      <div style={{ marginTop: '2rem', background: '#ffffff', border: '1px solid #e9d5ff', borderRadius: '16px', padding: '1.5rem' }}>
        <h2 style={{ fontWeight: 700, color: '#1e1b4b', marginBottom: '1rem' }}>How AI Pricing Works</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
          {[
            {
              title: 'Input Tokens',
              desc: 'Everything you send to the model — your prompt, context, instructions. Usually cheaper than output.'
            },
            {
              title: 'Output Tokens',
              desc: 'What the model generates in response. Typically 2-5x more expensive than input tokens.'
            },
            {
              title: 'Monthly Estimate',
              desc: 'Cost = (input_tokens × input_price + output_tokens × output_price) × working_days'
            }
          ].map(item => (
            <div key={item.title} style={{ background: '#f5f0ff', borderRadius: '10px', padding: '1rem' }}>
              <h3 style={{ fontWeight: 700, color: '#7c3aed', marginBottom: '0.5rem', fontSize: '0.95rem' }}>{item.title}</h3>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
