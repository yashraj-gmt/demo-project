// PATH: app/live-tests/page.tsx
import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LiveTests from '@/components/sections/live-tests/LiveTests';
import FAQSection from '@/components/sections/home/FAQSection';
import { Breadcrumb } from '@/components/ui';
import { generatePageMeta, BreadcrumbSchema } from '@/components/seo';
import { Radio, Users, Clock, Zap } from 'lucide-react';

export const metadata: Metadata = generatePageMeta({
  title: 'Live Mock Tests – SBI PO & IBPS PO Live Exams',
  description:
    'Join live mock tests for SBI PO and IBPS PO on PrepBanker. Compete in real-time with thousands of banking aspirants and get instant rankings.',
  path: '/live-tests',
  keywords: [
    'live banking mock test',
    'SBI PO live test',
    'IBPS PO live exam',
    'real-time banking test',
  ],
});

// ─── Hero stat strip ──────────────────────
const STATS = [
  { Icon: Radio,  value: '6+',      label: 'Live Tests'         },
  { Icon: Users,  value: '10,000+', label: 'Aspirants Competing' },
  { Icon: Clock,  value: '60–180m', label: 'Test Durations'      },
  { Icon: Zap,    value: 'Free',    label: 'Tests Available'      },
];

export default function LiveTestsPage() {
  return (
    <>
      {/* ── JSON-LD Breadcrumb Schema ──────────────────────────── */}
      <BreadcrumbSchema
        items={[
          { name: 'Home',       href: '/' },
          { name: 'Live Tests', href: '/live-tests' },
        ]}
      />

      <Header />

      <main>
        {/* ── Hero Section ──────────────────────────────────────── */}
        <section
          className="relative overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, var(--color-navy-deep) 0%, var(--color-navy-mid) 100%)',
            padding: '3rem 0 2.5rem',
          }}
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 10% 60%, #ef4444 0%, transparent 45%), radial-gradient(circle at 80% 15%, var(--color-gold) 0%, transparent 40%)',
            }}
          />

          <div className="container-custom relative z-10">
            {/* Breadcrumb */}
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'Live Tests' },
              ]}
            />

            {/* Live badge */}
            <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/15 border border-red-400/25 mb-4">
              <span
                className="w-2 h-2 rounded-full bg-red-400"
                style={{ animation: 'pulse-hero 1.5s ease-in-out infinite' }}
              />
              <span className="text-xs font-bold text-red-300 uppercase tracking-widest">
                Live Now
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-extrabold leading-tight"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
                color: '#fff',
              }}
            >
              Live Mock Tests{' '}
              <span className="text-gold-gradient">Running Now</span>
            </h1>

            <p
              className="mt-3 max-w-xl text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.62)' }}
            >
              Join real-time live mock tests for SBI PO and IBPS PO. Compete with
              thousands of aspirants simultaneously, get instant rankings, and
              experience true exam-day pressure.
            </p>

            {/* Stat strip */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STATS.map(({ Icon, value, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.10)',
                    backdropFilter: 'blur(6px)',
                  }}
                >
                  <span
                    className="flex-shrink-0 p-2 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.10)' }}
                  >
                    <Icon className="w-4 h-4 text-[var(--color-gold-bright)]" />
                  </span>
                  <div>
                    <p className="text-base font-bold text-white leading-none">{value}</p>
                    <p
                      className="text-[10px] font-medium mt-0.5"
                      style={{ color: 'rgba(255,255,255,0.55)' }}
                    >
                      {label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero pulse keyframe */}
          <style>{`
            @keyframes pulse-hero {
              0%,100% { opacity:1; transform:scale(1); }
              50%      { opacity:.5; transform:scale(1.4); }
            }
          `}</style>
        </section>

        {/* ── Live Tests Content ─────────────────────────────────── */}
        <LiveTests />

        {/* ── FAQ Section ───────────────────────────────────────── */}
        <FAQSection
          filterCategories={['Live Tests', 'Mock Tests']}
          defaultCategory="Live Tests"
        />
      </main>

      <Footer />
    </>
  );
}