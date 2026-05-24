// PATH: app/quiz/page.tsx
import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Quiz from '@/components/sections/quiz/Quiz';
import FAQSection from '@/components/sections/home/FAQSection';
import { Breadcrumb } from '@/components/ui';
import { generatePageMeta, BreadcrumbSchema } from '@/components/seo';
import {
  BookOpen, Target, Zap, BarChart2,
  Users, CheckCircle2, TrendingUp,
  Star, Award, Clock, Layers,
} from 'lucide-react';
import { quizStats, quizCategories } from '@/lib/data/quiz';

export const metadata: Metadata = generatePageMeta({
  title: 'Mock Test Series – SBI PO & IBPS PO Quiz Practice',
  description:
    'Attempt full mock tests, sectional quizzes, and topic-wise practice for SBI PO and IBPS PO on PrepBanker. Free and premium test series with detailed analytics.',
  path: '/quiz',
  keywords: [
    'SBI PO mock test',
    'IBPS PO quiz',
    'banking mock test series',
    'free banking quiz',
    'SBI PO practice test',
    'IBPS PO test series',
  ],
});

// ─── Stats from quiz data ─────────────────
const totalTests    = quizStats.totalQuizSeries;
const totalAttempts = quizStats.totalAttempts;
const freeCount     = quizStats.freeQuizSeries;
const avgRating     = quizStats.avgRating;

// ─── Category icon + accent maps ─────────
const CATEGORY_ICON_MAP: Record<string, React.ElementType> = {
  'Quantitative Aptitude': BarChart2,
  'Reasoning Ability':     Target,
  'English Language':      BookOpen,
  'General Awareness':     Award,
  'Banking Awareness':     Layers,
  'Data Interpretation':   TrendingUp,
  'Computer Aptitude':     Clock,
  'Current Affairs':       Zap,
};

const CATEGORY_ACCENT_MAP: Record<string, { color: string; accent: string }> = {
  'Quantitative Aptitude': { color: 'bg-blue-600 text-white',    accent: 'border-blue-600'    },
  'Reasoning Ability':     { color: 'bg-purple-600 text-white',  accent: 'border-purple-600'  },
  'English Language':      { color: 'bg-emerald-600 text-white', accent: 'border-emerald-600' },
  'General Awareness':     { color: 'bg-amber-500 text-white',   accent: 'border-amber-500'   },
  'Banking Awareness':     { color: 'bg-cyan-600 text-white',    accent: 'border-cyan-600'    },
  'Data Interpretation':   { color: 'bg-rose-600 text-white',    accent: 'border-rose-600'    },
  'Computer Aptitude':     { color: 'bg-indigo-600 text-white',  accent: 'border-indigo-600'  },
  'Current Affairs':       { color: 'bg-teal-600 text-white',    accent: 'border-teal-600'    },
};

const CATEGORIES = quizCategories.map(cat => ({
  Icon:   CATEGORY_ICON_MAP[cat.label] ?? BookOpen,
  label:  cat.shortLabel,
  count:  cat.totalQuizzes,
  color:  CATEGORY_ACCENT_MAP[cat.label]?.color  ?? 'bg-gray-600 text-white',
  accent: CATEGORY_ACCENT_MAP[cat.label]?.accent ?? 'border-gray-400',
}));

// ─── Hero trust badges ────────────────────
const TRUST = [
  { Icon: Star,         label: 'Expert-curated questions'      },
  { Icon: CheckCircle2, label: 'Latest 2026 exam pattern'       },
  { Icon: TrendingUp,   label: 'Detailed performance analytics' },
  { Icon: Award,        label: 'Free tests, no card required'   },
];

