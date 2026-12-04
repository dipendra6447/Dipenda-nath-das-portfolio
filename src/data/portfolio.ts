export type ProjectCategory = 'All' | 'Fintech' | 'EdTech' | 'Web App';

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  url: string;
  summary: string;
  architectureNotes: string[];
  impact: string;
  tech: string[];
  featured?: boolean;
  visualType: 'fintech' | 'lms' | 'edtech' | 'jobs' | 'realestate';
}

export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: string[];
}

export interface ExperiencePillar {
  id: string;
  label: string;
  headline: string;
  bullets: string[];
}

export interface MetricHighlight {
  value: string;
  label: string;
  context: string;
}

export interface ValuePillar {
  index: string;
  title: string;
  description: string;
}

export const RESUME_PDF_URL = '/assets/aistudio/DipendranathDas_Resume__1__9b231a54.pdf';

export const PROFILE = {
  name: 'Dipendra Nath Das',
  role: 'Senior Frontend Developer',
  coreStack: ['React.js', 'Next.js', 'TypeScript', 'Node.js'],
  email: 'dipendra6447@gmail.com',
  phone: '+91 9836073767',
  phoneHref: 'tel:+919836073767',
  githubUrl: 'https://github.com/dipendra6447',
  githubLabel: 'github.com/dipendra6447',
  location: 'Kolkata, West Bengal, India',
  headline: 'Engineering high-speed fintech & EdTech interfaces at scale.',
  summary:
    "Results-driven Senior Frontend Developer with 8+ years of experience architecting scalable web applications for India's leading investment analytics and stock market education platforms — StockEdge and Elearnmarkets.",
  extendedSummary:
    'Deep expertise in React.js and Next.js with a proven track record of improving application performance by up to 70%, building complex market dashboards, LMS learning portals, and responsive financial visualizations for millions of active users.',
};

