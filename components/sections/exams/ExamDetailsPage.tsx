'use client';

import { useState, useEffect, useRef } from 'react';
import {
  BookOpen, Calendar, Target, TrendingUp, Award, DollarSign,
  FileText, ChevronDown, ChevronRight, ExternalLink, Star,
  CheckCircle, Info, Clock, Users, Building2, GraduationCap,
  BarChart3, Brain, Zap, Shield, Trophy, ArrowRight, Home,
  Menu, X, Layers, BookMarked, ListChecks, Percent, AlertCircle,
  Clipboard, MapPin, BadgeCheck, SquareCheckBig, Sparkles,
  ChevronsRight, MessageCircleQuestion, PhoneCall, Mail,
} from 'lucide-react';

// ─── Design Tokens (inline, matching globals.css) ────────────────
const T = {
  navy:       '#0D1B3E',
  navyDeep:   '#07102A',
  navyMid:    '#1A2D5A',
  navyLight:  '#1E3A6E',
  blue:       '#1B6EB5',
  blueBright: '#2481CC',
  sky:        '#E8F4FD',
  gold:       '#D4A017',
  goldBright: '#F0B429',
  goldLight:  '#FFD966',
  offWhite:   '#F7F9FC',
  gray50:     '#F0F4F8',
  gray100:    '#E2E8F0',
  gray200:    '#CBD5E1',
  gray400:    '#94A3B8',
  gray600:    '#475569',
  gray800:    '#1E293B',
  success:    '#16A34A',
  live:       '#EF4444',
  white:      '#FFFFFF',
};

