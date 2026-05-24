// PATH: components/sections/live-tests/LiveTests.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  Play, Clock, CheckCircle2, Radio, Zap, Filter,
  Users, BookOpen, Target, Globe, ArrowRight,
  Lock, Unlock, ChevronRight,
} from 'lucide-react';
import { liveTestsData } from '@/lib/data';
import { formatTimer, randomCountdown } from '@/lib/utils';
import type { LiveTest } from '@/types';

// ─── Tab config ────────────────────────────────────────────────
type LiveTab =
  | 'All Live Tests'
  | 'SBI-PO Live'
  | 'IBPS-PO Live'
  | 'Prelims Tests'
  | 'Mains Tests'
  | 'Free Tests';

const TABS: { label: LiveTab; Icon: React.ElementType }[] = [
  { label: 'All Live Tests', Icon: Globe     },
  { label: 'SBI-PO Live',   Icon: Target    },
  { label: 'IBPS-PO Live',  Icon: Target    },
  { label: 'Prelims Tests', Icon: Zap       },
  { label: 'Mains Tests',   Icon: BookOpen  },
  { label: 'Free Tests',    Icon: Unlock    },
];

// ─── Stable initial timers (module scope) ─────────────────────
const INITIAL_TIMERS: Record<string, number> = {};
liveTestsData.forEach(t => {
  INITIAL_TIMERS[t.id] = randomCountdown(1, 7);
});

// ─── Helpers ───────────────────────────────────────────────────
function difficultyMeta(d: string) {
  if (d === 'Easy') return { cls: 'bg-emerald-50 text-emerald-700 border-emerald-100', dot: '#10b981' };
  if (d === 'Hard') return { cls: 'bg-red-50 text-red-700 border-red-100',         dot: '#ef4444' };
  return                    { cls: 'bg-amber-50 text-amber-700 border-amber-100',   dot: '#f59e0b' };
}

function examColor(exam: string) {
  return exam === 'SBI-PO'
    ? { bg: 'bg-blue-600', text: 'text-white' }
    : { bg: 'bg-[var(--color-gold)]', text: 'text-white' };
}

