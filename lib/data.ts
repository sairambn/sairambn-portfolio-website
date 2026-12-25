export const profile = {
  name: 'Sairam Nagarajan',
  shortName: 'Sairam BN',
  handle: 'sairambn',
  role: 'Software Engineer',
  headline: 'Building resilient software colleges and businesses actually run on.',
  tagline:
    'Assistant Professor in AI & ML teaching Operating Systems, practicing DSA daily, and engineering browser tools for timetables, exam results, and live events.',
  openTo: 'Open to SDE roles · Bangalore, Hyderabad or Remote',
  education:
    "M.E. Computer Software Engineering · CEG, Anna University '25",
  location: 'Chennai, India',
  coordinates: '13.0109° N, 80.2354° E',
  email: 'bnsairam14@gmail.com',
  github: 'https://github.com/sairambn',
  linkedin: 'https://www.linkedin.com/in/sairambn/',
  leetcode: 'https://leetcode.com/u/sairambn/',
};

export const heroStats = [
  { label: 'Education', value: "M.E. · CEG '25", sub: 'Anna University' },
  { label: 'Teaching', value: 'Operating Systems', sub: 'Asst. Prof, AI & ML' },
  { label: 'Shipped', value: '6+ Live Systems', sub: 'College & Client' },
  { label: 'Practice', value: 'NeetCode 250', sub: 'Daily Python & Java' },
];

export type ProjectCategory = 'all' | 'college' | 'product' | 'client';

export type ProjectVisualId =
  | 'timetable'
  | 'results'
  | 'paperwhite'
  | 'hackathon'
  | 'fitness'
  | 'naiyapudai';

export type CaseStudy = {
  problem: string;
  built: string;
  architecture: string[];
  result: string;
  role: string;
  year: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  outcome: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  description: string;
  stack: string[];
  featured?: boolean;
  visual: ProjectVisualId;
  live?: string;
  github?: string;
  caseStudy: CaseStudy;
};

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'college', label: 'College Tools' },
  { id: 'product', label: 'Products' },
  { id: 'client', label: 'Client Sites' },
];

