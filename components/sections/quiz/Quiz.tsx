// PATH: components/sections/quiz/Quiz.tsx
'use client';

import { useState, useMemo } from 'react';
import {
  BookOpen, Target, Zap, BarChart2, Globe,
  Star, Users, Clock, ArrowRight, Play,
  Unlock, Lock, ChevronDown, Search, X,
  Award, TrendingUp, Filter, CheckCircle2,
  Radio, Layers, SlidersHorizontal,
} from 'lucide-react';
import { allMockTests } from '@/lib/data';
import { formatCount } from '@/lib/utils';
import type { ExamType, DifficultyLevel, TestType } from '@/types';
import type { MockTest } from '@/types/index';

// ─── Filter types ──────────────────────────────────────────────
type ExamFilter   = 'All' | ExamType;
type TypeFilter   = 'All' | TestType;
type LevelFilter  = 'All' | DifficultyLevel;
type SortOption   = 'most-attempted' | 'highest-rated' | 'most-free';

// ─── Config 
const EXAM_TABS: { label: ExamFilter; color: string }[] = [
  { label: 'All',      color: '' },
  { label: 'SBI-PO',  color: 'bg-blue-600 text-white' },
  { label: 'IBPS-PO', color: 'bg-[var(--color-gold)] text-white' },
];

const TYPE_TABS: { label: TypeFilter; Icon: React.ElementType }[] = [
  { label: 'All',        Icon: Globe    },
  { label: 'Full Mock',  Icon: Layers   },
  { label: 'Prelims',    Icon: Zap      },
  { label: 'Mains',      Icon: Target   },
  { label: 'Sectional',  Icon: BarChart2 },
  { label: 'Topic Wise', Icon: BookOpen },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'most-attempted', label: 'Most Attempted' },
  { value: 'highest-rated',  label: 'Highest Rated'  },
  { value: 'most-free',      label: 'Most Free Tests' },
];

const DIFFICULTY_OPTS: { label: LevelFilter; cls: string }[] = [
  { label: 'All',    cls: '' },
  { label: 'Easy',   cls: 'text-emerald-700' },
  { label: 'Medium', cls: 'text-amber-700'   },
  { label: 'Hard',   cls: 'text-red-700'     },
];

// ─── Helpers ───────────────────────────────────────────────────
function difficultyMeta(d: DifficultyLevel) {
  if (d === 'Easy')   return { cls: 'bg-emerald-50 text-emerald-700 border-emerald-100' };
  if (d === 'Hard')   return { cls: 'bg-red-50 text-red-700 border-red-100'             };
  return                     { cls: 'bg-amber-50 text-amber-700 border-amber-100'        };
}

function examBadgeCls(exam: ExamType) {
  return exam === 'SBI-PO'
    ? 'bg-blue-600 text-white'
    : 'bg-[var(--color-gold)] text-white';
}

function typeBadgeCls(type: TestType) {
  const map: Record<string, string> = {
    'Full Mock':  'bg-[var(--color-navy)] text-white',
    'Prelims':    'bg-blue-50 text-blue-700 border border-blue-100',
    'Mains':      'bg-purple-50 text-purple-700 border border-purple-100',
    'Sectional':  'bg-cyan-50 text-cyan-700 border border-cyan-100',
    'Topic Wise': 'bg-[var(--color-sky)] text-[var(--color-blue)] border border-blue-100',
  };
  return map[type] ?? 'bg-gray-50 text-gray-600';
}

function renderStars(rating: number) {
  return Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      className="w-3 h-3"
      fill={i < Math.round(rating) ? 'currentColor' : 'none'}
    />
  ));
}