// ─── Main Component ────────────────────────────────────────────
export default function LiveTests() {
  const [activeTab, setActiveTab]   = useState<LiveTab>('All Live Tests');
  const [timers, setTimers]         = useState<Record<string, number>>(INITIAL_TIMERS);

  /* Restore persisted timers */
  useEffect(() => {
    try {
      const raw = localStorage.getItem('pb_live_timers');
      if (raw) {
        const saved = JSON.parse(raw) as Record<string, number>;
        if (liveTestsData.every(t => saved[t.id] >= 0)) setTimers(saved);
      }
    } catch { /* ignore */ }
  }, []);

  /* Countdown tick */
  useEffect(() => {
    const id = setInterval(() => {
      setTimers(prev => {
        const next = { ...prev };
        Object.keys(next).forEach(k => { if (next[k] > 0) next[k]--; });
        try { localStorage.setItem('pb_live_timers', JSON.stringify(next)); } catch { /* ignore */ }
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const filtered = liveTestsData.filter(t => {
    if (activeTab === 'All Live Tests') return true;
    if (activeTab === 'SBI-PO Live')    return t.exam === 'SBI-PO';
    if (activeTab === 'IBPS-PO Live')   return t.exam === 'IBPS-PO';
    if (activeTab === 'Prelims Tests')  return t.type === 'Prelims';
    if (activeTab === 'Mains Tests')    return t.type === 'Mains';
    if (activeTab === 'Free Tests')     return t.isFree;
    return true;
  });

  const liveCount = filtered.filter(t => (timers[t.id] ?? 0) > 0).length;

  return (
    <div className="bg-white min-h-screen">

      {/* ── Sticky Filter Bar ──────────────────────────────────── */}
      <div
        className="sticky top-[64px] z-30 bg-white border-b border-[var(--color-gray-100)]"
        style={{ boxShadow: '0 2px 12px rgba(13,27,62,0.06)' }}
      >
        <div className="container-custom">
          <div className="flex items-center gap-2.5 py-3 overflow-x-auto scroll-hide">

            {/* Live indicator pill */}
            <span className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 border border-red-100 text-[11px] font-bold text-red-600">
              <span className="live-dot" />
              {liveCount} Live
            </span>

            <div className="w-px h-5 bg-[var(--color-gray-200)] flex-shrink-0" />

            {/* Tabs */}
            {TABS.map(({ label, Icon }) => {
              const isActive = activeTab === label;
              const count = (() => {
                if (label === 'All Live Tests') return liveTestsData.length;
                if (label === 'SBI-PO Live')    return liveTestsData.filter(t => t.exam === 'SBI-PO').length;
                if (label === 'IBPS-PO Live')   return liveTestsData.filter(t => t.exam === 'IBPS-PO').length;
                if (label === 'Prelims Tests')  return liveTestsData.filter(t => t.type === 'Prelims').length;
                if (label === 'Mains Tests')    return liveTestsData.filter(t => t.type === 'Mains').length;
                if (label === 'Free Tests')     return liveTestsData.filter(t => t.isFree).length;
                return 0;
              })();

              return (
                <button
                  key={label}
                  onClick={() => setActiveTab(label)}
                  className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'border border-[var(--color-gray-200)] text-[var(--color-gray-600)] hover:text-[var(--color-navy)] hover:border-[var(--color-gray-300)] hover:bg-[var(--color-gray-50)]'
                  }`}
                  style={isActive ? {
                    background: 'linear-gradient(135deg, var(--color-navy) 0%, var(--color-blue) 100%)',
                  } : {}}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[var(--color-gray-100)] text-[var(--color-gray-400)]'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Content ────────────────────────────────────────────── */}
      <div className="container-custom py-8">

        {/* Results meta */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs text-[var(--color-gray-400)]">
            Showing{' '}
            <span className="font-bold text-[var(--color-navy)]">{filtered.length}</span>{' '}
            test{filtered.length !== 1 ? 's' : ''}
            {activeTab !== 'All Live Tests' && (
              <> in <span className="font-semibold text-[var(--color-blue)]">{activeTab}</span></>
            )}
          </p>
          <span className="text-xs text-[var(--color-gray-400)] flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            Thousands competing live
          </span>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(test => (
              <LiveTestCard
                key={test.id}
                test={test}
                timeLeft={timers[test.id] ?? 0}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
            <Radio className="w-10 h-10 text-[var(--color-gray-200)]" />
            <p className="font-semibold text-[var(--color-gray-400)]">No tests in this category</p>
            <p className="text-xs text-[var(--color-gray-400)]">Check back soon or browse all live tests</p>
            <button
              onClick={() => setActiveTab('All Live Tests')}
              className="mt-1 text-xs font-semibold text-[var(--color-blue)] hover:underline"
            >
              View all tests
            </button>
          </div>
        )}
      </div>

      {/* Live-dot scoped style */}
      <style>{`
        .live-dot {
          display: inline-block;
          width: 7px; height: 7px;
          background: #ef4444;
          border-radius: 50%;
          animation: pulse-live-lt 1.5s ease-in-out infinite;
        }
        @keyframes pulse-live-lt {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:.5; transform:scale(1.5); }
        }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────
// Live Test Card
// ─────────────────────────────────────────
function LiveTestCard({
  test,
  timeLeft,
}: {
  test: LiveTest;
  timeLeft: number;
}) {
  const isExpired = timeLeft <= 0;
  const isUrgent  = timeLeft < 3600 && timeLeft > 0;
  const dm        = difficultyMeta(test.difficulty);
  const ec        = examColor(test.exam);

  return (
    <article
      className={`group relative bg-white rounded-2xl flex flex-col overflow-hidden transition-all duration-250 ${
        isExpired ? 'opacity-60' : 'hover:-translate-y-1'
      }`}
      style={{
        border: `1px solid ${
          isExpired  ? 'var(--color-gray-100)' :
          isUrgent   ? 'rgba(239,68,68,0.25)' :
          'rgba(27,110,181,0.2)'
        }`,
        borderTop: `3px solid ${
          isExpired ? 'var(--color-gray-200)' :
          isUrgent  ? '#ef4444' :
          'var(--color-blue)'
        }`,
        boxShadow: isExpired ? 'none' : 'var(--shadow-card)',
      }}
      onMouseEnter={e => {
        if (!isExpired) (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-hover)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = isExpired ? 'none' : 'var(--shadow-card)';
      }}
    >
      {/* ── Card Header ── */}
      <div className="p-4 pb-3">

        {/* Badge row */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {/* Exam badge */}
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${ec.bg} ${ec.text}`}>
            {test.exam}
          </span>

          {/* Live / Completed */}
          {!isExpired ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-600 border border-red-100">
              <span className="live-dot" style={{ width: 5, height: 5 }} />
              LIVE
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[var(--color-gray-100)] text-[var(--color-gray-400)]">
              <CheckCircle2 className="w-3 h-3" />
              COMPLETED
            </span>
          )}

          {/* Free */}
          {test.isFree && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
              <Unlock className="w-3 h-3" />
              FREE
            </span>
          )}
          {!test.isFree && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[var(--color-gray-50)] text-[var(--color-gray-400)] border border-[var(--color-gray-200)]">
              <Lock className="w-3 h-3" />
              PREMIUM
            </span>
          )}

          {/* Type */}
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100">
            {test.type}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-[13.5px] font-bold leading-snug text-[var(--color-navy)] line-clamp-2 group-hover:text-[var(--color-blue)] transition-colors duration-200 mb-1"
        >
          {test.title}
        </h3>

        {/* Difficulty + languages */}
        <div className="flex flex-wrap items-center gap-1.5 mt-2">
          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${dm.cls}`}>
            {test.difficulty}
          </span>
          {test.languages.map(l => (
            <span
              key={l}
              className="text-[10px] text-[var(--color-gray-500)] bg-[var(--color-gray-50)] border border-[var(--color-gray-200)] rounded-md px-2 py-0.5"
            >
              {l}
            </span>
          ))}
        </div>
      </div>

      {/* ── Stats strip ── */}
      <div
        className="grid grid-cols-3 border-y border-[var(--color-gray-100)]"
        style={{ background: 'var(--color-gray-50)' }}
      >
        {[
          { label: 'Duration',  value: `${test.duration}m`  },
          { label: 'Questions', value: test.totalQuestions   },
          { label: 'Marks',     value: test.totalMarks       },
        ].map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col items-center py-2.5 ${i < 2 ? 'border-r border-[var(--color-gray-100)]' : ''}`}
          >
            <span
              className="text-base font-extrabold leading-none"
              style={{ color: 'var(--color-gold)' }}
            >
              {s.value}
            </span>
            <span className="text-[9px] text-[var(--color-gray-400)] mt-0.5 uppercase tracking-wide">
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* ── Countdown Timer ── */}
      <div className="px-4 py-3">
        {!isExpired ? (
          <div
            className="flex items-center justify-between rounded-xl px-3.5 py-2.5"
            style={{
              background: isUrgent ? '#fff5f5' : 'var(--color-sky)',
              border: `1px solid ${isUrgent ? 'rgba(239,68,68,0.2)' : 'rgba(27,110,181,0.15)'}`,
            }}
          >
            <div>
              <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--color-gray-400)] mb-0.5">
                Ends In
              </p>
              <p
                className="text-xl font-bold tracking-[0.05em] leading-none"
                style={{
                  fontFamily: 'var(--font-mono)',
                  color: isUrgent ? '#ef4444' : 'var(--color-blue)',
                }}
              >
                {formatTimer(timeLeft)}
              </p>
            </div>
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: isUrgent ? '#fee2e2' : '#dbeafe' }}
            >
              <Clock
                className="w-4 h-4"
                style={{ color: isUrgent ? '#ef4444' : 'var(--color-blue)' }}
              />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 text-[var(--color-gray-400)] text-xs py-2 rounded-xl bg-[var(--color-gray-50)] border border-[var(--color-gray-100)]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Test Completed
          </div>
        )}
      </div>

      {/* ── CTA Button ── */}
      <div className="px-4 pb-4 mt-auto">
        <a
          href={isExpired ? undefined : 'https://app.prepbanker.com/register'}
          target={isExpired ? undefined : '_blank'}
          rel="noopener noreferrer"
          aria-disabled={isExpired}
          className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
            isExpired
              ? 'bg-[var(--color-gray-100)] text-[var(--color-gray-400)] cursor-not-allowed pointer-events-none'
              : 'text-white hover:opacity-90 hover:-translate-y-0.5 active:scale-[0.98]'
          }`}
          style={!isExpired ? {
            background: isUrgent
              ? 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)'
              : 'linear-gradient(135deg, var(--color-blue) 0%, var(--color-navy) 100%)',
            boxShadow: isUrgent
              ? '0 4px 14px rgba(239,68,68,0.3)'
              : '0 4px 14px rgba(27,110,181,0.3)',
          } : undefined}
        >
          {isExpired ? (
            'Test Ended'
          ) : (
            <>
              <Play className="w-3.5 h-3.5" fill="currentColor" strokeWidth={0} />
              {test.isFree ? 'Start Free Test' : 'Join Now'}
              <ChevronRight className="w-3.5 h-3.5" />
            </>
          )}
        </a>
      </div>
    </article>
  );
}