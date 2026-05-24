// PATH: components/sections/current-affairs/CurrentAffairs.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Globe, Building2, Landmark, TrendingUp, Flag, Award,
  BookOpen, BarChart2, Calendar, Clock, Search, X,
  ChevronRight, Star, ArrowRight, Flame, AlertCircle,
  CheckCircle2, Tag, Newspaper,
} from 'lucide-react';
import { currentAffairs } from '@/lib/data';
import type { CACategory, CurrentAffair, ImportanceLevel } from '@/types';

// ─── Category config ───────────────────────────────────────────
const CATEGORIES: { label: CACategory; Icon: React.ElementType }[] = [
  { label: 'All Updates',        Icon: Globe      },
  { label: 'Banking Awareness',  Icon: Building2  },
  { label: 'RBI Updates',        Icon: Landmark   },
  { label: 'Economy & Finance',  Icon: TrendingUp },
  { label: 'Government Schemes', Icon: Flag       },
  { label: 'International Affairs', Icon: Globe   },
  { label: 'Static GK',         Icon: BookOpen   },
  { label: 'Important Days',    Icon: Calendar   },
  { label: 'Awards & Honors',   Icon: Award      },
  { label: 'Reports & Indexes', Icon: BarChart2  },
];

// ─── Helpers ───────────────────────────────────────────────────
function importanceMeta(level: ImportanceLevel) {
  switch (level) {
    case 'High':   return { cls: 'bg-red-50 text-red-600 border border-red-100',    Icon: Flame,        label: 'High' };
    case 'Medium': return { cls: 'bg-amber-50 text-amber-600 border border-amber-100', Icon: AlertCircle,  label: 'Medium' };
    case 'Low':    return { cls: 'bg-emerald-50 text-emerald-600 border border-emerald-100', Icon: CheckCircle2, label: 'Low' };
  }
}

function categoryStyle(cat: CACategory): string {
  const map: Partial<Record<CACategory, string>> = {
    'RBI Updates':           'bg-blue-50 text-blue-700 border border-blue-100',
    'Economy & Finance':     'bg-amber-50 text-amber-700 border border-amber-100',
    'Banking Awareness':     'bg-[var(--color-sky)] text-[var(--color-blue)] border border-blue-100',
    'Government Schemes':    'bg-purple-50 text-purple-700 border border-purple-100',
    'International Affairs': 'bg-teal-50 text-teal-700 border border-teal-100',
    'Static GK':             'bg-indigo-50 text-indigo-700 border border-indigo-100',
    'Important Days':        'bg-rose-50 text-rose-700 border border-rose-100',
    'Awards & Honors':       'bg-yellow-50 text-yellow-700 border border-yellow-100',
    'Reports & Indexes':     'bg-cyan-50 text-cyan-700 border border-cyan-100',
  };
  return map[cat] ?? 'bg-gray-50 text-gray-600 border border-gray-100';
}

