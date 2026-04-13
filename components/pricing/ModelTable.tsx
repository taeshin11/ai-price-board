'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { AIModel, SortField, SortOrder } from '@/types/tool';
import { formatPrice, formatContext } from '@/lib/utils';
import { ChevronUp, ChevronDown, ExternalLink } from 'lucide-react';

interface Props {
  models: AIModel[];
  locale: string;
}

export default function ModelTable({ models, locale }: Props) {
  const t = useTranslations();
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<SortField>('inputPer1M');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [freeOnly, setFreeOnly] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProvider, setSelectedProvider] = useState('all');

  const providers = useMemo(() => {
    return ['all', ...Array.from(new Set(models.map(m => m.provider))).sort()];
  }, [models]);

  const categories = ['all', 'llm', 'image', 'code', 'voice', 'embedding'];

  const filtered = useMemo(() => {
    return models
      .filter(m => {
        if (freeOnly && m.freeOrPaid !== 'free') return false;
        if (selectedCategory !== 'all' && m.category !== selectedCategory) return false;
        if (selectedProvider !== 'all' && m.provider !== selectedProvider) return false;
        if (search && !m.name.toLowerCase().includes(search.toLowerCase()) &&
            !m.provider.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
      })
      .sort((a, b) => {
        const aVal = a[sortField] as number | string;
        const bVal = b[sortField] as number | string;
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
        }
        return sortOrder === 'asc'
          ? String(aVal).localeCompare(String(bVal))
          : String(bVal).localeCompare(String(aVal));
      });
  }, [models, freeOnly, selectedCategory, selectedProvider, search, sortField, sortOrder]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronUp size={14} style={{ opacity: 0.3 }} />;
    return sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />;
  };

  return (
    <div>
      {/* Filters */}
      <div style={{ background: '#ffffff', border: '1px solid #e9d5ff', borderRadius: '12px', padding: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
          <input
            type="text"
            placeholder={t('filter.search')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              border: '1px solid #e9d5ff',
              borderRadius: '8px',
              padding: '8px 12px',
              fontSize: '0.875rem',
              outline: 'none',
              minWidth: '180px',
              flex: 1
            }}
          />

          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '20px',
                  border: '1px solid',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  borderColor: selectedCategory === cat ? '#7c3aed' : '#e9d5ff',
                  background: selectedCategory === cat ? '#7c3aed' : '#ffffff',
                  color: selectedCategory === cat ? '#ffffff' : '#6b7280'
                }}
              >
                {cat === 'all' ? 'All' : t(`category.${cat}`)}
              </button>
            ))}
          </div>

          <select
            value={selectedProvider}
            onChange={e => setSelectedProvider(e.target.value)}
            style={{
              border: '1px solid #e9d5ff',
              borderRadius: '8px',
              padding: '8px 12px',
              fontSize: '0.875rem',
              outline: 'none',
              background: '#ffffff',
              cursor: 'pointer'
            }}
          >
            {providers.map(p => (
              <option key={p} value={p}>
                {p === 'all' ? t('filter.allProviders') : p}
              </option>
            ))}
          </select>

          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={freeOnly}
              onChange={e => setFreeOnly(e.target.checked)}
              style={{ accentColor: '#7c3aed' }}
            />
            {t('filter.freeOnly')}
          </label>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5f0ff' }}>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.8rem', fontWeight: 700, color: '#1e1b4b', borderBottom: '2px solid #e9d5ff', whiteSpace: 'nowrap' }}>
                {t('table.model')}
              </th>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.8rem', fontWeight: 700, color: '#1e1b4b', borderBottom: '2px solid #e9d5ff', whiteSpace: 'nowrap' }}>
                {t('table.provider')}
              </th>
              {[
                { field: 'inputPer1M' as SortField, label: t('table.inputCost') },
                { field: 'outputPer1M' as SortField, label: t('table.outputCost') },
                { field: 'contextWindow' as SortField, label: t('table.context') },
              ].map(col => (
                <th
                  key={col.field}
                  onClick={() => toggleSort(col.field)}
                  style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.8rem', fontWeight: 700, color: '#1e1b4b', borderBottom: '2px solid #e9d5ff', cursor: 'pointer', whiteSpace: 'nowrap' }}
                  className="hover:bg-purple-100"
                >
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px' }}>
                    {col.label} <SortIcon field={col.field} />
                  </span>
                </th>
              ))}
              <th style={{ padding: '12px 16px', textAlign: 'center', fontSize: '0.8rem', fontWeight: 700, color: '#1e1b4b', borderBottom: '2px solid #e9d5ff' }}>
                {t('table.tier')}
              </th>
              <th style={{ padding: '12px 16px', textAlign: 'center', fontSize: '0.8rem', fontWeight: 700, color: '#1e1b4b', borderBottom: '2px solid #e9d5ff' }}>
                {t('table.actions')}
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((model, idx) => (
              <tr
                key={model.slug}
                style={{ background: idx % 2 === 0 ? '#ffffff' : '#faf7ff', transition: 'background 0.15s' }}
                className="hover:bg-purple-50"
              >
                <td style={{ padding: '12px 16px', fontWeight: 600, color: '#1e1b4b', fontSize: '0.875rem', borderBottom: '1px solid #f3f0ff' }}>
                  <Link
                    href={`/${locale}/models/${model.slug}`}
                    style={{ color: '#7c3aed', textDecoration: 'none' }}
                    className="hover:underline"
                  >
                    {model.name}
                  </Link>
                </td>
                <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: '#6b7280', borderBottom: '1px solid #f3f0ff' }}>
                  <Link
                    href={`/${locale}/providers/${model.provider}`}
                    style={{ color: '#7c3aed', textDecoration: 'none', fontWeight: 500 }}
                    className="hover:underline"
                  >
                    {model.provider}
                  </Link>
                </td>
                <td style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.875rem', borderBottom: '1px solid #f3f0ff' }}>
                  <span style={{
                    fontWeight: 700,
                    color: model.inputPer1M < 0.5 ? '#059669' : model.inputPer1M > 5 ? '#dc2626' : '#1e1b4b',
                    background: model.inputPer1M < 0.5 ? '#d1fae5' : model.inputPer1M > 5 ? '#fee2e2' : 'transparent',
                    padding: '2px 8px',
                    borderRadius: '4px'
                  }}>
                    {formatPrice(model.inputPer1M)}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.875rem', borderBottom: '1px solid #f3f0ff' }}>
                  <span style={{
                    fontWeight: 700,
                    color: model.outputPer1M < 1 ? '#059669' : model.outputPer1M > 20 ? '#dc2626' : '#1e1b4b',
                    background: model.outputPer1M < 1 ? '#d1fae5' : model.outputPer1M > 20 ? '#fee2e2' : 'transparent',
                    padding: '2px 8px',
                    borderRadius: '4px'
                  }}>
                    {formatPrice(model.outputPer1M)}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.875rem', color: '#1e1b4b', borderBottom: '1px solid #f3f0ff' }}>
                  {formatContext(model.contextWindow)}
                </td>
                <td style={{ padding: '12px 16px', textAlign: 'center', borderBottom: '1px solid #f3f0ff' }}>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: '20px',
                    background: model.freeOrPaid === 'free' ? '#dbeafe' : '#fef3c7',
                    color: model.freeOrPaid === 'free' ? '#1d4ed8' : '#92400e'
                  }}>
                    {model.freeOrPaid.toUpperCase()}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', textAlign: 'center', borderBottom: '1px solid #f3f0ff' }}>
                  <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                    <Link
                      href={`/${locale}/models/${model.slug}`}
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: '#7c3aed',
                        color: '#ffffff',
                        textDecoration: 'none'
                      }}
                    >
                      {t('table.viewDetails')}
                    </Link>
                    <a
                      href={model.apiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '4px 8px',
                        borderRadius: '6px',
                        background: '#f5f0ff',
                        color: '#7c3aed',
                        border: '1px solid #e9d5ff',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
            No models match your filters.
          </div>
        )}
      </div>
      <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: '#6b7280' }}>
        Showing {filtered.length} of {models.length} models
      </div>
    </div>
  );
}