// ─── Exam Data ───────────────────────────────────────────────────
const EXAM_DATA = {
  'sbi-po': {
    id: 'sbi-po',
    name: 'SBI PO Recruitment 2026 Notification',
    shortName: 'SBI PO',
    fullName: 'State Bank of India – Probationary Officer',
    tag: 'Official Notification Released',
    tagColor: T.success,
    description:
      'The official recruitment notification has been released for Probationary Officer positions at State Bank of India. Candidates can check vacancies, eligibility, syllabus, exam pattern, important dates and begin preparation.',
    color: T.blue,
    accentColor: T.gold,
    overview:
      'SBI PO is one of India\'s most prestigious banking exams. As a Probationary Officer, you\'ll be groomed for managerial roles in State Bank of India — the country\'s largest bank with 22,000+ branches nationwide.',
    summaryCards: [
      { icon: FileText,       label: 'Notification', value: 'CRPD/PO/2026-27/01' },
      { icon: MapPin,         label: 'Exam Level',   value: 'National Level' },
      { icon: Users,          label: 'Posts',        value: '2,000+ (Expected)' },
      { icon: Clipboard,      label: 'Mode',         value: 'Online (CBT)' },
      { icon: ListChecks,     label: 'Selection',    value: 'Prelims → Mains → GE+PI' },
      { icon: DollarSign,     label: 'Salary',       value: '₹41,960 – ₹63,840/mo' },
    ],
    dates: [
      { event: 'Official Notification',  date: 'April 2026 (Expected)',  status: 'upcoming' },
      { event: 'Application Start',      date: 'April 2026',             status: 'upcoming' },
      { event: 'Application Last Date',  date: 'May 2026',               status: 'upcoming' },
      { event: 'Admit Card (Prelims)',   date: 'May 2026',               status: 'upcoming' },
      { event: 'Prelims Exam',           date: 'June 2026',              status: 'upcoming' },
      { event: 'Prelims Result',         date: 'July 2026',              status: 'upcoming' },
      { event: 'Mains Exam',             date: 'August 2026',            status: 'upcoming' },
      { event: 'Group Exercise & Interview', date: 'Oct–Nov 2026',       status: 'upcoming' },
      { event: 'Final Result',           date: 'December 2026',          status: 'upcoming' },
    ],
    examPattern: [
      {
        phase: 'Prelims',
        badge: 'Qualifying',
        badgeColor: T.blue,
        info: '60 Minutes • 100 Questions • 100 Marks',
        sections: [
          { subject: 'English Language',      questions: 30, marks: 30, time: '20 min' },
          { subject: 'Quantitative Aptitude', questions: 35, marks: 35, time: '20 min' },
          { subject: 'Reasoning Ability',     questions: 35, marks: 35, time: '20 min' },
        ],
        notes: ['1/4 negative marking', 'Sectional time limits apply', 'Qualifying in nature – merit based on Mains'],
      },
      {
        phase: 'Mains',
        badge: 'Merit Based',
        badgeColor: T.gold,
        info: '180 Min (Obj) + 30 Min (Descriptive) • 200+50 Marks',
        sections: [
          { subject: 'Reasoning & Computer Aptitude', questions: 45, marks: 60,  time: '60 min' },
          { subject: 'Data Analysis & Interpretation', questions: 35, marks: 60, time: '45 min' },
          { subject: 'General/Economy/Banking',        questions: 40, marks: 40, time: '35 min' },
          { subject: 'English Language',               questions: 35, marks: 40, time: '40 min' },
          { subject: 'Descriptive Test (Letter/Essay)', questions: 2,  marks: 50, time: '30 min' },
        ],
        notes: ['1/4 negative marking on objective', 'Descriptive test is qualifying', 'Sectional cutoffs apply'],
      },
    ],
    syllabus: {
      'English Language': ['Reading Comprehension', 'Cloze Test', 'Para Jumbles', 'Error Spotting', 'Fill in the Blanks', 'Sentence Improvement', 'Vocabulary', 'Idioms & Phrases'],
      'Quantitative Aptitude': ['Number Series', 'Simplification', 'Data Interpretation', 'Quadratic Equations', 'Time & Work', 'Speed Distance Time', 'Profit & Loss', 'Mixtures & Alligations'],
      'Reasoning Ability': ['Puzzles & Seating Arrangement', 'Coding-Decoding', 'Direction Sense', 'Blood Relations', 'Syllogism', 'Inequality', 'Input-Output', 'Data Sufficiency'],
      'General/Banking Awareness': ['Current Affairs (Banking)', 'RBI & Monetary Policy', 'Financial Awareness', 'Static Banking GK', 'Indian Economy', 'Budget & Plans', 'International Finance'],
    },
    selectionProcess: [
      { step: 1, title: 'Preliminary Exam',   desc: 'Online CBT – qualifying round with 100 questions in 60 minutes.',                  icon: Target },
      { step: 2, title: 'Main Exam',          desc: 'Objective + Descriptive – 4 sections + essay/letter writing. Merit-based.',        icon: BookOpen },
      { step: 3, title: 'Group Exercises',    desc: 'Group discussion, role play, and group activities to test team skills.',           icon: Users },
      { step: 4, title: 'Personal Interview', desc: 'Panel interview testing banking knowledge, personality, and communication.',       icon: MessageCircleQuestion },
    ],
    eligibility: {
      education:  'Graduation in any discipline from a recognized University',
      age:        '21 to 30 years (relaxation for SC/ST/OBC/PwD as per rules)',
      nationality:'Indian Citizen / Subjects of Nepal / Bhutan / Tibetan refugees',
      attempts:   'Maximum 4 attempts (General); 7 attempts (OBC); Unlimited (SC/ST/PwD)',
    },
    salary: {
      basic:      '₹41,960/month (after training)',
      gross:      '₹82,000 – ₹95,000/month (with allowances in metro cities)',
      ctc:        '₹10–12 LPA (first year)',
      allowances: ['Dearness Allowance (DA)', 'House Rent Allowance (HRA)', 'City Compensatory Allowance', 'Travel Allowance', 'Medical Insurance', 'Pension Benefits'],
      perks:      ['Subsidized home loan', 'Car loan at lower rates', 'Staff quarter/HRA', 'Leave travel concession', 'Canteen facility'],
    },
    strategy: [
      { month: 'Month 1–2', focus: 'Foundation', tips: ['Complete basics of Quant, Reasoning, English', 'Build vocabulary (10 words/day)', 'Start daily current affairs habit', 'Attempt 2–3 topic-wise tests/week'] },
      { month: 'Month 2–3', focus: 'Practice',   tips: ['Shift to sectional mock tests', 'Target 85%+ accuracy per section', 'Speed building – 2 questions/min', 'Mock analysis after every test'] },
      { month: 'Month 3–4', focus: 'Mock Phase', tips: ['Full-length Prelims mocks (5+/week)', 'Analyze cutoffs and weak areas', 'Revise current affairs (last 6 months)', 'Practice descriptive writing'] },
    ],
    cutoffs: [
      { year: '2024', prelims: { general: 62.25, obc: 57.50, sc: 52.00, st: 48.75 }, mains: { general: 55.20, obc: 50.10, sc: 44.80, st: 42.30 } },
      { year: '2023', prelims: { general: 60.75, obc: 55.25, sc: 50.50, st: 47.00 }, mains: { general: 53.60, obc: 48.40, sc: 43.20, st: 40.10 } },
      { year: '2022', prelims: { general: 58.50, obc: 53.00, sc: 48.25, st: 45.50 }, mains: { general: 51.40, obc: 46.80, sc: 42.00, st: 38.60 } },
    ],
    faqs: [
      { q: 'What is SBI PO?', a: 'SBI PO (Probationary Officer) is the recruitment exam conducted by State Bank of India to hire Probationary Officers. It is one of the most prestigious banking jobs in India, offering excellent career growth and a pay package of ₹41,960–₹63,840/month.' },
      { q: 'How many stages are in SBI PO selection?', a: 'SBI PO has 4 stages: Preliminary Exam (qualifying), Main Exam (merit-based), Group Exercises, and Personal Interview. The final merit list combines Mains + GE + Interview scores.' },
      { q: 'How many attempts are allowed for SBI PO?', a: 'General category candidates get 4 attempts, OBC candidates get 7 attempts, and SC/ST/PwD candidates have unlimited attempts. The maximum age limit also applies.' },
      { q: 'What is the salary of SBI PO?', a: 'The starting basic pay is ₹41,960/month. With DA, HRA, and other allowances in metro cities, the gross salary ranges from ₹82,000 to ₹95,000/month, with a CTC of approximately ₹10–12 LPA.' },
      { q: 'Does PrepBanker provide SBI PO mock tests?', a: 'Yes! PrepBanker provides full-length SBI PO Prelims and Mains mock tests, sectional tests, topic-wise practice, and previous year paper simulations following the latest exam pattern with detailed analytics.' },
    ],
  },
  'ibps-po': {
    id: 'ibps-po',
    name: 'IBPS PO Recruitment 2026 Notification',
    shortName: 'IBPS PO',
    fullName: 'IBPS – Institute of Banking Personnel Selection',
    tag: 'Registration Open',
    tagColor: T.goldBright,
    description:
      'The official recruitment notification has been released for Probationary Officer positions across 11 public sector banks. Candidates can check vacancies, eligibility, syllabus, exam pattern, important dates and begin preparation.',
    color: '#D4A017',
    accentColor: T.blue,
    overview:
      'IBPS PO opens doors to 11 Public Sector Banks simultaneously — one exam, multiple bank opportunities. Covering BOB, PNB, Canara Bank, Union Bank and more, it represents the largest banking recruitment drive in India.',
    summaryCards: [
      { icon: FileText,   label: 'Notification', value: 'IBPS/REC/CRP/PO-XVI' },
      { icon: MapPin,     label: 'Exam Level',   value: 'National Level' },
      { icon: Users,      label: 'Posts',        value: '3,500+ (Expected)' },
      { icon: Clipboard,  label: 'Mode',         value: 'Online (CBT)' },
      { icon: ListChecks, label: 'Selection',    value: 'Prelims → Mains → Interview' },
      { icon: DollarSign, label: 'Salary',       value: '₹36,000 – ₹63,840/mo' },
    ],
    dates: [
      { event: 'Official Notification',  date: 'August 2026 (Expected)', status: 'upcoming' },
      { event: 'Application Start',      date: 'August 2026',            status: 'upcoming' },
      { event: 'Application Last Date',  date: 'September 2026',         status: 'upcoming' },
      { event: 'Admit Card (Prelims)',   date: 'October 2026',           status: 'upcoming' },
      { event: 'Prelims Exam',           date: 'October 2026',           status: 'upcoming' },
      { event: 'Prelims Result',         date: 'November 2026',          status: 'upcoming' },
      { event: 'Mains Exam',             date: 'November 2026',          status: 'upcoming' },
      { event: 'Interview',              date: 'January 2027',           status: 'upcoming' },
      { event: 'Final Result',           date: 'February 2027',          status: 'upcoming' },
    ],
    examPattern: [
      {
        phase: 'Prelims',
        badge: 'Qualifying',
        badgeColor: T.blue,
        info: '60 Minutes • 100 Questions • 100 Marks',
        sections: [
          { subject: 'English Language',      questions: 30, marks: 30, time: '20 min' },
          { subject: 'Quantitative Aptitude', questions: 35, marks: 35, time: '20 min' },
          { subject: 'Reasoning Ability',     questions: 35, marks: 35, time: '20 min' },
        ],
        notes: ['1/4 negative marking', 'Sectional cutoffs apply', 'Qualifying – Mains is the merit exam'],
      },
      {
        phase: 'Mains',
        badge: 'Merit Based',
        badgeColor: T.gold,
        info: '180 Min (Obj) + 30 Min (Descriptive) • 200+25 Marks',
        sections: [
          { subject: 'Reasoning & Computer Aptitude', questions: 45, marks: 60,  time: '60 min' },
          { subject: 'English Language',               questions: 35, marks: 40, time: '40 min' },
          { subject: 'Data Analysis & Interpretation', questions: 35, marks: 60, time: '45 min' },
          { subject: 'General, Economy & Banking',     questions: 40, marks: 40, time: '35 min' },
          { subject: 'Descriptive Test (Letter/Essay)', questions: 2, marks: 25, time: '30 min' },
        ],
        notes: ['Mains score (80%) + Interview (20%) = Final merit', 'Descriptive test is qualifying', 'Sectional cutoffs apply'],
      },
    ],
    syllabus: {
      'English Language': ['Reading Comprehension', 'Cloze Test', 'Para Jumbles', 'Error Spotting', 'Sentence Connectors', 'Word Usage', 'Match the Column', 'Sentence Completion'],
      'Quantitative Aptitude': ['Data Interpretation', 'Approximation', 'Number Series', 'Quadratic Equations', 'Caselet DI', 'Time-Speed-Distance', 'Permutation & Combination', 'Probability'],
      'Reasoning Ability': ['Puzzles (Floor, Box, Linear)', 'Seating Arrangement', 'Syllogism', 'Blood Relations', 'Coding-Decoding', 'Logical Reasoning', 'Data Sufficiency', 'Input-Output'],
      'General/Banking Awareness': ['Banking Awareness', 'RBI Policies & Functions', 'Current Affairs (6 months)', 'Financial Inclusion', 'Government Schemes', 'Static GK', 'Computer Basics'],
    },
    selectionProcess: [
      { step: 1, title: 'Preliminary Exam',   desc: 'Online CBT – 100 questions in 60 minutes. Qualifying in nature; shortlists for Mains.', icon: Target },
      { step: 2, title: 'Main Exam',          desc: 'Objective + Descriptive – 4 sections plus letter/essay. Carries 80% weight in final merit.', icon: BookOpen },
      { step: 3, title: 'Personal Interview', desc: 'Panel interview at the participating bank level. Carries 20% weight in final merit.', icon: MessageCircleQuestion },
    ],
    eligibility: {
      education:  'Graduation in any discipline from a recognized University / Institution',
      age:        '20 to 30 years (relaxation for SC/ST/OBC/PwD/Ex-servicemen)',
      nationality:'Indian Citizen / Subjects of Nepal / Bhutan / Tibetan refugees',
      attempts:   'Age limit is the determining factor; no explicit attempt limit stated',
    },
    salary: {
      basic:      '₹36,000/month (as per 11th Bipartite Settlement)',
      gross:      '₹64,000 – ₹82,000/month (with allowances in metro cities)',
      ctc:        '₹7–10 LPA (first year)',
      allowances: ['Dearness Allowance (DA)', 'House Rent Allowance (HRA)', 'Special Allowance', 'City Compensatory Allowance', 'Medical Insurance', 'Pension (NPS)'],
      perks:      ['Home loan at concessional rates', 'Vehicle loan benefits', 'Staff quarters/HRA', 'Annual leave travel concession', 'Annual performance bonus'],
    },
    strategy: [
      { month: 'Month 1–2', focus: 'Foundation', tips: ['Master basics: Quant, Reasoning, English', 'Learn banking terms & financial concepts', 'Start current affairs (daily 30 min)', 'Topic-wise mini tests daily'] },
      { month: 'Month 2–3', focus: 'Practice',   tips: ['Sectional mock tests (2 per section/week)', 'Target 80%+ accuracy consistently', 'Speed training: 1.5 min per question', 'Review every wrong answer deeply'] },
      { month: 'Month 3–4', focus: 'Mock Phase', tips: ['Full mock tests (1 every 2 days)', 'Analyse percentile and cutoff trends', 'Banking GK revision sprint', 'Descriptive writing practice (3x/week)'] },
    ],
    cutoffs: [
      { year: '2024', prelims: { general: 63.50, obc: 58.75, sc: 53.25, st: 49.00 }, mains: { general: 57.80, obc: 52.60, sc: 46.40, st: 43.20 } },
      { year: '2023', prelims: { general: 61.25, obc: 56.50, sc: 51.00, st: 47.25 }, mains: { general: 55.40, obc: 50.20, sc: 44.60, st: 41.00 } },
      { year: '2022', prelims: { general: 59.75, obc: 54.25, sc: 49.50, st: 45.75 }, mains: { general: 53.20, obc: 48.00, sc: 42.80, st: 39.40 } },
    ],
    faqs: [
      { q: 'What is IBPS PO?', a: 'IBPS PO (Probationary Officer) is the common recruitment exam by Institute of Banking Personnel Selection for 11 public sector banks including Bank of Baroda, PNB, Canara Bank, Union Bank and more. With 3,500+ vacancies, it is the largest banking recruitment drive.' },
      { q: 'Which banks participate in IBPS PO?', a: 'IBPS PO recruits for 11 public sector banks: Bank of Baroda, Bank of India, Bank of Maharashtra, Canara Bank, Central Bank of India, Indian Bank, Indian Overseas Bank, Punjab National Bank, Punjab & Sind Bank, UCO Bank, and Union Bank of India.' },
      { q: 'How is IBPS PO different from SBI PO?', a: 'SBI PO recruits exclusively for SBI and has 4 stages (including Group Exercises). IBPS PO recruits for 11 banks simultaneously with 3 stages (Prelims + Mains + Interview). Both have similar patterns but IBPS PO offers more opportunities.' },
      { q: 'What is the IBPS PO interview weightage?', a: 'The final merit is determined by Mains score (80 weightage) + Interview score (20 weightage). Both components are normalized separately before combining for the final merit list.' },
      { q: 'Are free IBPS PO mock tests available on PrepBanker?', a: 'Yes, PrepBanker provides free IBPS PO mock tests for both Prelims and Mains. Free tests include complete solutions, basic performance reports, and sectional accuracy analysis.' },
    ],
  },
};