// ─── Main Component ────────────────────────────────────────────
export default function CurrentAffairs() {
  const [activeCategory, setActiveCategory] = useState<CACategory>('All Updates');
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState<CurrentAffair | null>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  /* Close drawer on Escape */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  /* Lock body scroll when drawer open */
  useEffect(() => {
    document.body.style.overflow = selectedItem ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedItem]);

  const filtered = currentAffairs.filter(ca => {
    const matchesCat = activeCategory === 'All Updates' || ca.category === activeCategory;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      ca.title.toLowerCase().includes(q) ||
      ca.summary.toLowerCase().includes(q) ||
      ca.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const featured = filtered.filter(ca => ca.isFeatured);
  const regular  = filtered.filter(ca => !ca.isFeatured);

  return (
    <div className="bg-white min-h-screen">

      {/* ── Sticky Category + Search Bar ───────────────────────── */}
      <div
        ref={stickyRef}
        className="sticky top-[64px] z-30 bg-white border-b border-[var(--color-gray-100)]"
        style={{ boxShadow: '0 2px 12px rgba(13,27,62,0.06)' }}
      >
        <div className="container-custom">
          <div className="flex items-center gap-2.5 py-3 overflow-x-auto scroll-hide">

            {/* Search – hidden on tiny mobile, shown md+ */}
            <div className="relative flex-shrink-0 hidden md:flex items-center">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--color-gray-400)] pointer-events-none" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search updates…"
                className="pl-8 pr-8 py-1.5 text-xs border border-[var(--color-gray-200)] rounded-full bg-[var(--color-gray-50)] focus:outline-none focus:ring-1 focus:ring-[var(--color-blue)] focus:border-[var(--color-blue)] w-44 text-[var(--color-navy)] placeholder:text-[var(--color-gray-400)] transition-all"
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

            {/* Separator */}
            <div className="hidden md:block w-px h-5 bg-[var(--color-gray-200)] flex-shrink-0" />

            {/* Category pills */}
            {CATEGORIES.map(({ label, Icon }) => {
              const isActive = activeCategory === label;
              const count =
                label === 'All Updates'
                  ? currentAffairs.length
                  : currentAffairs.filter(ca => ca.category === label).length;

              return (
                <button
                  key={label}
                  onClick={() => setActiveCategory(label)}
                  className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'border border-[var(--color-gray-200)] text-[var(--color-gray-600)] hover:text-[var(--color-navy)] hover:border-[var(--color-gray-300)] hover:bg-[var(--color-gray-50)]'
                  }`}
                  style={
                    isActive
                      ? { background: 'linear-gradient(135deg, var(--color-navy) 0%, var(--color-blue) 100%)' }
                      : {}
                  }
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                  {count > 0 && (
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[var(--color-gray-100)] text-[var(--color-gray-400)]'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Content area ───────────────────────────────────────── */}
      <div className="container-custom py-8">

        {/* Results meta + mobile search */}
        <div className="flex items-center justify-between mb-6 gap-4">
          <p className="text-xs text-[var(--color-gray-400)]">
            Showing{' '}
            <span className="font-bold text-[var(--color-navy)]">{filtered.length}</span>{' '}
            result{filtered.length !== 1 ? 's' : ''}
            {activeCategory !== 'All Updates' && (
              <>
                {' '}in{' '}
                <span className="font-semibold text-[var(--color-blue)]">{activeCategory}</span>
              </>
            )}
          </p>

          {/* Mobile search */}
          <div className="relative flex items-center md:hidden">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--color-gray-400)] pointer-events-none" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search…"
              className="pl-8 pr-3 py-1.5 text-xs border border-[var(--color-gray-200)] rounded-full focus:outline-none focus:ring-1 focus:ring-[var(--color-blue)] w-32 bg-[var(--color-gray-50)] text-[var(--color-navy)]"
            />
          </div>
        </div>

        {/* ── Featured Grid ─────────────────────────────────────── */}
        {featured.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-[var(--color-gold)]" fill="currentColor" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-gray-400)]">
                Featured Updates
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featured.map(ca => (
                <CACard
                  key={ca.id}
                  ca={ca}
                  featured
                  onReadMore={() => setSelectedItem(ca)}
                />
              ))}
            </div>
          </section>
        )}

        {/* ── Latest Grid ───────────────────────────────────────── */}
        {regular.length > 0 && (
          <section>
            {featured.length > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <Newspaper className="w-4 h-4 text-[var(--color-gray-400)]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-gray-400)]">
                  Latest Updates
                </span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {regular.map(ca => (
                <CACard key={ca.id} ca={ca} onReadMore={() => setSelectedItem(ca)} />
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
            <Search className="w-10 h-10 text-[var(--color-gray-200)]" />
            <p className="font-semibold text-[var(--color-gray-400)]">No updates found</p>
            <p className="text-xs text-[var(--color-gray-400)]">
              Try a different category or clear your search
            </p>
            {search && (
              <button
                onClick={() => setSearch('')}
                className="mt-1 text-xs font-semibold text-[var(--color-blue)] hover:underline"
              >
                Clear search
              </button>
            )}
          </div>
        )}
      </div>

      {/* ── Detail Drawer ─────────────────────────────────────── */}
      {selectedItem && (
        <DetailDrawer item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  );
}

// ─────────────────────────────────────────
// CA Card
// ─────────────────────────────────────────
function CACard({
  ca,
  featured,
  onReadMore,
}: {
  ca: CurrentAffair;
  featured?: boolean;
  onReadMore: () => void;
}) {
  const imp = importanceMeta(ca.importance);
  const ImpIcon = imp.Icon;

  return (
    <article
      className={`group bg-white rounded-xl flex flex-col transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
        featured
          ? 'border-2 border-[rgba(212,160,23,0.25)]'
          : 'border border-[var(--color-gray-100)]'
      }`}
      style={{ boxShadow: 'var(--shadow-card)' }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-hover)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-card)';
      }}
      onClick={onReadMore}
    >
      {/* Featured accent bar */}
      {featured && (
        <div
          className="h-0.5 w-full rounded-t-xl"
          style={{ background: 'linear-gradient(90deg, var(--color-gold), var(--color-blue))' }}
        />
      )}

      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Top: category badge + date */}
        <div className="flex items-start justify-between gap-2">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide leading-tight ${categoryStyle(ca.category)}`}>
            {ca.category}
          </span>
          <span className="text-[10px] text-[var(--color-gray-400)] font-medium whitespace-nowrap mt-0.5 flex-shrink-0">
            {ca.date}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[13px] font-bold leading-snug text-[var(--color-navy)] line-clamp-2 group-hover:text-[var(--color-blue)] transition-colors duration-200">
          {ca.title}
        </h3>

        {/* Summary */}
        <p className="text-[11px] text-[var(--color-gray-600)] leading-relaxed line-clamp-3 flex-1">
          {ca.summary}
        </p>

        {/* Quick facts pills */}
        {ca.quickFacts.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {ca.quickFacts.slice(0, 2).map((fact, i) => (
              <span
                key={i}
                className="inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded-md bg-[var(--color-sky)] text-[var(--color-blue)] border border-[var(--color-gray-100)]"
              >
                {fact}
              </span>
            ))}
            {ca.quickFacts.length > 2 && (
              <span className="text-[10px] text-[var(--color-gray-400)] self-center">
                +{ca.quickFacts.length - 2} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-[var(--color-gray-50)] mt-auto">
        <div className="flex items-center gap-2.5">
          {/* Importance badge */}
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${imp.cls}`}>
            <ImpIcon className="w-3 h-3" />
            {imp.label}
          </span>
          {/* Read time */}
          <span className="inline-flex items-center gap-1 text-[10px] text-[var(--color-gray-400)]">
            <Clock className="w-3 h-3" />
            {ca.readTime}m read
          </span>
        </div>

        {/* Read More CTA */}
        <span
          className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--color-blue)] group-hover:text-[var(--color-navy)] transition-colors"
          onClick={e => { e.stopPropagation(); onReadMore(); }}
        >
          Read More
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </article>
  );
}

// ─────────────────────────────────────────
// Detail Drawer (slide-over panel)
// ─────────────────────────────────────────
function DetailDrawer({
  item,
  onClose,
}: {
  item: CurrentAffair;
  onClose: () => void;
}) {
  const imp = importanceMeta(item.importance);
  const ImpIcon = imp.Icon;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <aside
        className="fixed right-0 top-0 h-full w-full max-w-lg z-50 bg-white flex flex-col"
        style={{ boxShadow: '-4px 0 40px rgba(13,27,62,0.18)' }}
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
      >
        {/* Sticky drawer header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-gray-100)] bg-white flex-shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide ${categoryStyle(item.category)}`}
            >
              {item.category}
            </span>
            {item.isFeatured && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[var(--color-gold-light)] text-amber-800">
                <Star className="w-3 h-3" fill="currentColor" />
                Featured
              </span>
            )}
            {item.isMonthly && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                Monthly
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[var(--color-gray-400)] hover:text-[var(--color-navy)] hover:bg-[var(--color-gray-50)] transition-colors flex-shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1 p-6 space-y-6">

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-gray-400)]">
              <Calendar className="w-3.5 h-3.5" />
              {item.date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-gray-400)]">
              <Clock className="w-3.5 h-3.5" />
              {item.readTime} min read
            </span>
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${imp.cls}`}>
              <ImpIcon className="w-3 h-3" />
              {imp.label} Priority
            </span>
          </div>

          {/* Title */}
          <h2
            className="text-xl font-bold leading-tight text-[var(--color-navy)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {item.title}
          </h2>

          {/* Summary */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-gray-400)] mb-2">
              Overview
            </p>
            <p className="text-sm text-[var(--color-gray-600)] leading-relaxed">
              {item.summary}
            </p>
          </div>

          {/* Quick Facts */}
          {item.quickFacts.length > 0 && (
            <div
              className="rounded-xl p-4"
              style={{ background: 'var(--color-sky)' }}
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-blue)] mb-3 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />
                Quick Facts
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.quickFacts.map((fact, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-lg px-3 py-2.5 text-xs font-semibold text-[var(--color-navy)] border border-[var(--color-gray-100)] flex items-start gap-2"
                  >
                    <ChevronRight className="w-3 h-3 text-[var(--color-blue)] flex-shrink-0 mt-0.5" />
                    {fact}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Exam Relevance */}
          <div className="rounded-xl p-4 bg-[var(--color-gray-50)] border border-[var(--color-gray-100)]">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-gray-400)] mb-3">
              Exam Relevance
            </p>
            <div className="flex flex-wrap gap-2">
              {(item.examRelevance === 'Both' || item.examRelevance === 'SBI-PO') && (
                <span
                  className="px-4 py-1.5 text-white text-xs font-bold rounded-full"
                  style={{ background: 'var(--color-blue)' }}
                >
                  SBI PO
                </span>
              )}
              {(item.examRelevance === 'Both' || item.examRelevance === 'IBPS-PO') && (
                <span
                  className="px-4 py-1.5 text-white text-xs font-bold rounded-full"
                  style={{ background: 'var(--color-gold)' }}
                >
                  IBPS PO
                </span>
              )}
            </div>
          </div>

          {/* Explore CTA */}
          <a
            href="/current-affairs"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, var(--color-navy) 0%, var(--color-blue) 100%)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            Explore All Current Affairs
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </aside>
    </>
  );
}