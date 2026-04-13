'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import type { AIModel } from '@/types/tool';
import { calculateMonthlyCost, formatCost } from '@/lib/utils';
import { Calculator } from 'lucide-react';

interface Props {
  models: AIModel[];
  preselectedSlug?: string;
}

export default function CostCalculator({ models, preselectedSlug }: Props) {
  const t = useTranslations('calculator');
  const [inputTokens, setInputTokens] = useState(100000);
  const [outputTokens, setOutputTokens] = useState(20000);
  const [workingDays, setWorkingDays] = useState(22);
  const [selectedSlug, setSelectedSlug] = useState(preselectedSlug || '');

  const results = useMemo(() => {
    const targetModels = selectedSlug
      ? models.filter(m => m.slug === selectedSlug)
      : models.slice(0, 10);

    return targetModels
      .map(m => ({
        model: m,
        cost: calculateMonthlyCost(inputTokens, outputTokens, m.inputPer1M, m.outputPer1M, workingDays)
      }))
      .sort((a, b) => a.cost - b.cost);
  }, [models, selectedSlug, inputTokens, outputTokens, workingDays]);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e9d5ff', borderRadius: '16px', padding: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
        <Calculator style={{ color: '#7c3aed' }} size={22} />
        <div>
          <h2 style={{ fontWeight: 700, color: '#1e1b4b', fontSize: '1.25rem', margin: 0 }}>{t('title')}</h2>
          <p style={{ color: '#6b7280', fontSize: '0.875rem', margin: 0 }}>{t('subtitle')}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#1e1b4b', marginBottom: '6px' }}>
            {t('inputTokens')}: <span style={{ color: '#7c3aed' }}>{inputTokens.toLocaleString()}</span>
          </label>
          <input
            type="range"
            min={1000}
            max={10000000}
            step={1000}
            value={inputTokens}
            onChange={e => setInputTokens(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#7c3aed' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#9ca3af' }}>
            <span>1K</span><span>10M</span>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#1e1b4b', marginBottom: '6px' }}>
            {t('outputTokens')}: <span style={{ color: '#7c3aed' }}>{outputTokens.toLocaleString()}</span>
          </label>
          <input
            type="range"
            min={100}
            max={2000000}
            step={100}
            value={outputTokens}
            onChange={e => setOutputTokens(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#7c3aed' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#9ca3af' }}>
            <span>100</span><span>2M</span>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#1e1b4b', marginBottom: '6px' }}>
            {t('workingDays')}: <span style={{ color: '#7c3aed' }}>{workingDays}</span>
          </label>
          <input
            type="range"
            min={1}
            max={31}
            step={1}
            value={workingDays}
            onChange={e => setWorkingDays(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#7c3aed' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#9ca3af' }}>
            <span>1</span><span>31</span>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#1e1b4b', marginBottom: '6px' }}>
            {t('selectModel')}
          </label>
          <select
            value={selectedSlug}
            onChange={e => setSelectedSlug(e.target.value)}
            style={{
              width: '100%',
              border: '1px solid #e9d5ff',
              borderRadius: '8px',
              padding: '8px 12px',
              fontSize: '0.875rem',
              outline: 'none',
              background: '#ffffff'
            }}
          >
            <option value="">All top models</option>
            {models.map(m => (
              <option key={m.slug} value={m.slug}>{m.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <h3 style={{ fontWeight: 700, color: '#1e1b4b', marginBottom: '1rem', fontSize: '1rem' }}>{t('results')}</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {results.map((r, i) => (
            <div key={r.model.slug} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 14px',
              borderRadius: '8px',
              background: i === 0 ? '#d1fae5' : i === 1 ? '#f0fdf4' : '#f9fafb',
              border: `1px solid ${i === 0 ? '#a7f3d0' : '#f3f0ff'}`
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {i === 0 && <span style={{ fontSize: '0.7rem', fontWeight: 700, background: '#059669', color: '#fff', padding: '1px 6px', borderRadius: '4px' }}>CHEAPEST</span>}
                <span style={{ fontWeight: 600, color: '#1e1b4b', fontSize: '0.875rem' }}>{r.model.name}</span>
                <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>({r.model.provider})</span>
              </div>
              <span style={{ fontWeight: 700, color: '#1e1b4b', fontSize: '1rem' }}>
                {formatCost(r.cost)}<span style={{ fontSize: '0.75rem', fontWeight: 400, color: '#6b7280' }}>/mo</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
