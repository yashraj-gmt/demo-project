// PATH: app/current-affairs/page.tsx
import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CurrentAffairs from '@/components/sections/current-affairs/CurrentAffairs';
import FAQSection from '@/components/sections/home/FAQSection';
import { Breadcrumb } from '@/components/ui';
import { generatePageMeta, BreadcrumbSchema } from '@/components/seo';
import {
  Newspaper, TrendingUp, Calendar, BookOpen,
} from 'lucide-react';

export const metadata: Metadata = generatePageMeta({
  title: 'Banking Current Affairs 2026 – Daily & Monthly Updates',
  description:
    'Daily and monthly current affairs for SBI PO and IBPS PO 2026 preparation. Banking awareness, RBI updates, economy & government schemes.',
  path: '/current-affairs',
  keywords: [
    'banking current affairs 2026',
    'SBI PO current affairs',
    'IBPS PO GK',
    'RBI updates',
    'banking awareness',
  ],
});

// ─── Hero stat strip ──────────────────────
const STATS = [
  { Icon: Newspaper,  value: '20+',    label: 'Daily Updates'    },
  { Icon: TrendingUp, value: '10',     label: 'Categories'       },
  { Icon: Calendar,   value: 'Monthly', label: 'Compilations'    },
  { Icon: BookOpen,   value: '100%',   label: 'Exam Relevant'    },
];

export default function CurrentAffairsPage() {
  return (
    <>
      {/* ── JSON-LD Breadcrumb Schema ──────────────────────────── */}
      <BreadcrumbSchema
        items={[
          { name: 'Home',            href: '/' },
          { name: 'Current Affairs', href: '/current-affairs' },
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
          {/* Subtle pattern overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 15% 50%, var(--color-blue) 0%, transparent 55%), radial-gradient(circle at 85% 20%, var(--color-gold) 0%, transparent 40%)',
            }}
          />

          <div className="container-custom relative z-10">
            {/* Breadcrumb */}
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'Current Affairs' },
              ]}
            />

            {/* Headline */}
            <h1
              className="mt-4 font-extrabold leading-tight"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
                color: '#fff',
              }}
            >
              Banking{' '}
              <span className="text-gold-gradient">Current Affairs 2026</span>
            </h1>

            <p
              className="mt-3 max-w-xl text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.62)' }}
            >
              Daily and monthly current affairs curated for SBI PO &amp; IBPS PO
              aspirants. Stay on top of banking news, RBI policy, economy updates,
              and government schemes — all in one place.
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
        </section>

        {/* ── Current Affairs Content ────────────────────────────── */}
        <CurrentAffairs />

        {/* ── FAQ Section ───────────────────────────────────────── */}
        <FAQSection
          filterCategories={['Current Affairs', 'General']}
          defaultCategory="Current Affairs"
        />
      </main>

      <Footer />
    </>
  );
}