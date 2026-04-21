import type { Metadata } from 'next';
import Link from 'next/link';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const BASE = 'https://ai-price-board.vercel.app';
  return {
    title: 'How to Use AIPriceBoard — AI API Pricing Guide & FAQ',
    description: 'Learn how to compare AI API pricing, understand tokens, input vs output costs, context windows, and find the cheapest LLM for your project. FAQ for GPT-4, Claude, Gemini, and more.',
    keywords: ['AI API pricing guide', 'what is a token AI', 'input vs output tokens', 'cheapest AI API', 'GPT-4 vs Claude', 'AI cost calculator', 'LLM token pricing'],
    alternates: {
      canonical: `${BASE}/${locale}/how-to-use`,
      languages: {
        en: `${BASE}/en/how-to-use`,
        ko: `${BASE}/ko/how-to-use`,
        ja: `${BASE}/ja/how-to-use`,
        zh: `${BASE}/zh/how-to-use`,
        es: `${BASE}/es/how-to-use`,
        fr: `${BASE}/fr/how-to-use`,
        de: `${BASE}/de/how-to-use`,
        pt: `${BASE}/pt/how-to-use`,
      },
    },
  };
}

const faqs = [
  {
    q: 'What is a token in AI?',
    a: 'A token is the basic unit of text that AI language models process. Roughly speaking, one token equals about 4 characters or 0.75 words in English. The sentence "Hello, how are you?" is approximately 5 tokens. Different languages tokenize differently — for example, CJK (Chinese, Japanese, Korean) characters often require more tokens per word than English. When you send a message to an AI API, both your input and the model\'s response are measured in tokens, and you\'re billed for both.',
  },
  {
    q: 'How is AI API pricing calculated?',
    a: 'AI API pricing is typically measured per 1 million tokens (1M tokens). You pay separately for input tokens (the text you send to the model, including system prompts and conversation history) and output tokens (the text the model generates in response). For example, if a model costs $3.00 per 1M input tokens and $15.00 per 1M output tokens, and you send 10,000 input tokens and receive 2,000 output tokens, your cost is: (10,000 / 1,000,000) × $3.00 + (2,000 / 1,000,000) × $15.00 = $0.03 + $0.03 = $0.06.',
  },
  {
    q: 'What is the difference between input and output tokens?',
    a: 'Input tokens are everything you send to the model: your system prompt, conversation history, user messages, and any context or documents you include. Output tokens are the tokens the model generates in its response. Output tokens almost always cost more than input tokens — typically 3–5× more — because generating text requires more compute than processing it. When optimizing AI costs, reducing your system prompt length and summarizing conversation history can significantly cut input token usage.',
  },
  {
    q: 'Which AI API is cheapest?',
    a: 'The cheapest AI API depends on your use case. As of 2026, some of the most cost-effective options include Google Gemini 1.5 Flash (very low cost for high-volume tasks), Meta Llama models via third-party providers (often near-free for moderate usage), and Mistral Small (excellent price-to-performance for European data residency needs). For high-quality reasoning tasks, Claude 3 Haiku and GPT-3.5 Turbo remain competitive. Use the AIPriceBoard comparison table and cost calculator to find the best model for your specific token volume and quality requirements.',
  },
  {
    q: 'What is the difference between GPT-4 Turbo and GPT-4o?',
    a: 'GPT-4 Turbo was OpenAI\'s optimized version of GPT-4 with a 128K context window and improved instruction following, released in late 2023. GPT-4o ("omni") is OpenAI\'s newer multimodal flagship model that can process text, images, and audio natively, while also being significantly faster and cheaper than GPT-4 Turbo. GPT-4o is generally the recommended choice for most use cases, offering better performance at a lower price point. GPT-4o mini is an even more affordable option for simpler tasks.',
  },
  {
    q: 'What is the difference between Claude 3 and Claude 3.5?',
    a: 'Claude 3 was Anthropic\'s initial 2024 model family with three tiers: Haiku (fast, cheap), Sonnet (balanced), and Opus (most capable). Claude 3.5 Sonnet, released mid-2024, significantly improved on Claude 3 Sonnet in coding, reasoning, and instruction following — while maintaining the same price point. Claude 3.5 Haiku brought similar improvements to the smaller model tier. As of 2026, Claude 3.5 Sonnet and Claude 3.5 Haiku are generally preferred over their Claude 3 counterparts for most tasks.',
  },
  {
    q: 'How do I estimate my AI API costs?',
    a: 'To estimate AI API costs: (1) Determine your average input token count — this includes your system prompt, conversation history, and user message. (2) Estimate your average output token count — typical chat responses range from 100–500 tokens; longer tasks like code generation or summaries can be 500–2000+ tokens. (3) Multiply by your expected monthly request volume. (4) Apply the model\'s per-1M-token pricing. Use the AIPriceBoard Cost Calculator to run these numbers for any model. A useful rule of thumb: 1,000 typical chat exchanges (500 input + 200 output tokens each) cost roughly $0.50–$5.00 depending on the model.',
  },
  {
    q: 'What is a context window?',
    a: 'A context window is the maximum number of tokens an AI model can process in a single request — including both your input and its output. If a model has a 128K context window, you can send up to roughly 96,000 words of combined input and output per request. Larger context windows let you include more conversation history, longer documents, or bigger codebases in a single prompt. Models with larger context windows (like Gemini 1.5 Pro with 1M tokens or 2M tokens) are better suited for tasks like analyzing entire books, large codebases, or long video transcripts.',
  },
  {
    q: 'What is the best AI for coding?',
    a: 'As of 2026, the leading AI models for coding tasks are: Claude 3.5 Sonnet (widely regarded as the top choice for code generation, debugging, and refactoring), GPT-4o (strong across languages with good instruction following), and Gemini 1.5 Pro (competitive for code with a very large context window, useful for large codebase analysis). For cost-sensitive coding automation, GPT-4o mini and Claude 3.5 Haiku offer solid code quality at significantly lower prices. Specialized models like Codestral from Mistral are also worth evaluating for code-specific workflows.',
  },
  {
    q: 'How do AI API costs compare to human labor?',
    a: 'AI APIs are dramatically cheaper than human labor for many text-based tasks. At current pricing (2026), generating 1 million tokens with GPT-4o costs around $5–15 — equivalent to roughly 750,000 words of text, or a 3,000-page book. A human writer or analyst producing that volume of content would cost tens of thousands of dollars. For tasks like summarization, translation, classification, and code generation, AI APIs offer 100–1000× cost advantages over human labor. However, human judgment, creativity, accountability, and nuanced understanding remain valuable where accuracy and context are critical.',
  },
];

