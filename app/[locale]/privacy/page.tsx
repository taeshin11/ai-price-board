import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const BASE = 'https://ai-price-board.vercel.app';
  return {
    title: 'Privacy Policy — AIPriceBoard',
    description: 'Read the AIPriceBoard privacy policy. Learn how we collect, use, and protect your data when you use our AI API pricing comparison tool.',
    alternates: {
      canonical: `${BASE}/${locale}/privacy`,
      languages: {
        en: `${BASE}/en/privacy`,
        ko: `${BASE}/ko/privacy`,
        ja: `${BASE}/ja/privacy`,
        zh: `${BASE}/zh/privacy`,
        es: `${BASE}/es/privacy`,
        fr: `${BASE}/fr/privacy`,
        de: `${BASE}/de/privacy`,
        pt: `${BASE}/pt/privacy`,
      },
    },
  };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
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
          Privacy Policy
        </h1>
        <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Last updated: {lastUpdated}</p>
      </section>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>1. Introduction</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            AIPriceBoard (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the website at https://ai-price-board.vercel.app (the &quot;Service&quot;). This Privacy Policy explains what information we collect, how we use it, and your rights regarding that information. By using the Service, you agree to the collection and use of information in accordance with this policy.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>2. Information We Collect</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: '0.75rem' }}>
            AIPriceBoard is a free, read-only comparison tool. We do not require registration or account creation. The following data may be collected automatically:
          </p>
          <ul style={{ color: '#6b7280', lineHeight: 2, paddingLeft: '1.25rem', margin: 0 }}>
            <li><strong style={{ color: '#1e1b4b' }}>Usage data:</strong> Pages visited, time spent, referral source, browser type, and operating system — collected via Vercel Analytics and Google Analytics.</li>
            <li><strong style={{ color: '#1e1b4b' }}>Local storage data:</strong> We use browser localStorage to store visitor counters and your preference settings (e.g., selected locale, filter state). This data never leaves your device.</li>
            <li><strong style={{ color: '#1e1b4b' }}>IP address:</strong> May be logged by our hosting provider (Vercel) for security and performance purposes.</li>
          </ul>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>3. Cookies and Tracking</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            We use cookies and similar tracking technologies to analyze site traffic and improve your experience. Third-party services including Google Analytics and advertising networks (Google AdSense, Adsterra) may set their own cookies. You can control cookies through your browser settings. Disabling cookies may affect some site functionality. We participate in the Google AdSense program (ca-pub-7098271335538021) which may display personalized or contextual advertisements based on your browsing activity.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>4. How We Use Your Information</h2>
          <ul style={{ color: '#6b7280', lineHeight: 2, paddingLeft: '1.25rem', margin: 0 }}>
            <li>To operate and improve the Service</li>
            <li>To analyze usage patterns and popular features</li>
            <li>To display relevant advertisements</li>
            <li>To detect and prevent fraud or abuse</li>
            <li>To comply with legal obligations</li>
          </ul>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>5. Third-Party Services</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: '0.75rem' }}>
            We use the following third-party services that have their own privacy policies:
          </p>
          <ul style={{ color: '#6b7280', lineHeight: 2, paddingLeft: '1.25rem', margin: 0 }}>
            <li><strong style={{ color: '#1e1b4b' }}>Vercel</strong> — Hosting and edge network (vercel.com/legal/privacy-policy)</li>
            <li><strong style={{ color: '#1e1b4b' }}>Google Analytics</strong> — Usage analytics (policies.google.com/privacy)</li>
            <li><strong style={{ color: '#1e1b4b' }}>Google AdSense</strong> — Advertising (policies.google.com/privacy)</li>
          </ul>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>6. Data Retention</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            Analytics data is retained for up to 26 months. LocalStorage data persists in your browser until you clear it. We do not store personal data on our servers beyond what is automatically collected by our hosting and analytics providers.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>7. Your Rights</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: '0.75rem' }}>
            Depending on your jurisdiction, you may have the following rights:
          </p>
          <ul style={{ color: '#6b7280', lineHeight: 2, paddingLeft: '1.25rem', margin: 0 }}>
            <li>Right to access the personal data we hold about you</li>
            <li>Right to request correction or deletion of your data</li>
            <li>Right to object to processing of your data</li>
            <li>Right to data portability (GDPR)</li>
            <li>Right to opt out of the sale of personal data (CCPA)</li>
          </ul>
          <p style={{ color: '#6b7280', lineHeight: 1.8, marginTop: '0.75rem', margin: '0.75rem 0 0' }}>
            To exercise these rights, you can clear your browser&apos;s localStorage and cookies at any time. For analytics opt-out, visit the Google Analytics Opt-out Browser Add-on.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>8. Children&apos;s Privacy</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            The Service is not directed to children under 13. We do not knowingly collect personal information from children. If you believe we have inadvertently collected data from a child, please contact us and we will delete it promptly.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>9. Changes to This Policy</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            We may update this Privacy Policy from time to time. We will notify users of significant changes by updating the &quot;Last updated&quot; date at the top of this page. Continued use of the Service after changes constitutes acceptance of the updated policy.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '0.75rem' }}>10. Contact</h2>
          <p style={{ color: '#6b7280', lineHeight: 1.8, margin: 0 }}>
            If you have questions about this Privacy Policy or our data practices, please reach out via the contact information available on our website. We will respond to privacy-related inquiries within 30 days.
          </p>
        </div>

      </div>
    </div>
  );
}
