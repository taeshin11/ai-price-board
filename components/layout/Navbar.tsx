'use client';

import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Menu, X, TrendingUp } from 'lucide-react';

const locales = [
  { code: 'en', label: 'EN' },
  { code: 'ko', label: 'KO' },
  { code: 'ja', label: 'JA' },
  { code: 'zh', label: 'ZH' },
  { code: 'es', label: 'ES' },
  { code: 'fr', label: 'FR' },
  { code: 'de', label: 'DE' },
  { code: 'pt', label: 'PT' },
];

export default function Navbar() {
  const t = useTranslations('nav');
  const params = useParams();
  const pathname = usePathname();
  const locale = params.locale as string || 'en';
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const getLocalePath = (newLocale: string) => {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    return segments.join('/') || `/${newLocale}`;
  };

  const navLinks = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/models`, label: t('models') },
    { href: `/${locale}/providers`, label: t('providers') },
    { href: `/${locale}/calculator`, label: t('calculator') },
    { href: `/${locale}/compare`, label: t('compare') },
  ];

  return (
    <nav style={{ background: '#ffffff', borderBottom: '1px solid #e9d5ff' }} className="sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <TrendingUp style={{ color: '#7c3aed' }} size={24} />
            <span style={{ color: '#7c3aed', fontWeight: 'bold', fontSize: '1.25rem' }}>AIPriceBoard</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                style={{ color: '#1e1b4b', fontSize: '0.875rem', fontWeight: 500 }}
                className="hover:text-purple-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                style={{
                  background: '#f5f0ff',
                  color: '#7c3aed',
                  border: '1px solid #e9d5ff',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {locale.toUpperCase()} ▾
              </button>
              {langOpen && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: '100%',
                  marginTop: '4px',
                  background: '#fff',
                  border: '1px solid #e9d5ff',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  zIndex: 100,
                  minWidth: '80px'
                }}>
                  {locales.map(l => (
                    <Link
                      key={l.code}
                      href={getLocalePath(l.code)}
                      onClick={() => setLangOpen(false)}
                      style={{
                        display: 'block',
                        padding: '8px 16px',
                        color: l.code === locale ? '#7c3aed' : '#1e1b4b',
                        fontWeight: l.code === locale ? 700 : 400,
                        fontSize: '0.875rem',
                        textDecoration: 'none'
                      }}
                      className="hover:bg-purple-50"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ color: '#7c3aed' }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 pt-2" style={{ borderTop: '1px solid #e9d5ff' }}>
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{ display: 'block', padding: '10px 0', color: '#1e1b4b', fontSize: '0.875rem', fontWeight: 500 }}
                className="hover:text-purple-600"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