const NAV_SECTIONS = [
  { id: 'overview',     label: 'Overview',             icon: Info },
  { id: 'dates',        label: 'Important Dates',      icon: Calendar },
  { id: 'exam-pattern', label: 'Exam Pattern',         icon: Layers },
  { id: 'syllabus',     label: 'Official Syllabus',    icon: BookMarked },
  { id: 'selection',    label: 'Selection Process',    icon: ListChecks },
  { id: 'eligibility',  label: 'Eligibility Criteria', icon: GraduationCap },
  { id: 'salary',       label: 'Salary & Benefits',    icon: DollarSign },
  { id: 'strategy',     label: 'Preparation Strategy', icon: Brain },
  { id: 'cutoffs',      label: 'Cutoff Trends',        icon: BarChart3 },
  { id: 'faqs',         label: 'FAQs',                 icon: MessageCircleQuestion },
];

// ─── Styles ──────────────────────────────────────────────────────
const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Source+Sans+3:wght@300;400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased}
body{font-family:'Source Sans 3',sans-serif;background:#F7F9FC;color:#0D1B3E}
.exam-page{min-height:100vh}
.container{max-width:1280px;margin:0 auto;padding:0 1.5rem}
.layout{display:grid;grid-template-columns:260px 1fr;gap:2rem;align-items:start;padding:2rem 0 4rem}
@media(max-width:1024px){.layout{grid-template-columns:1fr}}
.sidebar{position:sticky;top:80px;background:#fff;border-radius:16px;border:1px solid #E2E8F0;overflow:hidden;box-shadow:0 4px 24px rgba(13,27,62,0.07)}
@media(max-width:1024px){.sidebar{position:relative;top:0}}
.sidebar-header{padding:1rem 1.25rem;border-bottom:1px solid #E2E8F0;display:flex;align-items:center;justify-content:space-between}
.sidebar-title{font-family:'Playfair Display',serif;font-weight:700;font-size:0.9rem;color:#0D1B3E}
.sidebar-toggle{display:none;background:none;border:none;cursor:pointer;color:#475569;padding:2px}
@media(max-width:1024px){.sidebar-toggle{display:flex;align-items:center}}
.sidebar-nav{padding:0.5rem}
@media(max-width:1024px){.sidebar-nav.collapsed{display:none}}
.nav-item{display:flex;align-items:center;gap:10px;width:100%;padding:9px 12px;border-radius:9px;border:none;background:transparent;cursor:pointer;font-size:0.82rem;font-weight:600;color:#475569;transition:all 0.2s;text-align:left;text-decoration:none}
.nav-item:hover{background:#E8F4FD;color:#1B6EB5}
.nav-item.active{background:linear-gradient(135deg,#0D1B3E,#1B6EB5);color:#fff}
.nav-item .icon{width:16px;height:16px;flex-shrink:0}
.content-area{display:flex;flex-direction:column;gap:1.5rem}
.card{background:#fff;border-radius:16px;border:1px solid #E2E8F0;overflow:hidden;box-shadow:0 4px 24px rgba(13,27,62,0.06)}
.card-inner{padding:2rem}
@media(max-width:640px){.card-inner{padding:1.25rem}}
.section-label{display:inline-flex;align-items:center;gap:6px;background:rgba(212,160,23,0.1);border:1px solid rgba(212,160,23,0.25);color:#D4A017;padding:4px 12px;border-radius:999px;font-size:0.7rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.875rem}
.section-title{font-family:'Playfair Display',serif;font-weight:700;font-size:clamp(1.4rem,2.5vw,1.9rem);color:#0D1B3E;line-height:1.2;margin-bottom:0.5rem}
.section-title span{background:linear-gradient(135deg,#D4A017,#F0B429);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero-section{background:linear-gradient(135deg,#07102A 0%,#1A2D5A 100%);padding:2.5rem;border-radius:16px;position:relative;overflow:hidden}
.hero-section::before{content:'';position:absolute;top:-40px;right:-40px;width:200px;height:200px;background:radial-gradient(circle,rgba(212,160,23,0.12) 0%,transparent 70%);pointer-events:none}
.hero-section::after{content:'';position:absolute;bottom:-60px;left:20px;width:260px;height:260px;background:radial-gradient(circle,rgba(27,110,181,0.1) 0%,transparent 70%);pointer-events:none}
.status-badge{display:inline-flex;align-items:center;gap:6px;padding:5px 14px;border-radius:999px;font-size:0.72rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:1rem}
.summary-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:1.5rem}
.summary-card{background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:12px 14px;display:flex;align-items:flex-start;gap:10px}
.summary-card-icon{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.summary-card-label{font-size:0.68rem;color:rgba(255,255,255,0.5);text-transform:uppercase;letter-spacing:0.06em;font-weight:600;line-height:1}
.summary-card-value{font-size:0.82rem;color:#fff;font-weight:700;margin-top:2px;line-height:1.3}
.cta-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:1.75rem}
.btn-gold{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;background:linear-gradient(135deg,#D4A017,#F0B429);color:#07102A;border-radius:10px;font-weight:700;font-size:0.9rem;text-decoration:none;transition:all 0.25s;border:none;cursor:pointer;white-space:nowrap}
.btn-gold:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(212,160,23,0.45)}
.btn-outline-white{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.85);border-radius:10px;font-weight:600;font-size:0.9rem;text-decoration:none;border:1px solid rgba(255,255,255,0.2);transition:all 0.25s;cursor:pointer;white-space:nowrap}
.btn-outline-white:hover{background:rgba(255,255,255,0.14);transform:translateY(-1px)}
.timeline-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:640px){.timeline-row{grid-template-columns:1fr}}
.date-item{display:flex;align-items:flex-start;gap:12px;padding:12px 14px;border-radius:10px;background:#F7F9FC;border:1px solid #E2E8F0}
.date-dot{width:10px;height:10px;border-radius:50%;background:#E2E8F0;flex-shrink:0;margin-top:5px}
.date-dot.upcoming{background:#D4A017}
.date-dot.active{background:#16A34A}
.date-dot.closed{background:#94A3B8}
.phase-block{border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;margin-bottom:1.25rem}
.phase-header{padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px}
.phase-badge{padding:3px 10px;border-radius:999px;font-size:0.68rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase}
.exam-table{width:100%;border-collapse:collapse}
.exam-table th{background:#F0F4F8;font-size:0.75rem;font-weight:700;color:#475569;text-transform:uppercase;letter-spacing:0.06em;padding:10px 14px;text-align:left;border-bottom:1px solid #E2E8F0}
.exam-table td{padding:10px 14px;font-size:0.85rem;color:#1E293B;border-bottom:1px solid #F0F4F8}
.exam-table tr:last-child td{border-bottom:none}
.exam-table tr:hover td{background:#F7F9FC}
.syllabus-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem}
.syllabus-card{background:#F7F9FC;border-radius:12px;border:1px solid #E2E8F0;padding:1rem 1.25rem}
.syllabus-subject{font-weight:700;font-size:0.85rem;color:#0D1B3E;margin-bottom:10px;display:flex;align-items:center;gap:6px}
.syllabus-topic{display:flex;align-items:center;gap:6px;font-size:0.8rem;color:#475569;padding:3px 0}
.step-grid{display:flex;flex-direction:column;gap:1rem}
.step-item{display:flex;align-items:flex-start;gap:16px;padding:1.25rem;background:#F7F9FC;border-radius:12px;border:1px solid #E2E8F0;transition:all 0.2s}
.step-item:hover{border-color:#1B6EB5;background:#E8F4FD}
.step-num{width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg,#0D1B3E,#1B6EB5);color:#fff;font-weight:800;font-size:0.95rem;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.elig-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem}
.elig-item{background:#F7F9FC;border-radius:12px;border:1px solid #E2E8F0;padding:1rem 1.25rem}
.elig-label{font-size:0.72rem;font-weight:700;color:#1B6EB5;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:6px}
.elig-value{font-size:0.85rem;color:#0D1B3E;line-height:1.5;font-weight:500}
.salary-hero{background:linear-gradient(135deg,#0D1B3E,#1E3A6E);border-radius:12px;padding:1.5rem;margin-bottom:1.25rem;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:1rem}
.salary-stat{text-align:center}
.salary-stat-label{font-size:0.7rem;color:rgba(255,255,255,0.55);text-transform:uppercase;letter-spacing:0.08em;font-weight:600}
.salary-stat-value{font-family:'Playfair Display',serif;font-size:1.2rem;color:#F0B429;font-weight:700;margin-top:4px}
.allow-grid{display:grid;grid-template-columns:1fr 1fr;gap:0.75rem}
@media(max-width:640px){.allow-grid{grid-template-columns:1fr}}
.allow-item{display:flex;align-items:center;gap:8px;font-size:0.83rem;color:#475569;padding:8px 10px;background:#F7F9FC;border-radius:8px;border:1px solid #E2E8F0}
.strategy-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem}
.strategy-card{background:#F7F9FC;border-radius:12px;border:1px solid #E2E8F0;padding:1.25rem;position:relative;overflow:hidden}
.strategy-month{font-size:0.7rem;font-weight:700;color:#1B6EB5;text-transform:uppercase;letter-spacing:0.1em}
.strategy-focus{font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:700;color:#0D1B3E;margin:4px 0 10px}
.strategy-tip{display:flex;align-items:flex-start;gap:7px;font-size:0.8rem;color:#475569;margin-bottom:6px;line-height:1.4}
.cutoff-year{font-family:'Playfair Display',serif;font-size:1rem;font-weight:700;color:#0D1B3E}
.cutoff-section{background:#F7F9FC;border-radius:12px;border:1px solid #E2E8F0;margin-bottom:1rem;overflow:hidden}
.cutoff-header{padding:10px 16px;background:#F0F4F8;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #E2E8F0}
.cutoff-row{display:grid;grid-template-columns:auto 1fr 1fr 1fr 1fr;gap:8px;padding:10px 16px;border-bottom:1px solid #F0F4F8;align-items:center;font-size:0.83rem}
@media(max-width:640px){.cutoff-row{grid-template-columns:auto 1fr 1fr}}
.cutoff-row:last-child{border-bottom:none}
.cut-bar{height:6px;border-radius:3px;background:linear-gradient(90deg,#1B6EB5,#D4A017)}
.faq-item{border:1px solid #E2E8F0;border-radius:12px;margin-bottom:10px;overflow:hidden;transition:all 0.2s}
.faq-item.open{border-color:rgba(27,110,181,0.35);box-shadow:0 4px 20px rgba(13,27,62,0.08)}
.faq-btn{width:100%;display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1rem 1.25rem;background:transparent;border:none;cursor:pointer;text-align:left}
.faq-q{font-weight:600;font-size:0.88rem;color:#0D1B3E;line-height:1.4;display:flex;align-items:center;gap:10px}
.faq-num{width:24px;height:24px;border-radius:6px;background:#F0F4F8;display:flex;align-items:center;justify-content:center;font-size:0.68rem;font-weight:800;color:#475569;flex-shrink:0;transition:all 0.2s}
.faq-item.open .faq-num{background:linear-gradient(135deg,#0D1B3E,#1B6EB5);color:#fff}
.faq-chevron{width:26px;height:26px;border-radius:6px;background:#F0F4F8;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.2s}
.faq-item.open .faq-chevron{background:#1B6EB5;color:#fff}
.faq-answer{max-height:0;overflow:hidden;transition:max-height 0.35s cubic-bezier(0.4,0,0.2,1)}
.faq-item.open .faq-answer{max-height:300px}
.faq-answer-inner{padding:0 1.25rem 1.25rem 1.25rem;padding-left:calc(1.25rem + 24px + 10px);font-size:0.85rem;color:#475569;line-height:1.7;border-left:none}
.faq-answer-inner p{border-left:3px solid #1B6EB5;padding-left:12px}
.bottom-cta{background:linear-gradient(135deg,#07102A 0%,#1A2D5A 100%);border-radius:16px;padding:2.5rem;text-align:center;position:relative;overflow:hidden}
.bottom-cta::before{content:'';position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(212,160,23,0.08) 0%,transparent 60%);pointer-events:none}
.breadcrumb{display:flex;align-items:center;gap:6px;font-size:0.78rem;flex-wrap:wrap;padding:1rem 0 0.5rem}
.breadcrumb a{color:#1B6EB5;text-decoration:none}
.breadcrumb a:hover{text-decoration:underline}
.breadcrumb span{color:#475569}
.breadcrumb-sep{color:#CBD5E1}
.exam-switcher{display:flex;gap:8px;margin-bottom:1.5rem}
.switcher-btn{padding:8px 20px;border-radius:999px;border:1.5px solid #E2E8F0;background:#fff;font-weight:700;font-size:0.82rem;cursor:pointer;transition:all 0.2s;color:#475569}
.switcher-btn.active-sbi{background:linear-gradient(135deg,#1B6EB5,#0D1B3E);color:#fff;border-color:transparent;box-shadow:0 4px 12px rgba(27,110,181,0.3)}
.switcher-btn.active-ibps{background:linear-gradient(135deg,#D4A017,#F0B429);color:#07102A;border-color:transparent;box-shadow:0 4px 12px rgba(212,160,23,0.3)}
.divider{height:1px;background:#E2E8F0;margin:0.5rem 0}
.note-item{display:flex;align-items:flex-start;gap:6px;font-size:0.78rem;color:#475569;margin-top:4px}
.tag-pill{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;font-size:0.7rem;font-weight:700;background:#E8F4FD;color:#1B6EB5;margin-right:4px;margin-bottom:4px}
`;

// ─── Sub-Components ──────────────────────────────────────────────
function SectionCard({ id, label, icon: Icon, children, exam }) {
  const color = exam.id === 'sbi-po' ? T.blue : T.gold;
  return (
    <div className="card" id={id}>
      <div className="card-inner">
        <div className="section-label">
          <Icon size={11} />
          {label}
        </div>
        {children}
      </div>
    </div>
  );
}

function ExamPatternSection({ exam }) {
  return (
    <>
      {exam.examPattern.map((phase) => (
        <div className="phase-block" key={phase.phase}>
          <div className="phase-header" style={{ background: phase.phase === 'Prelims' ? '#EFF6FF' : '#FFFBEB' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: '1rem', color: T.navy }}>{phase.phase}</span>
              <span className="phase-badge" style={{ background: phase.phase === 'Prelims' ? '#DBEAFE' : '#FEF3C7', color: phase.phase === 'Prelims' ? '#1D4ED8' : '#92400E' }}>
                {phase.badge}
              </span>
            </div>
            <span style={{ fontSize: '0.78rem', color: T.gray600, fontWeight: 500 }}>{phase.info}</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="exam-table">
              <thead>
                <tr>
                  <th>Subject / Section</th>
                  <th style={{ textAlign: 'center' }}>Questions</th>
                  <th style={{ textAlign: 'center' }}>Marks</th>
                  <th style={{ textAlign: 'center' }}>Time</th>
                </tr>
              </thead>
              <tbody>
                {phase.sections.map((s) => (
                  <tr key={s.subject}>
                    <td style={{ fontWeight: 600, color: T.navy }}>{s.subject}</td>
                    <td style={{ textAlign: 'center' }}>{s.questions}</td>
                    <td style={{ textAlign: 'center', fontWeight: 700, color: exam.id === 'sbi-po' ? T.blue : T.gold }}>{s.marks}</td>
                    <td style={{ textAlign: 'center' }}>
                      <span style={{ background: T.sky, color: T.blue, padding: '2px 8px', borderRadius: 999, fontSize: '0.75rem', fontWeight: 600 }}>{s.time}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ padding: '10px 16px', borderTop: `1px solid ${T.gray100}`, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {phase.notes.map((n) => (
              <div key={n} className="note-item">
                <AlertCircle size={12} style={{ color: '#D97706', flexShrink: 0, marginTop: 1 }} />
                <span>{n}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function CutoffSection({ exam }) {
  const cats = ['general', 'obc', 'sc', 'st'];
  const catLabels = { general: 'General', obc: 'OBC', sc: 'SC', st: 'ST' };
  return (
    <>
      {['prelims', 'mains'].map((phase) => (
        <div key={phase} style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontWeight: 700, fontSize: '0.85rem', color: T.blue, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
            {phase === 'prelims' ? 'Prelims Cutoff' : 'Mains Cutoff'} (out of 100)
          </div>
          {exam.cutoffs.map((row) => (
            <div key={row.year} className="cutoff-section">
              <div className="cutoff-header">
                <span className="cutoff-year">{row.year}</span>
              </div>
              <div style={{ padding: '0 16px' }}>
                {cats.map((cat) => (
                  <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: `1px solid ${T.gray50}` }}>
                    <span style={{ minWidth: 60, fontSize: '0.78rem', fontWeight: 700, color: T.gray600 }}>{catLabels[cat]}</span>
                    <div style={{ flex: 1, height: 6, background: T.gray100, borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${(row[phase][cat] / 100) * 100}%`, background: `linear-gradient(90deg, ${exam.id === 'sbi-po' ? T.blue : T.gold}, ${exam.id === 'sbi-po' ? T.goldBright : T.blue})`, borderRadius: 3 }} />
                    </div>
                    <span style={{ minWidth: 36, fontSize: '0.82rem', fontWeight: 700, color: T.navy, textAlign: 'right' }}>{row[phase][cat]}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}

// ─── Main Component ──────────────────────────────────────────────
export default function ExamDetailsPage({ defaultExam = 'sbi-po' }) {
  const [examId, setExamId] = useState(defaultExam);
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openFaq, setOpenFaq] = useState(null);

  const exam = EXAM_DATA[examId];
  const accentIsGold = examId === 'ibps-po';

  // Intersection observer for active section
  useEffect(() => {
    const observers = [];
    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const ob = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: '-20% 0px -70% 0px' }
      );
      ob.observe(el);
      observers.push(ob);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [examId]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(id);
  };

  const heroGradient = examId === 'sbi-po'
    ? 'linear-gradient(135deg,#07102A 0%,#1A2D5A 100%)'
    : 'linear-gradient(135deg,#07102A 0%,#3D2A00 100%)';

  return (
    <>
      <style>{css}</style>

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://prepbanker.com' },
          { '@type': 'ListItem', position: 2, name: 'Exams', item: 'https://prepbanker.com/exams' },
          { '@type': 'ListItem', position: 3, name: exam.shortName, item: `https://prepbanker.com/${examId}` },
        ],
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: `How to Prepare for ${exam.shortName} 2026`,
        description: `Step-by-step preparation strategy for ${exam.shortName} 2026 exam.`,
        step: exam.strategy.map((s, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: `${s.month}: ${s.focus}`,
          text: s.tips.join('. '),
        })),
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: exam.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }) }} />

      <div className="exam-page">
        {/* ── Header Bar ─────────────────────────────── */}
        <header style={{ background: '#fff', borderBottom: `1px solid ${T.gray100}`, position: 'sticky', top: 0, zIndex: 50, boxShadow: '0 2px 16px rgba(13,27,62,0.06)' }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center', height: 64, gap: '2rem' }}>
            <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
              <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg,#D4A017,#F0B429)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display',serif", fontWeight: 800, fontSize: '1.1rem', color: T.navyDeep }}>P</div>
              <div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 800, fontSize: '1.15rem', color: T.navy, lineHeight: 1 }}>Prep<span style={{ color: T.blue }}>Banker</span></div>
                <div style={{ fontSize: '0.58rem', color: T.gray400, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 1 }}>Banking Exam Prep</div>
              </div>
            </a>

            <nav style={{ display: 'flex', flex: 1, alignItems: 'center', gap: 4 }}>
              {[['Home', '/', Home], ['Exams', '/exams', BookOpen], ['Mock Tests', '/mock-tests', FileText], ['Live Tests', '/live-tests', Zap]].map(([label, href, Icon]) => (
                <a key={href} href={href} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 8, color: T.gray600, textDecoration: 'none', fontSize: '0.85rem', fontWeight: 600, transition: 'all 0.2s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = T.sky; e.currentTarget.style.color = T.blue; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = T.gray600; }}>
                  <Icon size={14} />{label}
                </a>
              ))}
            </nav>

            <a href="https://app.prepgrind.com/register" target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ padding: '9px 20px', fontSize: '0.85rem' }}>
              Start Free <ArrowRight size={14} />
            </a>
          </div>
        </header>

        {/* ── Page Hero Banner ───────────────────────── */}
        <div style={{ background: heroGradient, padding: '2.5rem 0 0' }}>
          <div className="container">
            {/* Breadcrumb */}
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="/"><Home size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> Home</a>
              <ChevronRight size={11} className="breadcrumb-sep" />
              <a href="/exams">Exams</a>
              <ChevronRight size={11} className="breadcrumb-sep" />
              <span>{exam.shortName}</span>
            </nav>

            {/* Exam Switcher */}
            <div className="exam-switcher">
              <button className={`switcher-btn ${examId === 'sbi-po' ? 'active-sbi' : ''}`} onClick={() => { setExamId('sbi-po'); setOpenFaq(null); }}>
                <Building2 size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />SBI PO
              </button>
              <button className={`switcher-btn ${examId === 'ibps-po' ? 'active-ibps' : ''}`} onClick={() => { setExamId('ibps-po'); setOpenFaq(null); }}>
                <BadgeCheck size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />IBPS PO
              </button>
            </div>

            {/* Hero Content */}
            <div style={{ maxWidth: 720, paddingBottom: '2.5rem' }}>
              <div className="status-badge" style={{ background: `${exam.tagColor}22`, border: `1px solid ${exam.tagColor}55`, color: exam.tagColor }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: exam.tagColor, display: 'inline-block', animation: 'none' }} />
                {exam.tag}
              </div>
              <h1 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 800, fontSize: 'clamp(1.6rem,3.5vw,2.6rem)', color: '#fff', lineHeight: 1.15, marginBottom: '1rem' }}>
                {exam.shortName}{' '}
                <span style={{ background: 'linear-gradient(135deg,#D4A017,#F0B429)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Recruitment 2026
                </span>
                {' '}Notification
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1rem', lineHeight: 1.7, maxWidth: 620 }}>{exam.description}</p>
            </div>
          </div>
        </div>

        {/* ── Main Layout ────────────────────────────── */}
        <div className="container">
          <div className="layout">

            {/* ── Left Sidebar ─────────── */}
            <aside>
              <div className="sidebar">
                <div className="sidebar-header">
                  <span className="sidebar-title">
                    <BookMarked size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6, color: T.blue }} />
                    {exam.shortName} Guide
                  </span>
                  <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle sidebar">
                    {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
                  </button>
                </div>
                <nav className={`sidebar-nav ${sidebarOpen ? '' : 'collapsed'}`}>
                  {NAV_SECTIONS.map(({ id, label, icon: Icon }) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      className={`nav-item ${activeSection === id ? 'active' : ''}`}
                      onClick={(e) => { e.preventDefault(); scrollTo(id); }}
                    >
                      <Icon size={15} className="icon" />
                      {label}
                      {activeSection === id && <ChevronRight size={12} style={{ marginLeft: 'auto', opacity: 0.6 }} />}
                    </a>
                  ))}
                  <div className="divider" style={{ margin: '8px 4px' }} />
                  <a href="https://app.prepgrind.com/register" target="_blank" rel="noopener noreferrer"
                    style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px', padding: '10px 14px', borderRadius: 10, background: 'linear-gradient(135deg,#D4A017,#F0B429)', color: '#07102A', fontWeight: 700, fontSize: '0.82rem', textDecoration: 'none', justifyContent: 'center' }}>
                    <Sparkles size={14} />Start Mock Test
                  </a>
                </nav>
              </div>
            </aside>

            {/* ── Right Content ─────────── */}
            <main className="content-area">

              {/* 1. Hero / Overview */}
              <div id="overview" className="card">
                <div style={{ background: heroGradient, padding: '2rem', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: -30, right: -30, width: 160, height: 160, background: `radial-gradient(circle,${accentIsGold ? 'rgba(212,160,23,0.15)' : 'rgba(27,110,181,0.15)'} 0%,transparent 70%)`, pointerEvents: 'none' }} />
                  <div className="section-label" style={{ marginBottom: '0.75rem' }}>
                    <Info size={11} />Overview
                  </div>
                  <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 'clamp(1.3rem,2.5vw,1.7rem)', color: '#fff', lineHeight: 1.2, marginBottom: '0.75rem' }}>
                    {exam.shortName} — <span style={{ color: T.goldBright }}>Complete Preparation Guide 2026</span>
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: 640, marginBottom: 0 }}>{exam.overview}</p>

                  <div className="summary-grid">
                    {exam.summaryCards.map(({ icon: Icon, label, value }) => (
                      <div className="summary-card" key={label}>
                        <div className="summary-card-icon" style={{ background: accentIsGold ? 'rgba(212,160,23,0.2)' : 'rgba(27,110,181,0.2)' }}>
                          <Icon size={16} style={{ color: accentIsGold ? T.goldBright : '#60B4FF' }} />
                        </div>
                        <div>
                          <div className="summary-card-label">{label}</div>
                          <div className="summary-card-value">{value}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cta-row">
                    <a href="https://app.prepgrind.com/register" target="_blank" rel="noopener noreferrer" className="btn-gold">
                      <Target size={16} />Start Practicing Now
                    </a>
                    <a href="/mock-tests" className="btn-outline-white">
                      <FileText size={16} />View Mock Tests
                    </a>
                  </div>
                </div>

                {/* Tags */}
                <div style={{ padding: '1rem 2rem', borderTop: `1px solid ${T.gray100}`, display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', color: T.gray400, fontWeight: 600, marginRight: 4 }}>Tags:</span>
                  {(exam.id === 'sbi-po' ? ['High Salary', 'Top Bank', 'National Level', 'Prestigious', '4 Stages', 'Annual Exam'] : ['11 Banks', 'Large Vacancies', 'National Level', '3 Stages', 'Annual Exam', 'Transferable']).map((tag) => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>
              </div>

              {/* 2. Important Dates */}
              <SectionCard id="dates" label="Important Dates" icon={Calendar} exam={exam}>
                <h2 className="section-title">{exam.shortName} <span>Key Dates</span> 2026</h2>
                <p style={{ color: T.gray600, fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Stay updated with official {exam.shortName} 2026 schedule. Dates are tentative and subject to official notification.
                </p>
                <div className="timeline-row">
                  {exam.dates.map((d) => (
                    <div className="date-item" key={d.event}>
                      <div className={`date-dot ${d.status}`} />
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: T.navy }}>{d.event}</div>
                        <div style={{ fontSize: '0.78rem', color: accentIsGold ? T.gold : T.blue, fontWeight: 600, marginTop: 2 }}>{d.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 10, padding: '10px 14px', marginTop: '1rem', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <AlertCircle size={15} style={{ color: '#D97706', flexShrink: 0, marginTop: 1 }} />
                  <p style={{ fontSize: '0.78rem', color: '#92400E', lineHeight: 1.5 }}>Dates are tentative and based on previous year trends. Always check the official SBI/IBPS website for confirmed dates.</p>
                </div>
              </SectionCard>

              {/* 3. Exam Pattern */}
              <SectionCard id="exam-pattern" label="Exam Pattern" icon={Layers} exam={exam}>
                <h2 className="section-title">{exam.shortName} <span>Exam Pattern</span></h2>
                <p style={{ color: T.gray600, fontSize: '0.875rem', marginBottom: '1.5rem' }}>Detailed section-wise structure for Prelims and Mains examination.</p>
                <ExamPatternSection exam={exam} />
              </SectionCard>

              {/* 4. Syllabus */}
              <SectionCard id="syllabus" label="Official Syllabus" icon={BookMarked} exam={exam}>
                <h2 className="section-title">{exam.shortName} <span>Syllabus</span> 2026</h2>
                <p style={{ color: T.gray600, fontSize: '0.875rem', marginBottom: '1.5rem' }}>Complete topic-wise syllabus for all sections of the examination.</p>
                <div className="syllabus-grid">
                  {Object.entries(exam.syllabus).map(([subject, topics]) => (
                    <div className="syllabus-card" key={subject}>
                      <div className="syllabus-subject">
                        <BookOpen size={14} style={{ color: accentIsGold ? T.gold : T.blue, flexShrink: 0 }} />
                        {subject}
                      </div>
                      {topics.map((t) => (
                        <div className="syllabus-topic" key={t}>
                          <ChevronsRight size={11} style={{ color: accentIsGold ? T.gold : T.blue, flexShrink: 0 }} />
                          {t}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </SectionCard>

              {/* 5. Selection Process */}
              <SectionCard id="selection" label="Selection Process" icon={ListChecks} exam={exam}>
                <h2 className="section-title">{exam.shortName} <span>Selection Process</span></h2>
                <p style={{ color: T.gray600, fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  {exam.selectionProcess.length}-stage selection process for {exam.shortName} 2026 recruitment.
                </p>
                <div className="step-grid">
                  {exam.selectionProcess.map(({ step, title, desc, icon: Icon }) => (
                    <div className="step-item" key={step}>
                      <div className="step-num">{step}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <Icon size={15} style={{ color: accentIsGold ? T.gold : T.blue }} />
                          <span style={{ fontWeight: 700, fontSize: '0.9rem', color: T.navy }}>{title}</span>
                        </div>
                        <p style={{ fontSize: '0.83rem', color: T.gray600, lineHeight: 1.6 }}>{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>

              {/* 6. Eligibility */}
              <SectionCard id="eligibility" label="Eligibility Criteria" icon={GraduationCap} exam={exam}>
                <h2 className="section-title">{exam.shortName} <span>Eligibility</span> Criteria</h2>
                <p style={{ color: T.gray600, fontSize: '0.875rem', marginBottom: '1.5rem' }}>Check your eligibility before applying for {exam.shortName} 2026.</p>
                <div className="elig-grid">
                  {[
                    { label: 'Educational Qualification', icon: GraduationCap, value: exam.eligibility.education },
                    { label: 'Age Limit',                 icon: Clock,         value: exam.eligibility.age },
                    { label: 'Nationality',               icon: MapPin,        value: exam.eligibility.nationality },
                    { label: 'Attempts',                  icon: Target,        value: exam.eligibility.attempts },
                  ].map(({ label, icon: Icon, value }) => (
                    <div className="elig-item" key={label}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                        <Icon size={13} style={{ color: accentIsGold ? T.gold : T.blue }} />
                        <div className="elig-label">{label}</div>
                      </div>
                      <div className="elig-value">{value}</div>
                    </div>
                  ))}
                </div>
              </SectionCard>

              {/* 7. Salary */}
              <SectionCard id="salary" label="Salary & Benefits" icon={DollarSign} exam={exam}>
                <h2 className="section-title">{exam.shortName} <span>Salary</span> & Benefits</h2>
                <div className="salary-hero">
                  {[
                    { label: 'Basic Pay', value: exam.salary.basic },
                    { label: 'Gross Pay (Metro)', value: exam.salary.gross },
                    { label: 'CTC (First Year)', value: exam.salary.ctc },
                  ].map(({ label, value }) => (
                    <div className="salary-stat" key={label}>
                      <div className="salary-stat-label">{label}</div>
                      <div className="salary-stat-value">{value}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', color: T.blue, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Allowances</div>
                    <div className="allow-grid" style={{ gridTemplateColumns: '1fr' }}>
                      {exam.salary.allowances.map((a) => (
                        <div className="allow-item" key={a}>
                          <CheckCircle size={13} style={{ color: T.success, flexShrink: 0 }} />{a}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', color: T.blue, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Perks</div>
                    <div className="allow-grid" style={{ gridTemplateColumns: '1fr' }}>
                      {exam.salary.perks.map((p) => (
                        <div className="allow-item" key={p}>
                          <Star size={12} style={{ color: T.gold, flexShrink: 0 }} />{p}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SectionCard>

              {/* 8. Strategy */}
              <SectionCard id="strategy" label="Preparation Strategy" icon={Brain} exam={exam}>
                <h2 className="section-title">4-Month <span>Strategy</span> for {exam.shortName}</h2>
                <p style={{ color: T.gray600, fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  A proven month-wise plan from foundation to full-mock phase to maximize your score.
                </p>
                <div className="strategy-grid">
                  {exam.strategy.map((s, i) => (
                    <div className="strategy-card" key={s.month}>
                      <div style={{ position: 'absolute', top: 0, right: 0, width: 60, height: 60, background: `${accentIsGold ? 'rgba(212,160,23,0.07)' : 'rgba(27,110,181,0.07)'}`, borderBottomLeftRadius: 60 }} />
                      <div className="strategy-month">{s.month}</div>
                      <div className="strategy-focus">{s.focus}</div>
                      {s.tips.map((tip) => (
                        <div className="strategy-tip" key={tip}>
                          <SquareCheckBig size={12} style={{ color: accentIsGold ? T.gold : T.blue, flexShrink: 0, marginTop: 1 }} />
                          {tip}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                  <a href="https://app.prepgrind.com/register" target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ margin: '0 auto' }}>
                    <Zap size={15} />Start Your Preparation Now
                  </a>
                </div>
              </SectionCard>

              {/* 9. Cutoffs */}
              <SectionCard id="cutoffs" label="Cutoff Trends" icon={BarChart3} exam={exam}>
                <h2 className="section-title">{exam.shortName} <span>Cutoff</span> Trends</h2>
                <p style={{ color: T.gray600, fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Category-wise Prelims and Mains cutoffs for the last 3 years (out of 100).
                </p>
                <CutoffSection exam={exam} />
                <div style={{ background: T.sky, border: `1px solid rgba(27,110,181,0.2)`, borderRadius: 10, padding: '10px 14px', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <Info size={14} style={{ color: T.blue, flexShrink: 0, marginTop: 1 }} />
                  <p style={{ fontSize: '0.78rem', color: T.blue, lineHeight: 1.5 }}>Cutoffs vary year-by-year based on vacancy count, difficulty level, and total applicants. Use these as a benchmark — always target 5–10 marks above the trend.</p>
                </div>
              </SectionCard>

              {/* 10. FAQs */}
              <SectionCard id="faqs" label="FAQs" icon={MessageCircleQuestion} exam={exam}>
                <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
                <p style={{ color: T.gray600, fontSize: '0.875rem', marginBottom: '1.5rem' }}>Common questions about {exam.shortName} 2026 exam preparation and selection process.</p>
                {exam.faqs.map((faq, i) => (
                  <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
                    <button className="faq-btn" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                      <span className="faq-q">
                        <span className="faq-num">{String(i + 1).padStart(2, '0')}</span>
                        {faq.q}
                      </span>
                      <span className="faq-chevron" style={{ color: openFaq === i ? '#fff' : T.gray400, transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0)', transition: 'all 0.25s' }}>
                        <ChevronDown size={13} />
                      </span>
                    </button>
                    <div className="faq-answer">
                      <div className="faq-answer-inner"><p>{faq.a}</p></div>
                    </div>
                  </div>
                ))}
              </SectionCard>

              {/* Bottom CTA */}
              <div className="bottom-cta">
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ width: 52, height: 52, background: 'rgba(212,160,23,0.15)', border: '1px solid rgba(212,160,23,0.3)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                    <Trophy size={24} style={{ color: T.goldBright }} />
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 'clamp(1.3rem,2.5vw,1.8rem)', color: '#fff', marginBottom: '0.75rem' }}>
                    Ready to Crack {exam.shortName} 2026?
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem', marginBottom: '1.75rem', maxWidth: 480, margin: '0 auto 1.75rem' }}>
                    Join 50,000+ aspirants already preparing with PrepBanker. Free mock tests, live exams, and smart analytics.
                  </p>
                  <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a href="https://app.prepgrind.com/register" target="_blank" rel="noopener noreferrer" className="btn-gold">
                      <Sparkles size={16} />Start Practicing Now
                    </a>
                    <a href="/mock-tests" className="btn-outline-white">
                      <FileText size={16} />View All Mock Tests
                    </a>
                  </div>
                </div>
              </div>

            </main>
          </div>
        </div>

        {/* ── Footer ─────────────────────────────────── */}
        <footer style={{ background: 'linear-gradient(180deg,#07102A 0%,#030a18 100%)', borderTop: '1px solid rgba(212,160,23,0.15)', color: 'rgba(255,255,255,0.7)', padding: '3rem 0 2rem' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
              {/* Brand */}
              <div style={{ gridColumn: 'span 2' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1rem' }}>
                  <div style={{ width: 38, height: 38, background: 'linear-gradient(135deg,#D4A017,#F0B429)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display',serif", fontWeight: 800, fontSize: '1.1rem', color: '#07102A' }}>P</div>
                  <div>
                    <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: '1.2rem', color: '#fff' }}>Prep<span style={{ color: '#F0B429' }}>Banker</span></div>
                    <div style={{ fontSize: '0.6rem', color: '#94A3B8', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Banking Exam Prep</div>
                  </div>
                </div>
                <p style={{ fontSize: '0.85rem', lineHeight: 1.7, maxWidth: 280, marginBottom: '1rem' }}>
                  India's most trusted banking exam preparation platform for SBI PO and IBPS PO aspirants.
                </p>
              </div>
              {/* Exams */}
              <div>
                <h4 style={{ color: '#F0B429', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>Exams</h4>
                {[['SBI PO', '/sbi-po'], ['IBPS PO', '/ibps-po'], ['All Exams', '/exams']].map(([l, h]) => (
                  <div key={h} style={{ marginBottom: 8 }}><a href={h} style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', fontSize: '0.875rem' }}>{l}</a></div>
                ))}
              </div>
              {/* Prepare */}
              <div>
                <h4 style={{ color: '#F0B429', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>Prepare</h4>
                {[['Mock Tests', '/mock-tests'], ['Live Tests', '/live-tests'], ['Current Affairs', '/current-affairs']].map(([l, h]) => (
                  <div key={h} style={{ marginBottom: 8 }}><a href={h} style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', fontSize: '0.875rem' }}>{l}</a></div>
                ))}
              </div>
              {/* Legal */}
              <div>
                <h4 style={{ color: '#F0B429', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>Legal</h4>
                {[['Terms', '/terms'], ['Privacy', '/privacy'], ['Contact', '/contact']].map(([l, h]) => (
                  <div key={h} style={{ marginBottom: 8 }}><a href={h} style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', fontSize: '0.875rem' }}>{l}</a></div>
                ))}
              </div>
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>
              <p>© {new Date().getFullYear()} PrepBanker. All rights reserved. Made with ♥ for Banking Aspirants.</p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {[['Terms', '/terms'], ['Privacy', '/privacy'], ['Contact', '/contact']].map(([l, h]) => (
                  <a key={h} href={h} style={{ color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>{l}</a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}