export default async function HowToUsePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '2rem 1rem 4rem' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '3rem 1rem 2.5rem' }}>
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
          Guide & FAQ
        </div>
        <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 800, color: '#1e1b4b', marginBottom: '1rem', lineHeight: 1.2 }}>
          How to Use AIPriceBoard
        </h1>
        <p style={{ fontSize: '1.125rem', color: '#6b7280', maxWidth: '620px', margin: '0 auto' }}>
          Everything you need to understand AI API pricing — from tokens and context windows to finding the cheapest model for your use case.
        </p>
      </section>

      {/* Quick Start */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '1rem' }}>Quick Start</h2>
        <ol style={{ color: '#6b7280', lineHeight: 2, paddingLeft: '1.25rem' }}>
          <li><strong style={{ color: '#1e1b4b' }}>Browse the pricing table</strong> — View all AI models sorted by provider, with input and output token costs per 1M tokens.</li>
          <li><strong style={{ color: '#1e1b4b' }}>Filter by provider or category</strong> — Narrow down to OpenAI, Anthropic, Google, Meta, Mistral, and more.</li>
          <li><strong style={{ color: '#1e1b4b' }}>Use the Cost Calculator</strong> — Enter your expected token volumes to get an estimated monthly cost for any model.</li>
          <li><strong style={{ color: '#1e1b4b' }}>Compare models side-by-side</strong> — Select up to 4 models to compare pricing, context window, and capabilities.</li>
        </ol>
        <div style={{ marginTop: '1.25rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href={`/${locale}`} style={{ background: '#7c3aed', color: '#fff', padding: '0.6rem 1.25rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem' }}>
            View Pricing Table
          </Link>
          <Link href={`/${locale}/calculator`} style={{ background: '#ede9fe', color: '#7c3aed', padding: '0.6rem 1.25rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem' }}>
            Cost Calculator
          </Link>
        </div>
      </div>

      {/* FAQ */}
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1e1b4b', marginBottom: '1.25rem' }}>
        Frequently Asked Questions
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {faqs.map((faq, i) => (
          <details key={i} className="card" style={{ padding: '1.25rem' }}>
            <summary style={{ fontWeight: 600, color: '#1e1b4b', cursor: 'pointer', fontSize: '1rem', lineHeight: 1.5, listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <span>{faq.q}</span>
              <span style={{ color: '#7c3aed', flexShrink: 0, fontSize: '1.2rem' }}>+</span>
            </summary>
            <p style={{ color: '#6b7280', lineHeight: 1.8, fontSize: '0.9rem', marginTop: '1rem', marginBottom: 0 }}>
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
