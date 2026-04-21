'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { TrendingUp } from 'lucide-react';

export default function Footer() {
  const t = useTranslations('footer');
  const params = useParams();
  const locale = params.locale as string || 'en';
  const [visitors, setVisitors] = useState({ today: 0, total: 0 });

  useEffect(() => {
    // Client-side localStorage visitor counter
    const today = new Date().toDateString();
    const storedDate = localStorage.getItem('apb_visit_date');
    const totalVisits = parseInt(localStorage.getItem('apb_total_visits') || '0');
    let todayVisits = parseInt(localStorage.getItem('apb_today_visits') || '0');

    if (storedDate !== today) {
      todayVisits = 1;
      localStorage.setItem('apb_visit_date', today);
      localStorage.setItem('apb_today_visits', '1');
    } else if (!sessionStorage.getItem('apb_counted')) {
      todayVisits += 1;
      localStorage.setItem('apb_today_visits', todayVisits.toString());
    }

    if (!sessionStorage.getItem('apb_counted')) {
      const newTotal = totalVisits + 1;
      localStorage.setItem('apb_total_visits', newTotal.toString());
      sessionStorage.setItem('apb_counted', '1');
      setVisitors({ today: todayVisits, total: newTotal });
    } else {
      setVisitors({ today: todayVisits, total: totalVisits });
    }
  }, []);

  return (
    <footer style={{ background: '#1e1b4b', color: '#c4b5fd', marginTop: '4rem' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp style={{ color: '#a78bfa' }} size={20} />
              <span style={{ color: '#ffffff', fontWeight: 'bold', fontSize: '1.125rem' }}>AIPriceBoard</span>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>{t('tagline')}</p>
          </div>

          <div>
            <h3 style={{ color: '#ffffff', fontWeight: 600, marginBottom: '1rem' }}>Navigation</h3>
            <div className="flex flex-col gap-2">
              {['models', 'providers', 'calculator', 'compare'].map(page => (
                <Link
                  key={page}
                  href={`/${locale}/${page}`}
                  style={{ color: '#c4b5fd', fontSize: '0.875rem', textDecoration: 'none' }}
                  className="hover:text-white transition-colors"
                >
                  {page.charAt(0).toUpperCase() + page.slice(1)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ color: '#ffffff', fontWeight: 600, marginBottom: '1rem' }}>Info</h3>
            <div className="flex flex-col gap-2">
              {[
                { href: `/${locale}/about`, label: 'About' },
                { href: `/${locale}/how-to-use`, label: 'How to Use' },
                { href: `/${locale}/privacy`, label: 'Privacy Policy' },
                { href: `/${locale}/terms`, label: 'Terms of Service' },
              ].map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{ color: '#c4b5fd', fontSize: '0.875rem', textDecoration: 'none' }}
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="text-right">
            <div style={{ fontSize: '0.8rem', marginBottom: '0.5rem' }}>
              <span>{t('visitorsToday')}: </span>
              <span style={{ color: '#a78bfa', fontWeight: 700 }}>{visitors.today.toLocaleString()}</span>
            </div>
            <div style={{ fontSize: '0.8rem', marginBottom: '1rem' }}>
              <span>{t('visitorsTotal')}: </span>
              <span style={{ color: '#a78bfa', fontWeight: 700 }}>{visitors.total.toLocaleString()}</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#8b7cf8' }}>
              {t('lastVerified')}: April 2026
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #2d2a5e', marginTop: '2rem', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <span style={{ fontSize: '0.8rem' }}>{t('copyright')}</span>
          <div className="flex gap-4">
            <Link href={`/${locale}/privacy`} style={{ color: '#c4b5fd', fontSize: '0.8rem', textDecoration: 'none' }} className="hover:text-white">
              Privacy
            </Link>
            <Link href={`/${locale}/terms`} style={{ color: '#c4b5fd', fontSize: '0.8rem', textDecoration: 'none' }} className="hover:text-white">
              Terms
            </Link>
            <Link href={`/${locale}/about`} style={{ color: '#c4b5fd', fontSize: '0.8rem', textDecoration: 'none' }} className="hover:text-white">
              About
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