// ─── Format number helper ─────────────────
function fmtNum(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M+`;
  if (n >= 1_000)     return `${Math.round(n / 1_000)}K+`;
  return `${n}+`;
}

export default function QuizPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home',       href: '/' },
          { name: 'Mock Tests', href: '/quiz' },
        ]}
      />

      <Header />

      <main className="bg-[var(--color-off-white)] min-h-screen">

        {/* ════════════════════════════════════════
            HERO SECTION
        ════════════════════════════════════════ */}
        <section className="relative overflow-hidden bg-[var(--color-navy-deep)]">

          {/* Decorative background blobs */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, var(--color-blue) 0%, transparent 70%)' }} />
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, var(--color-gold) 0%, transparent 70%)' }} />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-40 opacity-5"
              style={{ background: 'radial-gradient(ellipse, var(--color-blue-bright) 0%, transparent 70%)' }} />
            {/* Subtle grid */}
            <div className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: 'linear-gradient(var(--color-gray-200) 1px, transparent 1px), linear-gradient(90deg, var(--color-gray-200) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }} />
          </div>

          <div className="container-custom relative z-10 pt-6 pb-10">

            {/* Breadcrumb */}
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'Mock Tests' },
              ]}
            />

            {/* ── Two-col layout on lg+ ─────────────────── */}
            <div className="mt-6 flex flex-col lg:flex-row lg:items-center lg:gap-12">

              {/* LEFT – headline + trust */}
              <div className="flex-1 min-w-0">

                {/* Pill badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                  bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/25 mb-4">
                  <Star className="w-3.5 h-3.5 text-[var(--color-gold-bright)]" fill="currentColor" />
                  <span className="text-[11px] font-bold text-[var(--color-gold-bright)] uppercase tracking-widest">
                    {avgRating} Rated · India&apos;s #1 Banking Quiz Platform
                  </span>
                </div>

                {/* Headline */}
                <h1
                  className="font-extrabold leading-tight text-white"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.85rem, 5vw, 3rem)',
                  }}
                >
                  Practice Smarter,{' '}
                  <span className="text-gold-gradient">Score Higher</span>
                </h1>

                <p className="mt-3 max-w-lg text-sm leading-relaxed"
                  style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Attempt {totalTests}+ mock tests, sectional drills, and topic-wise quizzes
                  crafted for SBI PO &amp; IBPS PO 2026. Real exam feel. Instant analytics.
                </p>

                {/* Trust row */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TRUST.map(({ Icon, label }) => (
                    <div key={label}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}>
                      <Icon className="w-4 h-4 flex-shrink-0 text-[var(--color-gold-bright)]" />
                      <span className="text-[12px] font-medium text-white/75">{label}</span>
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="https://app.prepbanker.com/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl
                      text-sm font-bold text-white transition-all duration-200
                      hover:opacity-90 hover:-translate-y-0.5 active:scale-95"
                    style={{
                      background: 'linear-gradient(135deg, var(--color-blue) 0%, var(--color-navy-light) 100%)',
                      boxShadow: '0 4px 18px rgba(27,110,181,0.4)',
                    }}
                  >
                    <Zap className="w-4 h-4" />
                    Start Free Test
                  </a>
                  <a
                    href="#test-series"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl
                      text-sm font-bold transition-all duration-200
                      hover:-translate-y-0.5 active:scale-95"
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      color: 'rgba(255,255,255,0.85)',
                    }}
                  >
                    Browse All Tests
                  </a>
                </div>
              </div>

              {/* RIGHT – stat cards */}
              <div className="mt-10 lg:mt-0 flex-shrink-0 w-full lg:w-auto">
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:w-72">
                  {[
                    { value: fmtNum(totalAttempts), label: 'Tests Attempted',  Icon: Users,    gradient: 'from-blue-600 to-blue-800'            },
                    { value: `${freeCount}`,         label: 'Free Test Series', Icon: BookOpen, gradient: 'from-emerald-500 to-emerald-700'       },
                    { value: `${totalTests}+`,       label: 'Test Series',      Icon: Layers,   gradient: 'from-purple-600 to-purple-800'         },
                    { value: `${avgRating}/5`,       label: 'Avg Rating',       Icon: Star,     gradient: 'from-[var(--color-gold)] to-amber-600' },
                  ].map(({ value, label, Icon, gradient }) => (
                    <div
                      key={label}
                      className={`relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br ${gradient}`}
                      style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.25)' }}
                    >
                      <div className="absolute -bottom-3 -right-3 opacity-15">
                        <Icon className="w-14 h-14 text-white" />
                      </div>
                      <p className="text-2xl font-black text-white leading-none">{value}</p>
                      <p className="mt-1 text-[11px] font-semibold text-white/70">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Category strip ─────────────────────────── */}
            <div className="mt-10 pt-8 border-t border-white/8">
              <p className="text-[11px] font-bold uppercase tracking-widest text-white/35 mb-4">
                Browse by Category
              </p>
              <div className="flex flex-wrap gap-2.5">
                {CATEGORIES.map(({ Icon, label, count, color, accent }) => (
                  <a
                    key={label}
                    href="#test-series"
                    className={`inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5
                      rounded-full border text-[12px] font-bold
                      transition-all duration-200 hover:-translate-y-0.5 ${accent}`}
                    style={{ background: 'rgba(255,255,255,0.06)' }}
                  >
                    <span className={`p-1 rounded-full ${color}`}>
                      <Icon className="w-3 h-3" />
                    </span>
                    <span className="text-white/80">{label}</span>
                    <span className="text-white/40 text-[10px]">{count}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom fade into page bg */}
          <div className="h-6 bg-gradient-to-b from-transparent to-[var(--color-off-white)] relative z-10" />
        </section>

        {/* ════════════════════════════════════════
            HOW IT WORKS – strip
        ════════════════════════════════════════ */}
        <section className="bg-white border-b border-[var(--color-gray-100)]">
          <div className="container-custom py-5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {[
                { step: '01', text: 'Pick a test series',       Icon: BookOpen  },
                { step: '02', text: 'Attempt under real timer', Icon: Clock     },
                { step: '03', text: 'Analyse your performance', Icon: BarChart2 },
                { step: '04', text: 'Improve &amp; repeat',     Icon: TrendingUp },
              ].map(({ step, text, Icon }, i, arr) => (
                <div key={step} className="flex items-center gap-2 sm:gap-3 flex-1">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
                        text-xs font-black text-white"
                      style={{ background: 'linear-gradient(135deg, var(--color-blue), var(--color-navy))' }}
                    >
                      {step}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5 text-[var(--color-blue)]" />
                      <span
                        className="text-[12px] font-semibold text-[var(--color-navy)]"
                        dangerouslySetInnerHTML={{ __html: text }}
                      />
                    </div>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-[var(--color-blue)]/30 to-transparent mx-2" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            QUIZ / TEST SERIES GRID
        ════════════════════════════════════════ */}
        <section id="test-series">
          <Quiz />
        </section>

        {/* ════════════════════════════════════════
            BOTTOM CTA BANNER
        ════════════════════════════════════════ */}
        <section className="bg-white border-t border-[var(--color-gray-100)]">
          <div className="container-custom py-10">
            <div
              className="relative overflow-hidden rounded-2xl px-6 py-10 sm:px-12 flex flex-col sm:flex-row
                items-center justify-between gap-6"
              style={{
                background: 'linear-gradient(135deg, var(--color-navy-deep) 0%, var(--color-navy-mid) 100%)',
                boxShadow: 'var(--shadow-hover)',
              }}
            >
              {/* Decorative blob */}
              <div className="absolute right-0 top-0 w-64 h-full opacity-10 pointer-events-none"
                style={{ background: 'radial-gradient(circle at 80% 50%, var(--color-gold) 0%, transparent 70%)' }} />

              <div className="relative z-10 text-center sm:text-left">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--color-gold-bright)] mb-2">
                  Ready to crack SBI / IBPS PO?
                </p>
                <h2
                  className="text-xl sm:text-2xl font-extrabold text-white leading-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Start with 5 Free Full Mocks — No Sign-up Needed
                </h2>
                <p className="mt-2 text-sm text-white/55 max-w-md">
                  Join 50,000+ aspirants who use PrepBanker daily. Free forever for basic access.
                </p>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row gap-3 flex-shrink-0">
                <a
                  href="https://app.prepbanker.com/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl
                    text-sm font-bold text-[var(--color-navy)] whitespace-nowrap
                    transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                  style={{
                    background: 'linear-gradient(135deg, var(--color-gold-bright), var(--color-gold))',
                    boxShadow: 'var(--shadow-gold)',
                  }}
                >
                  <Zap className="w-4 h-4" />
                  Get Started Free
                </a>
                <a
                  href="/mock-tests"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl
                    text-sm font-bold text-white/80 whitespace-nowrap
                    transition-all duration-200 hover:text-white hover:-translate-y-0.5"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.15)',
                  }}
                >
                  View All Tests
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            FAQ SECTION
        ════════════════════════════════════════ */}
        <FAQSection
          filterCategories={['Mock Tests', 'General']}
          defaultCategory="Mock Tests"
        />
      </main>

      <Footer />
    </>
  );
}