export const projects: Project[] = [
  {
    id: 'timetable',
    index: '01',
    title: 'Master Timetable Generator',
    outcome: '0 conflicts',
    category: 'college',
    categoryLabel: 'College Tool',
    description:
      'Browser constraint solver modeling teachers, classes, and rooms simultaneously. Generates conflict-free weekly schedules with class/teacher views and instant CSV export.',
    stack: ['JavaScript', 'Constraint Solver', 'Algorithms', 'CSV Export'],
    featured: true,
    visual: 'timetable',
    live: 'https://master-timetable-generator.vercel.app',
    github: 'https://github.com/sairambn/master-timetable-generator',
    caseStudy: {
      problem:
        'Building a department timetable manually meant hours of spreadsheet juggling — one change cascaded into double-booked faculty, clashing labs, or missing periods.',
      built:
        'A zero-backend constraint solver running completely inside the browser. Staff input teachers, subjects, classes, and room limits and receive verified schedules instantly.',
      architecture: [
        'Encodes hard constraints: teacher uniqueness, room capacity, lab continuity, and daily caps',
        'Dual projection views (by class section and by individual faculty member) from a single state graph',
        'Instant client-side CSV export ready for department circulars and printing',
      ],
      result:
        'Produces guaranteed conflict-free schedules in seconds with no server setup. Built specifically for real college department workflows.',
      role: 'Solo Engineer & Designer',
      year: '2025',
    },
  },
  {
    id: 'results',
    index: '02',
    title: 'Result Analysis Portal',
    outcome: 'One-pass Excel',
    category: 'college',
    categoryLabel: 'College Tool',
    description:
      'Exam-cell automation pipeline: upload raw mark sheets to compute subject pass percentages, toppers, arrear clusters, and formatted FRONT + MARK Excel reports in a single pass.',
    stack: ['TypeScript', 'Data Pipelines', 'XLSX', 'React'],
    featured: true,
    visual: 'results',
    live: 'https://aiml-stats-portal.vercel.app',
    github: 'https://github.com/sairambn/aiml-stats-portal',
    caseStudy: {
      problem:
        'After every semester, faculty spent days manually slicing raw mark spreadsheets to calculate pass percentages, toppers, and arrear counts for university audits.',
      built:
        'A strict TypeScript parsing and reporting portal that ingests mark sheets, validates columns, aggregates cohort metrics, and generates formatted audit-ready Excel workbooks.',
      architecture: [
        'Schema-tolerant spreadsheet ingestion handling missing values, absentees, and edge grades',
        'Automated cohort segmentation: toppers, distinction bands, pass/fail ratios, and arrear groupings',
        'Single-pass styled Excel generator outputting FRONT summary and detailed MARK sheets',
      ],
      result:
        'Compresses hours of error-prone spreadsheet work into a fast, repeatable one-pass upload-and-export flow for the exam cell.',
      role: 'Solo Engineer',
      year: '2025',
    },
  },
  {
    id: 'paperwhite',
    index: '03',
    title: 'Paperwhite',
    outcome: '100% private',
    category: 'product',
    categoryLabel: 'Product',
    description:
      'Zero-upload white-background studio. Drop up to 15 product photos, strip backgrounds right in the browser, and export everything as a single ZIP. No login, free forever.',
    stack: ['TypeScript', 'React 19', 'TanStack Start', 'Client ML'],
    visual: 'paperwhite',
    live: 'https://paperwhite-bg.vercel.app',
    github: 'https://github.com/sairambn/pure-white-background',
    caseStudy: {
      problem:
        'Small sellers and designers need crisp pure-white product photos, yet existing tools force accounts, watermarks, per-image credits, or uploading private photos to remote servers.',
      built:
        'A local-first browser image studio supporting batch processing of up to 15 product images with pure-white background replacement and one-click ZIP bundling.',
      architecture: [
        '100% client-side execution — product photos never leave the user device',
        'Batch queue supporting up to 15 concurrent photos with clean progress feedback',
        'Automatic canvas normalization and client-side ZIP archiving for fast e-commerce listing',
      ],
      result:
        'Ships free forever with zero server inference cost, zero account friction, and total privacy for creators.',
      role: 'Creator & Engineer',
      year: '2026',
    },
  },
  {
    id: 'hackathon',
    index: '04',
    title: 'AI Problem Solve-a-Thon',
    outcome: 'Ran live on event day',
    category: 'college',
    categoryLabel: 'Event Platform',
    description:
      'Full hackathon platform built for a department event. Handled team registration, balanced problem assignment by team size, and live solution collection through GitHub pull requests.',
    stack: ['TypeScript', 'React', 'Vite', 'GitHub PRs'],
    visual: 'hackathon',
    live: 'https://ai-thon-one.vercel.app',
    github: 'https://github.com/sairambn/AI-Competition',
    caseStudy: {
      problem:
        'Running a department AI hackathon over Google Forms and email meant chaotic problem distribution and messy code submissions during judging.',
      built:
        'A dedicated event web platform coordinating registration, deterministic problem assignment based on team size, and structured GitHub PR submission tracking.',
      architecture: [
        'Live team registration and problem-tier allocation keyed to team size',
        'GitHub PR workflow giving judges a clean, diffable audit trail for every submission',
        'Lightweight Vite + React bundle built to stay snappy on crowded campus Wi-Fi',
      ],
      result:
        'Powered the live event end-to-end with real student teams submitting working solutions through it on competition day.',
      role: 'Platform Lead & Organizer',
      year: '2025',
    },
  },
  {
    id: 'fitness',
    index: '05',
    title: 'Total Fitness Studio',
    outcome: 'Live client site',
    category: 'client',
    categoryLabel: 'Client Site',
    description:
      'Production SSR website for a 4.9-star neighborhood gym. Engineered for fast mobile loads, local search discovery, embedded Maps, and instant call / WhatsApp inquiry flows.',
    stack: ['TypeScript', 'SSR', 'Local SEO', 'Vercel'],
    visual: 'fitness',
    live: 'https://total-fitness-studio-livid.vercel.app',
    github: 'https://github.com/sairambn/TotalFitnessStudio',
    caseStudy: {
      problem:
        'A top-rated local gym had strong word-of-mouth but lacked a fast, search-visible web presence converting mobile visitors into walk-in trials.',
      built:
        'An SSR storefront designed for mobile-first speed, structured local SEO metadata, Google Maps directions, and one-tap Call and WhatsApp conversion buttons.',
      architecture: [
        'Server-rendered semantic HTML tuned for local search indexing and fast Core Web Vitals',
        'Zero-friction lead actions: click-to-call, prefilled WhatsApp inquiry, and direct Maps pin',
        'Clean typographic layout maintaining visual authority on budget Android devices',
      ],
      result:
        'Running smoothly in production and actively converting local search visitors into gym inquiries.',
      role: 'Developer & SEO Setup',
      year: '2025',
    },
  },
  {
    id: 'naiyapudai',
    index: '06',
    title: 'Naiyapudai Growth Studio',
    outcome: 'Live production',
    category: 'client',
    categoryLabel: 'Client Site',
    description:
      'Brand website and local SEO architecture for a growth studio serving Tamil Nadu businesses. Server-rendered for speed, clarity, and search visibility.',
    stack: ['TypeScript', 'SSR', 'SEO', 'Production'],
    visual: 'naiyapudai',
    live: 'https://naiyapudai.vercel.app',
    github: 'https://github.com/sairambn/naiyapudai-growth-studio',
    caseStudy: {
      problem:
        'A growing regional agency needed a credible, high-converting digital headquarters that reflected their craft and ranked cleanly for Tamil Nadu commercial searches.',
      built:
        'A sharp SSR web platform with structured service positioning, clean regional SEO foundations, and lightweight performance budgets.',
      architecture: [
        'Server-side rendering with structured metadata and clean crawlable route hierarchy',
        'Editorial layout designed to foreground proof of work and rapid contact initiation',
        'Deployed on Vercel edge network with strict security and cache headers',
      ],
      result:
        'Live in production supporting the studio’s outreach across Tamil Nadu brands.',
      role: 'Full-Stack Developer',
      year: '2025',
    },
  },
];

