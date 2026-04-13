'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import type { AIModel } from '@/types/tool';
import { formatPrice, formatContext } from '@/lib/utils';
import { Trophy, Minus } from 'lucide-react';

interface Props {
  models: AIModel[];
}

export default function CompareWidget({ models }: Props) {
  const t = useTranslations('compare');
  const [modelA, setModelA] = useState<string>(models[0]?.slug || '');
  const [modelB, setModelB] = useState<string>(models[1]?.slug || '');

  const a = models.find(m => m.slug === modelA);
  const b = models.find(m => m.slug === modelB);

  const Winner = ({ valA, valB, lower = true }: { valA: number; valB: number; lower?: boolean }) => {
    const aWins = lower ? valA < valB : valA > valB;
    const bWins = lower ? valB < valA : valB > valA;
    return (
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
        {aWins && <span style={{ color: '#059669', fontSize: '0.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '2px' }}><Trophy size={12} /> {t('winner')}</span>}
        {!aWins && !bWins && <span style={{ color: '#6b7280', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '2px' }}><Minus size={12} /> {t('tied')}</span>}
        {bWins && <span style={{ color: '#059669', fontSize: '0.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '2px' }}><Trophy size={12} /> {t('winner')}</span>}
      </div>
    );
  };

  const rows = [
    { label: 'Input /1M', valA: a?.inputPer1M, valB: b?.inputPer1M, fmt: formatPrice, lower: true },
    { label: 'Output /1M', valA: a?.outputPer1M, valB: b?.outputPer1M, fmt: formatPrice, lower: true },
    { label: 'Context', valA: a?.contextWindow, valB: b?.contextWindow, fmt: formatContext, lower: false },
  ];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e9d5ff', borderRadius: '16px', padding: '1.5rem' }}>
      <h2 style={{ fontWeight: 700, color: '#1e1b4b', fontSize: '1.25rem', marginBottom: '1.5rem' }}>{t('title')}</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#6b7280', marginBottom: '6px' }}>{t('selectFirst')}</label>
          <select
            value={modelA}
            onChange={e => setModelA(e.target.value)}
            style={{ width: '100%', border: '1px solid #e9d5ff', borderRadius: '8px', padding: '8px', fontSize: '0.875rem', background: '#fff' }}
          >
            {models.map(m => <option key={m.slug} value={m.slug}>{m.name}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#6b7280', marginBottom: '6px' }}>{t('selectSecond')}</label>
          <select
            value={modelB}
            onChange={e => setModelB(e.target.value)}
            style={{ width: '100%', border: '1px solid #e9d5ff', borderRadius: '8px', padding: '8px', fontSize: '0.875rem', background: '#fff' }}
          >
            {models.map(m => <option key={m.slug} value={m.slug}>{m.name}</option>)}
          </select>
        </div>
      </div>

      {a && b && (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ padding: '10px', background: '#f5f0ff', borderRadius: '8px 0 0 0', fontSize: '0.875rem', fontWeight: 700, color: '#7c3aed', textAlign: 'center' }}>{a.name}</th>
              <th style={{ padding: '10px', background: '#faf7ff', fontSize: '0.75rem', fontWeight: 600, color: '#6b7280', textAlign: 'center' }}>Metric</th>
              <th style={{ padding: '10px', background: '#f5f0ff', borderRadius: '0 8px 0 0', fontSize: '0.875rem', fontWeight: 700, color: '#7c3aed', textAlign: 'center' }}>{b.name}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.label}>
                <td style={{ padding: '10px', textAlign: 'center', fontWeight: 700, fontSize: '1rem', borderBottom: '1px solid #f3f0ff' }}>
                  {row.valA !== undefined ? row.fmt(row.valA as number) : '-'}
                </td>
                <td style={{ padding: '10px', textAlign: 'center', fontSize: '0.8rem', color: '#6b7280', borderBottom: '1px solid #f3f0ff', fontWeight: 600 }}>
                  {row.label}
                </td>
                <td style={{ padding: '10px', textAlign: 'center', fontWeight: 700, fontSize: '1rem', borderBottom: '1px solid #f3f0ff' }}>
                  {row.valB !== undefined ? row.fmt(row.valB as number) : '-'}
                </td>
              </tr>
            ))}
            <tr>
              <td style={{ padding: '10px', textAlign: 'center' }}>
                {a.inputPer1M < b.inputPer1M && <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#059669' }}>✓ {t('betterForBudget')}</span>}
              </td>
              <td style={{ padding: '10px', textAlign: 'center', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>Verdict</td>
              <td style={{ padding: '10px', textAlign: 'center' }}>
                {b.inputPer1M < a.inputPer1M && <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#059669' }}>✓ {t('betterForBudget')}</span>}
              </td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}
