import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const BASE = 'https://ai-price-board.vercel.app';
  return {
    title: 'Terms of Service — AIPriceBoard',
    description: 'Read the AIPriceBoard Terms of Service. Pricing information is sourced from public documentation and may not reflect real-time changes. Always verify with official AI provider documentation.',
    alternates: {
      canonical: `${BASE}/${locale}/terms`,
      languages: {
        en: `${BASE}/en/terms`,
        ko: `${BASE}/ko/terms`,
        ja: `${BASE}/ja/terms`,
        zh: `${BASE}/zh/terms`,
        es: `${BASE}/es/terms`,
        fr: `${BASE}/fr/terms`,
        de: `${BASE}/de/terms`,
        pt: `${BASE}/pt/terms`,
      },
    },
  };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  await params;
  const lastUpdated = 'April 13, 2026';

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1rem 4rem' }}>
      {/* Hero */}
      <section style={{ padding: '3rem 0 2rem' }}>
        <div style={{
          display: 'inline-block',
          background: '#ede9fe',
          color: '#7c3aed',
          padding: '4px 14px',
          borderRadius: '20px',
          fontSize: '0.8rem',
          fontWeight: 700,
          marginBottom: '1rem',
        }}>
          Legal
        </div>
        <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 800, color: '#1e1b4b', marginBottom: '0.5rem' }}>
          Terms of Service
        </h1>
        <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Last updated: {lastUpdated}</p>
      </section>

      {/* Important disclaimer box */}
      <div style={{
        background: '#fef9c3',
        border: '1px solid #fde047',
        borderRadius: '10px',
        padding: '1.25rem',
        marginBottom: '2rem',
      }}>
        <p style={{ fontSize: '0.9rem', color: '#713f12', lineHeight: 1.7, margin: 0, fontWeight: 600 }}>
          Important: Pricing information on AIPriceBoard is sourced from public provider documentation and may not reflect real-time pricing changes. Always verify current pricing directly with the official AI provider before making purchasing or architectural decisions. AIPriceBoard is not affiliated with any AI company.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>1. Acceptance of Terms</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            By accessing or using AIPriceBoard at https://ai-price-board.vercel.app (the &quot;Service&quot;), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service. We reserve the right to update these terms at any time, and your continued use of the Service constitutes acceptance of any changes.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>2. Description of Service</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            AIPriceBoard is a free informational tool that aggregates and displays AI API pricing data from publicly available sources. The Service allows users to compare token pricing, context window sizes, and features across different AI language model providers including but not limited to OpenAI, Anthropic, Google, Meta, Mistral, and Cohere.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>3. Data Accuracy and Disclaimer</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: '0.75rem' }}>
            <strong style={{ color: '#1e1b4b' }}>Pricing data may be outdated.</strong> AI API providers change their pricing frequently, sometimes without advance notice. AIPriceBoard makes reasonable efforts to keep pricing information current, but cannot guarantee that displayed prices reflect actual current rates.
          </p>
          <ul style={{ color: '#6b7280', lineHeight: 2, paddingLeft: '1.25rem', margin: 0 }}>
            <li>All pricing data is sourced from publicly available provider documentation, pricing pages, and official announcements.</li>
            <li>Prices are displayed in USD unless otherwise noted and are subject to change by the respective providers.</li>
            <li>AIPriceBoard does not have access to internal pricing systems or real-time rate feeds from any AI provider.</li>
            <li>You should always verify current pricing at the official website of each AI provider before making any financial or technical decisions.</li>
            <li>AIPriceBoard is not responsible for any decisions made based on pricing information displayed on this Service.</li>
          </ul>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>4. No Affiliation</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            AIPriceBoard is an independent comparison tool and is not affiliated with, endorsed by, or sponsored by OpenAI, Anthropic, Google, Meta Platforms, Mistral AI, Cohere, or any other AI company whose products are listed on this Service. All product names, logos, and trademarks mentioned are the property of their respective owners. References to these companies and their products are for informational and comparison purposes only.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>5. Permitted Use</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: '0.75rem' }}>You may use AIPriceBoard for lawful personal or commercial purposes, including:</p>
          <ul style={{ color: '#6b7280', lineHeight: 2, paddingLeft: '1.25rem', marginBottom: '0.75rem' }}>
            <li>Researching AI API pricing for your projects or business</li>
            <li>Comparing models to inform architectural or budget decisions</li>
            <li>Educational and non-commercial research</li>
          </ul>
          <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: '0.5rem' }}>You may not:</p>
          <ul style={{ color: '#6b7280', lineHeight: 2, paddingLeft: '1.25rem', margin: 0 }}>
            <li>Scrape, crawl, or systematically download data from the Service for republication without attribution</li>
            <li>Use the Service in any way that disrupts or degrades its performance</li>
            <li>Attempt to gain unauthorized access to any part of the Service</li>
            <li>Use the Service to engage in misleading, harmful, or illegal activities</li>
          </ul>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>6. Intellectual Property</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            The design, code, and original content of AIPriceBoard (excluding third-party pricing data and trademarks) are owned by AIPriceBoard and protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works from our original content without prior written permission. Pricing data itself is factual information sourced from public records and is not subject to copyright protection.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>7. Limitation of Liability</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            To the maximum extent permitted by applicable law, AIPriceBoard and its operators shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service, including but not limited to: losses resulting from reliance on pricing data that proves inaccurate; losses from decisions made based on model comparisons; or any interruption or unavailability of the Service. The Service is provided &quot;as is&quot; without warranties of any kind, express or implied.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>8. Third-Party Links</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            The Service may contain links to third-party websites, including official AI provider documentation and pricing pages. These links are provided for convenience only. AIPriceBoard does not endorse, control, or take responsibility for the content, privacy practices, or accuracy of any third-party website. Visiting linked sites is at your own risk.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>9. Advertising</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            AIPriceBoard may display advertisements served by Google AdSense and other advertising networks. These advertisements are clearly distinguished from editorial content. AIPriceBoard does not endorse products or services advertised on the Service. Advertisers have no influence over our pricing data, rankings, or editorial decisions.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>10. Governing Law</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            These Terms shall be governed by and construed in accordance with applicable law. Any disputes arising from these Terms or your use of the Service shall be resolved through good-faith negotiation. If no resolution can be reached, disputes shall be subject to binding arbitration.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>11. Contact</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            For questions about these Terms of Service, please contact us via the information available on the Service. We will respond to inquiries within a reasonable timeframe.
          </p>
        </div>

      </div>
    </div>
  );
}