// ─── Main Component ────────────────────────────────────────────
export default function Quiz() {
  const [examFilter,  setExamFilter]  = useState<ExamFilter>('All');
  const [typeFilter,  setTypeFilter]  = useState<TypeFilter>('All');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('All');
  const [freeOnly,    setFreeOnly]    = useState(false);
  const [sortBy,      setSortBy]      = useState<SortOption>('most-attempted');
  const [search,      setSearch]      = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = [...allMockTests];

    if (examFilter  !== 'All')   list = list.filter(t => t.exam      === examFilter);
    if (typeFilter  !== 'All')   list = list.filter(t => t.type      === typeFilter);
    if (levelFilter !== 'All')   list = list.filter(t => t.difficulty === levelFilter);
    if (freeOnly)                list = list.filter(t => t.freeTests > 0);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q)) ||
        (t.subject ?? '').toLowerCase().includes(q),
      );
    }

    list.sort((a, b) => {
      if (sortBy === 'most-attempted') return b.totalAttempts - a.totalAttempts;
      if (sortBy === 'highest-rated')  return b.rating - a.rating;
      return b.freeTests - a.freeTests;
    });

    return list;
  }, [examFilter, typeFilter, levelFilter, freeOnly, sortBy, search]);

  const liveCount = allMockTests.filter(t => t.isLive).length;

  return (
    <div className="bg-white min-h-screen">

      {/* ── Sticky top bar (type tabs) ─────────────────────────── */}
      <div
        className="sticky top-[64px] z-30 bg-white border-b border-[var(--color-gray-100)]"
        style={{ boxShadow: '0 2px 12px rgba(13,27,62,0.06)' }}
      >
        <div className="container-custom">
          <div className="flex items-center gap-2.5 py-3 overflow-x-auto scroll-hide">

            {/* Live pill */}
            {liveCount > 0 && (
              <>
                <span className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 border border-red-100 text-[11px] font-bold text-red-600">
                  <span className="quiz-live-dot" />
                  {liveCount} Live
                </span>
                <div className="w-px h-5 bg-[var(--color-gray-200)] flex-shrink-0" />
              </>
            )}

            {/* Type filter tabs */}
            {TYPE_TABS.map(({ label, Icon }) => {
              const isActive = typeFilter === label;
              const count = label === 'All'
                ? allMockTests.length
                : allMockTests.filter(t => t.type === label).length;

              return (
                <button
                  key={label}
                  onClick={() => setTypeFilter(label)}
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
                    isActive ? 'bg-white/20 text-white' : 'bg-[var(--color-gray-100)] text-[var(--color-gray-400)]'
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

        {/* ── Secondary filter row ────────────────────────────── */}
        <div className="flex flex-wrap items-center gap-3 mb-6">

          {/* Exam pills */}
          <div className="flex gap-1.5">
            {EXAM_TABS.map(({ label, color }) => {
              const isActive = examFilter === label;
              return (
                <button
                  key={label}
                  onClick={() => setExamFilter(label)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all duration-200 ${
                    isActive
                      ? (label === 'All'
                          ? 'text-white'
                          : color)
                      : 'border border-[var(--color-gray-200)] text-[var(--color-gray-600)] hover:border-[var(--color-gray-300)]'
                  }`}
                  style={isActive && label === 'All' ? {
                    background: 'linear-gradient(135deg, var(--color-navy), var(--color-blue))',
                  } : {}}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="w-px h-5 bg-[var(--color-gray-200)] hidden sm:block" />

          {/* Difficulty pills */}
          <div className="flex gap-1.5">
            {DIFFICULTY_OPTS.map(({ label, cls }) => (
              <button
                key={label}
                onClick={() => setLevelFilter(label)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all duration-200 ${
                  levelFilter === label
                    ? 'bg-[var(--color-navy)] text-white'
                    : `border border-[var(--color-gray-200)] text-[var(--color-gray-600)] hover:border-[var(--color-gray-300)] ${cls}`
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="w-px h-5 bg-[var(--color-gray-200)] hidden sm:block" />

          {/* Free Only toggle */}
          <button
            onClick={() => setFreeOnly(v => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all duration-200 ${
              freeOnly
                ? 'bg-emerald-600 text-white'
                : 'border border-[var(--color-gray-200)] text-[var(--color-gray-600)] hover:border-emerald-400 hover:text-emerald-700'
            }`}
          >
            <Unlock className="w-3.5 h-3.5" />
            Free Only
          </button>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Search */}
          <div className="relative flex items-center">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--color-gray-400)] pointer-events-none" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search tests…"
              className="pl-8 pr-8 py-1.5 text-xs border border-[var(--color-gray-200)] rounded-full bg-[var(--color-gray-50)] focus:outline-none focus:ring-1 focus:ring-[var(--color-blue)] focus:border-[var(--color-blue)] w-40 sm:w-52 text-[var(--color-navy)] placeholder:text-[var(--color-gray-400)] transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--color-gray-400)] hover:text-[var(--color-navy)]"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as SortOption)}
              className="appearance-none pl-3 pr-7 py-1.5 text-xs font-semibold border border-[var(--color-gray-200)] rounded-full bg-white text-[var(--color-navy)] focus:outline-none focus:ring-1 focus:ring-[var(--color-blue)] cursor-pointer"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-[var(--color-gray-400)] pointer-events-none" />
          </div>
        </div>

        {/* Results meta */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-xs text-[var(--color-gray-400)]">
            <span className="font-bold text-[var(--color-navy)]">{filtered.length}</span>{' '}
            test series found
            {(examFilter !== 'All' || typeFilter !== 'All') && (
              <button
                onClick={() => { setExamFilter('All'); setTypeFilter('All'); setLevelFilter('All'); setFreeOnly(false); setSearch(''); }}
                className="ml-2 text-[var(--color-blue)] font-semibold hover:underline"
              >
                Clear filters
              </button>
            )}
          </p>
        </div>

        {/* ── Grid ────────────────────────────────────────────── */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(test => (
              <MockTestCard key={test.id} test={test} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
            <Search className="w-10 h-10 text-[var(--color-gray-200)]" />
            <p className="font-semibold text-[var(--color-gray-400)]">No tests found</p>
            <p className="text-xs text-[var(--color-gray-400)]">Try adjusting your filters or search term</p>
            <button
              onClick={() => { setExamFilter('All'); setTypeFilter('All'); setLevelFilter('All'); setFreeOnly(false); setSearch(''); }}
              className="mt-1 text-xs font-semibold text-[var(--color-blue)] hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>

      {/* Scoped styles */}
      <style>{`
        .quiz-live-dot {
          display:inline-block; width:7px; height:7px;
          background:#ef4444; border-radius:50%;
          animation:quiz-pulse 1.5s ease-in-out infinite;
        }
        @keyframes quiz-pulse {
          0%,100%{opacity:1;transform:scale(1);}
          50%{opacity:.5;transform:scale(1.5);}
        }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────
// Mock Test Card
// ─────────────────────────────────────────
function MockTestCard({ test }: { test: MockTest }) {
  const dm = difficultyMeta(test.difficulty);

  return (
    <article
      className="group bg-white rounded-2xl flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 relative"
      style={{
        border: test.isPremium
          ? '1.5px solid rgba(212,160,23,0.3)'
          : '1px solid var(--color-gray-100)',
        borderTop: `3px solid ${test.isPremium ? 'var(--color-gold)' : 'var(--color-blue)'}`,
        boxShadow: 'var(--shadow-card)',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-hover)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-card)';
      }}
    >
      {/* Premium ribbon */}
      {test.isPremium && (
        <div
          className="absolute top-3.5 right-0 px-3 py-0.5 text-[9px] font-black uppercase tracking-widest text-white rounded-l-full"
          style={{ background: 'linear-gradient(135deg, var(--color-gold), var(--color-gold-bright))' }}
        >
          Premium
        </div>
      )}

      <div className="p-4 pb-3 flex flex-col gap-3 flex-1">

        {/* Badge row */}
        <div className="flex flex-wrap gap-1.5 pr-14">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wide ${examBadgeCls(test.exam)}`}>
            {test.exam}
          </span>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${typeBadgeCls(test.type)}`}>
            {test.type}
          </span>
          {test.isLive && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-600 border border-red-100">
              <span className="quiz-live-dot" style={{ width: 5, height: 5 }} />
              LIVE
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-[13px] font-bold leading-snug text-[var(--color-navy)] line-clamp-2 group-hover:text-[var(--color-blue)] transition-colors duration-200">
          {test.title}
        </h3>

        {/* Description */}
        <p className="text-[11px] text-[var(--color-gray-600)] leading-relaxed line-clamp-2">
          {test.description}
        </p>

        {/* Subject chip */}
        {test.subject && (
          <span className="self-start inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[var(--color-sky)] text-[var(--color-blue)] border border-blue-100">
            <BookOpen className="w-3 h-3" />
            {test.subject}
          </span>
        )}

        {/* Rating + Attempts */}
        <div className="flex items-center gap-3 text-[var(--color-gold)] flex-wrap">
          <span className="inline-flex items-center gap-0.5 text-xs font-bold">
            {renderStars(test.rating)}
            <span className="ml-1 text-[var(--color-navy)]">{test.rating}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--color-gray-400)]">
            <Users className="w-3 h-3" />
            {formatCount(test.totalAttempts)}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {test.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-[9px] font-semibold text-[var(--color-gray-400)] bg-[var(--color-gray-50)] border border-[var(--color-gray-100)] rounded px-1.5 py-0.5">
              {tag}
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
          { Icon: BookOpen, label: 'Questions', value: test.totalQuestions },
          { Icon: Clock,    label: 'Duration',  value: `${test.duration}m` },
          { Icon: Unlock,   label: 'Free Tests', value: test.freeTests > 0 ? `${test.freeTests} Free` : 'Premium' },
        ].map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col items-center py-2.5 gap-0.5 ${i < 2 ? 'border-r border-[var(--color-gray-100)]' : ''}`}
          >
            <span
              className="text-sm font-extrabold leading-none"
              style={{ color: 'var(--color-gold)' }}
            >
              {s.value}
            </span>
            <span className="text-[9px] text-[var(--color-gray-400)] uppercase tracking-wide">
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* ── Difficulty + Year ── */}
      <div className="px-4 py-2.5 flex items-center gap-2 flex-wrap">
        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${dm.cls}`}>
          {test.difficulty}
        </span>
        <span className="text-[10px] text-[var(--color-gray-400)]">
          {test.year}
        </span>
        {test.languages.map(l => (
          <span key={l} className="text-[10px] text-[var(--color-gray-400)] bg-[var(--color-gray-50)] border border-[var(--color-gray-200)] rounded px-1.5 py-0.5">
            {l}
          </span>
        ))}
      </div>

      {/* ── CTA ── */}
      <div className="px-4 pb-4 flex gap-2">
        {test.freeTests > 0 && (
          <a
            href="https://app.prepbanker.com/register"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, var(--color-blue) 0%, var(--color-navy) 100%)',
              boxShadow: '0 4px 14px rgba(27,110,181,0.3)',
            }}
          >
            <Play className="w-3 h-3" fill="currentColor" strokeWidth={0} />
            Start Free
          </a>
        )}
        <a
          href="/mock-tests"
          className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 hover:bg-[var(--color-sky)] active:scale-[0.98] ${
            test.freeTests > 0
              ? 'px-3 border border-[var(--color-gray-200)] text-[var(--color-navy)]'
              : 'flex-1 border border-[var(--color-gray-200)] text-[var(--color-navy)] hover:border-[var(--color-blue)] hover:text-[var(--color-blue)]'
          }`}
        >
          {test.freeTests > 0 ? (
            <ArrowRight className="w-3.5 h-3.5" />
          ) : (
            <>View Tests <ArrowRight className="w-3 h-3" /></>
          )}
        </a>
      </div>
    </article>
  );
}