export const experience = [
  {
    period: '2025 — Present',
    role: 'Assistant Professor, AI & Machine Learning',
    place: 'Jeppiaar Engineering College, Chennai',
    tag: 'Teaching & Building',
    points: [
      'Teaching Operating Systems and Cloud Service Management to undergraduate AI & ML cohorts.',
      'Designing and shipping internal department software — timetable solvers, exam-result pipelines, and live hackathon platforms.',
    ],
  },
  {
    period: '2023 — 2025',
    role: 'M.E., Computer Software Engineering',
    place: 'College of Engineering Guindy, Anna University',
    tag: 'Postgraduate',
    points: [
      'Rigorous grounding in algorithms, systems engineering, and software architecture at Anna University’s flagship campus.',
    ],
  },
];

export const principles = [
  {
    index: '01',
    title: 'Readable first',
    body: 'Code is read ten times more than it is written. Write it so the next engineer understands it without a walkthrough.',
  },
  {
    index: '02',
    title: 'Correct under edge cases',
    body: 'Handle the weird rows, empty inputs, and race conditions. Clever code that breaks under real load is not clever.',
  },
  {
    index: '03',
    title: 'Show up every day',
    body: 'DSA daily, shipping weekly. Consistency compounds faster than bursts of motivation.',
  },
  {
    index: '04',
    title: 'Finish the last 10%',
    body: 'If real people cannot open it, understand it, and rely on it, the job is not finished.',
  },
];

export const skillGroups = [
  {
    title: 'Core Foundations',
    items: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Python',
      'Java',
      'OOP & Design',
    ],
  },
  {
    title: 'Engineering & Data',
    items: ['TypeScript', 'SQL', 'Git & GitHub', 'System Design Basics', 'pandas'],
  },
  {
    title: 'Web & Shipping',
    items: ['React / Next.js', 'TanStack Start', 'Vite', 'SSR & Local SEO', 'Vercel'],
  },
  {
    title: 'Currently Sharpening',
    items: ['Advanced DSA', 'Distributed Systems', 'Backend Architecture', 'Cloud Services'],
  },
];

export const practiceSignal = {
  since: 'July 2026',
  summary:
    'Honest signal over vanity green-square grids: daily algorithm reps, maintained repos, and production systems.',
  metrics: [
    { value: 'Daily', label: 'DSA Reps', note: 'NeetCode 250 · Python · Java · C++' },
    { value: '11', label: 'Public Repos', note: 'Open source & actively maintained' },
    { value: '6+', label: 'Live Systems', note: 'College tools & paying clients' },
  ],
  weeks: [
    { label: 'W-3', level: 2, desc: 'Steady' },
    { label: 'W-2', level: 3, desc: 'High' },
    { label: 'W-1', level: 3, desc: 'High' },
    { label: 'Now', level: 3, desc: 'Active' },
  ],
  lanes: [
    {
      title: 'NeetCode 250 Daily',
      body: 'Clean, commented solutions in Python, Java, and C++ focused on patterns and edge cases.',
      href: 'https://github.com/sairambn/neetcode-250-daily',
      tag: 'DSA',
    },
    {
      title: 'Systems in Production',
      body: 'Scheduling engines, exam pipelines, event apps, and client sites that stay running after launch.',
      href: 'https://github.com/sairambn',
      tag: 'TypeScript',
    },
  ],
};
