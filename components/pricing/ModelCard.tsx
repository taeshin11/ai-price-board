import Link from 'next/link';
import type { AIModel } from '@/types/tool';
import { formatPrice, formatContext } from '@/lib/utils';

interface Props {
  model: AIModel;
  locale: string;
}

export default function ModelCard({ model, locale }: Props) {
  const featureColors: Record<string, string> = {
    vision: '#dbeafe',
    multimodal: '#e0e7ff',
    'function-calling': '#d1fae5',
    streaming: '#fef3c7',
    'open-source': '#dcfce7',
    'computer-use': '#fce7f3',
    rag: '#e0f2fe',
    'real-time-data': '#fef9c3',
    'web-search': '#ede9fe',
  };

  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid #e9d5ff',
      borderRadius: '12px',
      padding: '1.25rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      transition: 'box-shadow 0.2s',
      position: 'relative'
    }}
    className="hover:shadow-md"
    >
      {model.freeOrPaid === 'free' && (
        <span style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          background: '#dbeafe',
          color: '#1d4ed8',
          fontSize: '0.7rem',
          fontWeight: 700,
          padding: '2px 8px',
          borderRadius: '20px'
        }}>FREE</span>
      )}

      <div>
        <h3 style={{ fontWeight: 700, color: '#1e1b4b', fontSize: '1rem', marginBottom: '2px' }}>{model.name}</h3>
        <span style={{
          fontSize: '0.75rem',
          color: '#7c3aed',
          background: '#f5f0ff',
          padding: '2px 8px',
          borderRadius: '20px',
          fontWeight: 500
        }}>
          {model.provider}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
        <div style={{ background: '#f5f0ff', borderRadius: '8px', padding: '0.5rem' }}>
          <div style={{ fontSize: '0.7rem', color: '#6b7280', marginBottom: '2px' }}>Input /1M</div>
          <div style={{ fontWeight: 700, color: '#1e1b4b', fontSize: '0.95rem' }}>{formatPrice(model.inputPer1M)}</div>
        </div>
        <div style={{ background: '#f5f0ff', borderRadius: '8px', padding: '0.5rem' }}>
          <div style={{ fontSize: '0.7rem', color: '#6b7280', marginBottom: '2px' }}>Output /1M</div>
          <div style={{ fontWeight: 700, color: '#1e1b4b', fontSize: '0.95rem' }}>{formatPrice(model.outputPer1M)}</div>
        </div>
      </div>

      <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>
        Context: <span style={{ fontWeight: 600, color: '#1e1b4b' }}>{formatContext(model.contextWindow)}</span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
        {model.features.slice(0, 3).map(f => (
          <span key={f} style={{
            fontSize: '0.7rem',
            padding: '2px 6px',
            borderRadius: '4px',
            background: featureColors[f] || '#f3f4f6',
            color: '#374151'
          }}>{f}</span>
        ))}
      </div>

      <Link
        href={`/${locale}/models/${model.slug}`}
        style={{
          display: 'block',
          textAlign: 'center',
          background: '#7c3aed',
          color: '#ffffff',
          borderRadius: '8px',
          padding: '8px',
          fontSize: '0.875rem',
          fontWeight: 600,
          textDecoration: 'none',
          marginTop: 'auto'
        }}
        className="hover:bg-purple-700 transition-colors"
      >
        View Details
      </Link>
    </div>
  );
}