export const METRICS: MetricHighlight[] = [
  {
    value: '8+ yrs',
    label: 'Frontend Engineering',
    context: 'Production React, Next.js & TypeScript systems',
  },
  {
    value: '70%',
    label: 'Performance Lift',
    context: 'Via SSR/SSG, lazy loading, memoization & LCP tuning',
  },
  {
    value: '3M+',
    label: 'Registered Learners',
    context: 'Served on Elearnmarkets LMS frontend',
  },
  {
    value: '150+',
    label: 'Market Courses',
    context: 'Delivered across 7 regional languages',
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'stockedge-fintech',
    title: 'Fintech Web Application — StockEdge',
    subtitle: 'Market Analytics & Portfolio Platform',
    category: 'Fintech',
    url: 'https://stockedge.com',
    summary:
      'A comprehensive financial analytics platform featuring real-time NSE/BSE stock screeners, FII/DII activity tracking, IPO listings, AI chart patterns, sector rotation tools, and portfolio management dashboards.',
    architectureNotes: [
      'Engineered scalable React.js and Next.js interfaces for web.stockedge.com serving active retail investors and traders.',
      'Integrated live NSE/BSE REST API feeds with interactive stock, candlestick, and portfolio performance charts.',
      'Improved runtime responsiveness by up to 70% using route-level code splitting, memoization, and bundle tree-shaking.',
    ],
    impact: 'Live NSE/BSE data feeds · Real-time screeners & charts',
    tech: ['React.js', 'Next.js', 'Node.js', 'MySQL', 'REST APIs', 'Chart.js'],
    featured: true,
    visualType: 'fintech',
  },
  {
    id: 'elearnmarkets-lms',
    title: 'Elearnmarkets',
    subtitle: 'Stock Market Learning Management System',
    category: 'EdTech',
    url: 'https://www.elearnmarkets.com/',
    summary:
      "Built the complete user-facing frontend of one of India's leading stock market education platforms — including course catalogue, video player interfaces, webinar portals, quiz modules, and learner progress dashboards.",
    architectureNotes: [
      'Architected modular reusable React component libraries shared across StockEdge and Elearnmarkets products.',
      'Implemented Next.js Server-Side Rendering (SSR) and Static Site Generation (SSG) for SEO growth and faster LCP.',
      'Engineered accessible, pixel-perfect responsive experiences across 150+ courses in 7 languages for 3M+ learners.',
    ],
    impact: '3M+ learners · 150+ certified courses in 7 languages',
    tech: ['Next.js', 'React.js', 'HTML5', 'CSS3', 'JavaScript'],
    featured: true,
    visualType: 'lms',
  },
  {
    id: 'cs-smart',
    title: 'CS Smart',
    subtitle: 'Interactive Educational Web Platform',
    category: 'EdTech',
    url: 'https://cs-smart.vercel.app/',
    summary:
      'A responsive, interactive educational platform built with Next.js and modern CSS. Features structured learning modules, clean navigation, and fluid layouts engineered for seamless study across every screen size.',
    architectureNotes: [
      'Structured content architecture with crisp visual hierarchy and distraction-free lesson navigation.',
      'Responsive grid and adaptive typography tuned for both desktop classrooms and mobile study sessions.',
      'Deployed on Vercel with optimized static assets and fast page transitions.',
    ],
    impact: 'Responsive multi-device learning experience',
    tech: ['Next.js', 'React.js', 'HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    visualType: 'edtech',
  },
  {
    id: 'job-nest',
    title: 'Job Nest',
    subtitle: 'Job Listing & Discovery Platform',
    category: 'Web App',
    url: 'https://job-nest-mauve.vercel.app/',
    summary:
      'A full-featured job listing and search platform with dynamic filtering, detailed opportunity views, and responsive card-based layouts designed for fast, intuitive career browsing on desktop and mobile.',
    architectureNotes: [
      'Dynamic client-side filtering and instant search state updates with zero page reloads.',
      'Clean card-based discovery layout with clear role summaries and scannable detail views.',
      'Mobile-first touch targets and responsive layout breakpoints deployed on Vercel.',
    ],
    impact: 'Dynamic search & responsive card discovery',
    tech: ['Next.js', 'React.js', 'HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    visualType: 'jobs',
  },
  {
    id: 'real-estate-platform',
    title: 'Real Estate Platform',
    subtitle: 'Property Showcase & Search Portal',
    category: 'Web App',
    url: 'https://real-estate-three-lac.vercel.app/',
    summary:
      'A visually polished real estate listing portal featuring curated property cards, search and filter controls, and a responsive multi-column grid crafted for high visual impact across devices.',
    architectureNotes: [
      'High-impact property listing cards with structured specs, pricing hierarchy, and hover elevation.',
      'Responsive search and multi-criteria filtering built for effortless cross-device browsing.',
      'Optimized Next.js asset delivery deployed seamlessly on Vercel.',
    ],
    impact: 'Interactive property filtering & responsive grid',
    tech: ['Next.js', 'React.js', 'HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    visualType: 'realestate',
  },
];

export const EXPERIENCE = {
  role: 'Software Engineer — Senior Frontend Developer',
  company: 'StockEdge & Elearnmarkets (Kredent InfoEdge Pvt. Ltd.)',
  period: 'May 2018 – Present · 7+ Years',
  location: 'Kolkata, West Bengal, India',
  overview:
    "Contributing across Kredent InfoEdge's flagship products: StockEdge (NSE/BSE stock analytics, AI chart patterns, screeners, sector rotation, portfolio tracking) and Elearnmarkets (150+ certified market courses in 7 languages serving 3M+ learners).",
  pillars: [
    {
      id: 'architecture',
      label: 'Platform & Architecture',
      headline: 'Scalable React & Next.js systems powering millions of sessions',
      bullets: [
        "Engineered and maintained scalable frontend applications for StockEdge's web platform (web.stockedge.com) covering stock screeners, FII/DII tracking, IPO listings, AI chart patterns, sector rotation, and live market dashboards.",
        "Built and enhanced Elearnmarkets' LMS frontend — course catalogue, video player interfaces, progress dashboards, quiz/assessment modules, and learner profiles for 3M+ registered users.",
        'Migrated legacy monolithic frontend architecture into a modular, component-driven codebase with reusable React libraries, cutting feature delivery time.',
        'Implemented Next.js Server-Side Rendering (SSR) and Static Site Generation (SSG) across critical pages, dramatically boosting SEO and initial load speed.',
      ],
    },
    {
      id: 'performance',
      label: 'Performance (70% Gain)',
      headline: 'Up to 70% faster runtime & page loads across core web vitals',
      bullets: [
        'Dynamic code splitting and React.lazy() for route-level lazy loading to trim initial JavaScript payloads.',
        'Image optimization and next/image integration for substantially faster Largest Contentful Paint (LCP).',
        'Targeted memoization with React.memo, useMemo, and useCallback to eliminate unnecessary re-renders in data-dense market views.',
        'Efficient Redux & Context API state patterns to prevent prop drilling and redundant API calls, backed by Webpack/Vite bundle analysis and tree-shaking.',
      ],
    },
    {
      id: 'ui-ux',
      label: 'UI/UX & Visualization',
      headline: 'Data-rich financial charts & shared cross-product design systems',
      bullets: [
        'Designed and built fully responsive UI components for admin panels, trader dashboards, course landing pages, and webinar portals across mobile, tablet, and desktop.',
        'Engineered interactive financial visualizations — stock charts, candlestick charts, and portfolio performance graphs wired to live market APIs.',
        'Created and maintained a shared component library enforcing visual consistency across both StockEdge and Elearnmarkets.',
      ],
    },
    {
      id: 'collaboration',
      label: 'Integration & Delivery',
      headline: 'End-to-end API integration, engineering standards & Agile execution',
      bullets: [
        'Integrated REST APIs for real-time NSE/BSE stock data, JWT authentication, payment gateways, and webinar platforms alongside backend teams.',
        'Collaborated in Agile/Scrum sprints with product managers, UI/UX designers, QA engineers, and backend engineers to ship features on schedule.',
        'Led code reviews and established component architecture, folder structure, and coding standards adopted across the frontend team.',
        'Developed and deployed branded HTML email campaigns with WhatsApp community CTAs to drive course and webinar registrations.',
      ],
    },
  ] as ExperiencePillar[],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Languages',
    summary: 'Strongly typed modern web fundamentals and data querying.',
    items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    id: 'frameworks',
    category: 'Frameworks & State',
    summary: 'Component-driven frontend architectures and Node.js services.',
    items: ['React.js', 'Next.js', 'Redux', 'Context API', 'Node.js', 'Express.js'],
  },
  {
    id: 'styling',
    category: 'Styling & Systems',
    summary: 'Responsive multi-device interfaces and reusable UI libraries.',
    items: ['Tailwind CSS', 'Styled Components', 'SCSS / SASS', 'Bootstrap', 'Responsive Design'],
  },
  {
    id: 'performance',
    category: 'Performance & SEO',
    summary: 'Core Web Vitals tuning, rendering strategy, and bundle hygiene.',
    items: ['Code Splitting', 'Lazy Loading', 'SSR / SSG', 'Web Vitals', 'SEO Optimization'],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Commerce (B.Com)',
  institution: 'Khalisani Mahavidyalaya, West Bengal',
  period: '2014 – 2017',
};

export const VALUE_PILLARS: ValuePillar[] = [
  {
    index: '01',
    title: 'Fintech & EdTech Domain Depth',
    description:
      'Proven experience building complex, data-heavy financial analytics dashboards and high-traffic online learning systems.',
  },
  {
    index: '02',
    title: 'Performance-First Engineering',
    description:
      'Every feature is profiled, memoized, bundle-checked, and tested across browsers and devices before shipping.',
  },
  {
    index: '03',
    title: 'Cross-Functional Execution',
    description:
      '7+ years partnering closely with product managers, UI/UX designers, QA, and backend teams from handoff to production.',
  },
  {
    index: '04',
    title: 'Scalable Component Architecture',
    description:
      'Clean, maintainable TypeScript & React patterns and shared UI libraries designed to grow with the product.',
  },
];
