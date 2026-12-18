export interface ServiceItem {
  slug: string
  index: string
  title: string
  tagline: string
  description: string
  overview: string
  challenges: string[]
  capabilities: string[]
  deliverables: string[]
  idealFor: string[]
}

export interface ProjectScreenshot {
  src: string
  alt: string
  caption: string
}

export interface ConceptProject {
  slug: string
  name: string
  industry: string
  domain: string
  statusLabel: 'Concept / Demo Project'
  summary: string
  overview: string
  problem: string
  solution: string
  architectureNotes: string
  stack: string[]
  accentFrom: string
  accentTo: string
  screenshots: ProjectScreenshot[]
}

export interface AdvantageItem {
  index: string
  title: string
  description: string
}

export interface CoreValueItem {
  index: string
  title: string
  description: string
}

export interface ProcessStep {
  step: string
  title: string
  description: string
  deliverables: string[]
}

export interface InsightArticle {
  slug: string
  category: string
  title: string
  excerpt: string
  readTime: string
  publishedLabel: string
  sections: Array<{
    heading: string
    paragraphs: string[]
  }>
}

export interface CareerTrack {
  id: string
  title: string
  focus: string
  description: string
  skills: string[]
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'custom-software-development',
    index: '01',
    title: 'Custom Software Development',
    tagline: 'Resilient Core Systems',
    description:
      'Bespoke backend platforms, distributed APIs, and domain-specific software engineered with clean architecture, strict type safety, and long-term maintainability.',
    overview:
      'Off-the-shelf tools rarely fit unique operational models. D4D Technologies designs and builds tailored software systems aligned directly with your business logic, security boundaries, and growth roadmap.',
    challenges: [
      'Legacy workflows slowed down by fragmented spreadsheets and manual handoffs',
      'Brittle monolithic systems that resist feature updates and third-party integrations',
      'Lack of observability, automated testing, and predictable deployment pipelines',
    ],
    capabilities: [
      'Domain-Driven Architecture',
      'REST & GraphQL API Design',
      'Event-Driven Microservices',
      'Database Modeling & Optimization',
      'Legacy System Modernization',
      'Automated Test Suites',
    ],
    deliverables: [
      'System architecture & data schema blueprint',
      'Modular, type-safe source codebase',
      'CI/CD pipeline & observability setup',
      'Technical documentation & handover',
    ],
    idealFor: [
      'Growing startups replacing manual operations with proprietary platforms',
      'Businesses consolidating disconnected internal tools into one unified system',
    ],
  },
  {
    slug: 'web-development',
    index: '02',
    title: 'Web Development',
    tagline: 'High-Velocity Web Platforms',
    description:
      'Responsive, accessible, and SEO-ready web applications engineered for sub-second interactions, refined motion, and global reach.',
    overview:
      'Your web platform is often your primary product surface and brand anchor. We engineer modern web applications that balance aesthetic precision with Core Web Vitals performance and WCAG accessibility.',
    challenges: [
      'Slow initial page loads and bloated client bundles hurting conversion and SEO',
      'Inconsistent UI patterns across marketing sites and web applications',
      'Poor mobile responsiveness and missing accessibility semantics',
    ],
    capabilities: [
      'React, Next.js & TypeScript SPAs/SSR',
      'Reusable Design Systems & UI Libraries',
      'Interactive Canvas & Motion Engineering',
      'Technical SEO & Structured Metadata',
      'Edge Caching & Bundle Optimization',
      'WCAG-Minded Accessibility',
    ],
    deliverables: [
      'Responsive desktop, tablet, and mobile web app',
      'Component library & style tokens',
      'SEO metadata, sitemap, and performance audit',
      'Production-ready deployment configuration',
    ],
    idealFor: [
      'Technology brands launching flagship product & marketing platforms',
      'Teams building data-rich customer portals and operational dashboards',
    ],
  },
  {
    slug: 'mobile-application-development',
    index: '03',
    title: 'Mobile Application Development',
    tagline: 'Fluid iOS & Android Apps',
    description:
      'Intuitive cross-platform and mobile-first applications engineered for smooth gestures, offline resilience, and seamless cloud synchronization.',
    overview:
      'Modern users expect mobile experiences that respond instantly—even on unreliable networks. D4D Technologies builds dependable iOS and Android applications backed by clean APIs and real-time sync.',
    challenges: [
      'Maintaining two separate native codebases with diverging UX and double engineering cost',
      'Data loss or broken screens when users move across low-connectivity environments',
      'Sluggish scrolling, heavy battery drain, and inconsistent push notification flows',
    ],
    capabilities: [
      'Cross-Platform iOS & Android Engineering',
      'Offline-First Local Storage & Sync',
      'Biometric Auth & Secure Token Handling',
      'Push Notifications & Deep Linking',
      'Real-Time Telemetry & Crash Diagnostics',
      'App Store & Play Store Release Prep',
    ],
    deliverables: [
      'iOS and Android application builds',
      'Authenticated API integration layer',
      'Offline synchronization & state handling',
      'Store submission checklist & build pipeline',
    ],
    idealFor: [
      'Consumer and B2B platforms expanding into dedicated mobile workflows',
      'Field-operations and healthcare teams needing reliable on-the-go access',
    ],
  },
  {
    slug: 'ai-automation',
    index: '04',
    title: 'AI & Automation',
    tagline: 'Applied Intelligence',
    description:
      'Practical AI copilots, retrieval-augmented knowledge systems, and automated operational pipelines integrated directly into your software.',
    overview:
      'AI delivers real value when embedded cleanly into verified workflows—not bolted on as a gimmick. We engineer deterministic guardrails, retrieval pipelines, and intelligent automation that reduce manual overhead.',
    challenges: [
      'High-volume document triage, support routing, or data entry consuming skilled team hours',
      'Unverified LLM outputs lacking citations, schema validation, or access controls',
      'Disconnected tools requiring human copy-pasting between CRMs, databases, and email',
    ],
    capabilities: [
      'LLM Workflows & Structured Outputs',
      'Retrieval-Augmented Generation (RAG)',
      'Automated Workflow Orchestration',
      'Document Parsing & Classification',
      'Human-in-the-Loop Review UIs',
      'Prompt Evaluation & Guardrails',
    ],
    deliverables: [
      'Scoped AI & automation architecture',
      'Validated inference & workflow pipelines',
      'Audit logging & fallback error handling',
      'Team enablement & prompt governance guide',
    ],
    idealFor: [
      'Product teams embedding smart search, summarization, or triage assistants',
      'Operations-heavy companies automating repetitive cross-system workflows',
    ],
  },
  {
    slug: 'saas-development',
    index: '05',
    title: 'SaaS Development',
    tagline: 'Concept to Multi-Tenant Scale',
    description:
      'End-to-end SaaS engineering covering multi-tenancy, role-based access, subscription billing, product analytics, and rapid iteration.',
    overview:
      'Building a scalable SaaS product requires getting foundational architecture right early. From tenant isolation to subscription lifecycle hooks, D4D Technologies helps founders and product leaders ship with confidence.',
    challenges: [
      'Data leakage risks from poorly isolated single-tenant prototypes turned multi-tenant',
      'Complex subscription tiers, seat management, and usage metering edge cases',
      'Slow onboarding flows that drop trial users before first value',
    ],
    capabilities: [
      'Multi-Tenant Data Isolation',
      'RBAC, SSO & Organization Workspaces',
      'Subscription Billing & Webhook Sync',
      'Onboarding & Self-Serve Portals',
      'Usage Metering & Audit Trails',
      'Iterative MVP-to-Scale Roadmaps',
    ],
    deliverables: [
      'Multi-tenant application & database foundation',
      'Authentication, org roles & billing integration',
      'Admin & customer workspace interfaces',
      'Scalable cloud deployment blueprint',
    ],
    idealFor: [
      'Founders launching B2B or B2C SaaS MVPs ready for real customers',
      'Established businesses productizing internal software into recurring revenue',
    ],
  },
  {
    slug: 'enterprise-technology-solutions',
    index: '06',
    title: 'Enterprise Technology Solutions',
    tagline: 'Secure, Connected Infrastructure',
    description:
      'Unified integration layers, cloud modernization, internal platforms, and governance-ready architectures built for complex organizations.',
    overview:
      'As organizations expand across regions and departments, system sprawl becomes a bottleneck. We design enterprise-grade integration hubs, internal developer/ops portals, and resilient cloud migrations.',
    challenges: [
      'Siloed ERP, CRM, finance, and reporting systems without a single source of truth',
      'Strict security, compliance, and auditability requirements blocking rapid delivery',
      'High cloud infrastructure overhead from unoptimized workloads',
    ],
    capabilities: [
      'Enterprise API Gateways & Middleware',
      'Identity Federation (SAML / OIDC)',
      'Cloud Modernization & Containerization',
      'Data Pipeline & Reporting Consolidation',
      'Zero-Trust Access & Audit Logging',
      'Architecture Reviews & Technical Advisory',
    ],
    deliverables: [
      'Enterprise integration & security architecture',
      'Fault-tolerant middleware & sync services',
      'Role-governed operational dashboards',
      'Runbooks, SLA monitoring & handover',
    ],
    idealFor: [
      'Mid-market and enterprise organizations modernizing core systems',
      'Multi-region teams unifying cross-department data and access control',
    ],
  },
]

export const ABOUT_CONTENT = {
  overview: {
    eyebrow: 'COMPANY OVERVIEW',
    title: 'An engineering-led technology partner built for modern ambition.',
    paragraphs: [
      'D4D Technologies — Built Beyond Limits. — is a modern software, web, mobile, and AI engineering company serving ambitious startups and organizations across India and international markets.',
      'We combine disciplined software architecture with sharp interface craft so every product we design is fast, maintainable, secure, and ready to scale beyond initial launch.',
    ],
  },
  vision: {
    label: 'OUR VISION',
    title: 'Software that feels effortless at global scale.',
    body: 'We envision a digital ecosystem where organizations turn ambitious technical ideas into refined, intelligent products without architectural debt or unnecessary complexity.',
  },
  mission: {
    label: 'OUR MISSION',
    title: 'Bridge deep engineering with human-centered clarity.',
    body: 'D4D Technologies partners with founders, product teams, and enterprises to architect dependable software, purposeful AI automation, and enduring digital platforms.',
  },
  approach: {
    label: 'TECHNOLOGY APPROACH',
    title: 'Modular foundations, AI-ready pipelines, zero bloat.',
    body: 'Every system starts with clear domain modeling, clean code boundaries, automated verification, and security-conscious infrastructure—allowing products to evolve cleanly as markets shift.',
  },
  coreValues: [
    {
      index: '01',
      title: 'Architectural Honesty',
      description:
        'We recommend the right technology for your actual scale and constraints—never over-engineering for hype or cutting corners on foundations.',
    },
    {
      index: '02',
      title: 'Craft in Every Layer',
      description:
        'From database indexes and API contracts to typography and micro-interactions, quality is treated as one connected system.',
    },
    {
      index: '03',
      title: 'Practical Intelligence',
      description:
        'We apply AI and automation where they create measurable clarity, reliability, and speed—with human oversight built in.',
    },
    {
      index: '04',
      title: 'Transparent Ownership',
      description:
        'Clear documentation, clean repositories, open communication, and zero vendor lock-in ensure your team stays in full control.',
    },
  ] satisfies CoreValueItem[],
}

export const PORTFOLIO_CONCEPTS: ConceptProject[] = [
  {
    slug: 'financeflow',
    name: 'FinanceFlow',
    industry: 'Fintech',
    domain: 'Fintech & Treasury Intelligence',
    statusLabel: 'Concept / Demo Project',
    summary:
      'A unified treasury and cashflow intelligence concept engineered for real-time ledger reconciliation, predictive liquidity modeling, and multi-currency visibility.',
    overview:
      'FinanceFlow is an internal D4D Technologies concept study exploring how modern finance teams can monitor multi-currency accounts, automate ledger categorization, and forecast runway from one calm dark-mode command center.',
    problem:
      'Growing companies often track balances across fragmented banking portals, payment gateways, and spreadsheets—making real-time cashflow forecasting slow and error-prone.',
    solution:
      'The FinanceFlow concept models an event-driven ingestion layer that normalizes incoming bank and payment webhooks into a unified ledger, paired with rule-based + AI anomaly flags and scenario runway projections.',
    architectureNotes:
      'Event-driven ledger streams, immutable audit entries, role-scoped approval gates, and predictive cashflow curves.',
    stack: ['TypeScript', 'React', 'Event Streaming', 'PostgreSQL', 'AI Forecasting'],
    accentFrom: '#22D3EE',
    accentTo: '#3B82F6',
    screenshots: [
      {
        src: '/concepts/financeflow-1.svg',
        alt: 'FinanceFlow concept UI showing multi-currency treasury dashboard and liquidity curve',
        caption: 'Concept Screen 01 — Multi-currency treasury overview & liquidity forecast',
      },
      {
        src: '/concepts/financeflow-2.svg',
        alt: 'FinanceFlow concept UI showing automated ledger reconciliation rules and approval queue',
        caption: 'Concept Screen 02 — Automated ledger matching & approval workflow',
      },
    ],
  },
  {
    slug: 'luxecart',
    name: 'LuxeCart',
    industry: 'E-commerce',
    domain: 'Headless Luxury Commerce',
    statusLabel: 'Concept / Demo Project',
    summary:
      'An editorial luxury retail storefront concept combining instant edge page transitions, guided AI curation, and frictionless multi-region checkout.',
    overview:
      'LuxeCart demonstrates how high-consideration retail brands can achieve sub-second storefront responsiveness without sacrificing editorial storytelling, localization, or merchandising flexibility.',
    problem:
      'Monolithic e-commerce templates often suffer from sluggish mobile load times, rigid checkout flows, and generic product discovery that underserves premium brands.',
    solution:
      'LuxeCart pairs a headless edge-rendered storefront with composable inventory APIs, localized currency/tax calculation, and semantic lookbook discovery.',
    architectureNotes:
      'Composable storefront APIs, edge-cached product catalogs, optimistic cart state, and localized checkout orchestration.',
    stack: ['Next-Gen Frontend', 'Edge Rendering', 'Composable APIs', 'Smart Search'],
    accentFrom: '#38BDF8',
    accentTo: '#6366F1',
    screenshots: [
      {
        src: '/concepts/luxecart-1.svg',
        alt: 'LuxeCart concept storefront UI with editorial product grid and quick-inspect panel',
        caption: 'Concept Screen 01 — Editorial catalog & instant variant preview',
      },
      {
        src: '/concepts/luxecart-2.svg',
        alt: 'LuxeCart concept checkout flow showing multi-currency summary and shipping selector',
        caption: 'Concept Screen 02 — Streamlined multi-region checkout experience',
      },
    ],
  },
  {
    slug: 'medicore',
    name: 'MediCore',
    industry: 'Healthcare',
    domain: 'Clinical Operations & Telehealth',
    statusLabel: 'Concept / Demo Project',
    summary:
      'A clinical workflow and telehealth coordination concept designed to streamline patient intake triage, practitioner scheduling, and encrypted care summaries.',
    overview:
      'MediCore explores a calmer, zero-clutter digital workspace for outpatient clinics and telehealth providers—reducing administrative friction before, during, and after consultations.',
    problem:
      'Clinicians spend excessive time navigating clunky EHR forms and fragmented scheduling tools, leaving less focused time for patient care.',
    solution:
      'MediCore structures pre-visit symptom intake into clean practitioner briefs, synchronizes availability across time zones, and enforces strict role-based data access boundaries.',
    architectureNotes:
      'Zero-trust role isolation, encrypted document vaults, structured intake triage, and immutable audit logs.',
    stack: ['Zero-Trust Auth', 'Telehealth UX', 'Encrypted Storage', 'Clinical Triage AI'],
    accentFrom: '#2DD4BF',
    accentTo: '#0EA5E9',
    screenshots: [
      {
        src: '/concepts/medicore-1.svg',
        alt: 'MediCore concept practitioner workspace showing daily triage queue and patient timeline',
        caption: 'Concept Screen 01 — Practitioner triage queue & consultation brief',
      },
      {
        src: '/concepts/medicore-2.svg',
        alt: 'MediCore concept telehealth interface showing intake summary and care plan notes',
        caption: 'Concept Screen 02 — Structured intake summary & care follow-up',
      },
    ],
  },
  {
    slug: 'estatex',
    name: 'EstateX',
    industry: 'Real Estate',
    domain: 'PropTech & Spatial Discovery',
    statusLabel: 'Concept / Demo Project',
    summary:
      'A modern real-estate exploration concept pairing interactive spatial map filtering with transparent property comparison and digital transaction checklists.',
    overview:
      'EstateX reimagines residential and commercial property discovery as an interactive spatial experience backed by structured neighborhood metrics and transparent closing workflows.',
    problem:
      'Property portals overwhelm buyers and brokers with cluttered ads, outdated availability, and opaque documentation steps once an offer begins.',
    solution:
      'EstateX combines fast geospatial boundary filtering, clean side-by-side unit comparisons, interactive floorplan layers, and a milestone-driven closing room.',
    architectureNotes:
      'Geospatial query indexing, interactive SVG/Canvas floorplans, and milestone-based document verification.',
    stack: ['Geospatial Search', 'Interactive Canvas', 'Cloud APIs', 'Document Vault'],
    accentFrom: '#67E8F9',
    accentTo: '#2563EB',
    screenshots: [
      {
        src: '/concepts/estatex-1.svg',
        alt: 'EstateX concept map discovery UI with spatial filters and property cards',
        caption: 'Concept Screen 01 — Spatial map filtering & curated property cards',
      },
      {
        src: '/concepts/estatex-2.svg',
        alt: 'EstateX concept floorplan inspector and transaction checklist interface',
        caption: 'Concept Screen 02 — Floorplan layer & transparent closing checklist',
      },
    ],
  },
  {
    slug: 'worksphere',
    name: 'WorkSphere',
    industry: 'Productivity',
    domain: 'Distributed Workspace SaaS',
    statusLabel: 'Concept / Demo Project',
    summary:
      'An asynchronous collaboration OS concept uniting project roadmaps, technical documentation, and AI-assisted decision digests for remote product teams.',
    overview:
      'WorkSphere is a multi-tenant SaaS concept crafted for distributed engineering and product teams that prefer high-signal async alignment over endless status meetings.',
    problem:
      'Remote teams lose context across chat threads, scattered docs, and disconnected issue trackers—especially across Indian, European, and North American time zones.',
    solution:
      'WorkSphere links roadmap milestones directly to living specs and decision logs, generating concise AI digests whenever stakeholders return online.',
    architectureNotes:
      'Multi-tenant workspace isolation, real-time document sync, semantic search indexing, and automated decision summaries.',
    stack: ['Multi-Tenant SaaS', 'Real-Time Sync', 'Knowledge Graph', 'AI Synthesis'],
    accentFrom: '#22D3EE',
    accentTo: '#818CF8',
    screenshots: [
      {
        src: '/concepts/worksphere-1.svg',
        alt: 'WorkSphere concept async workspace UI with sprint roadmap and decision feed',
        caption: 'Concept Screen 01 — Async roadmap & cross-timezone decision stream',
      },
      {
        src: '/concepts/worksphere-2.svg',
        alt: 'WorkSphere concept spec editor with linked architecture notes and AI digest',
        caption: 'Concept Screen 02 — Connected technical spec & AI summary pane',
      },
    ],
  },
]

export const WHY_CHOOSE_US: AdvantageItem[] = [
  {
    index: '01',
    title: 'Engineering Rigor First',
    description:
      'We prioritize clean system boundaries, readable codebases, and resilient data flows instead of fragile shortcuts.',
  },
  {
    index: '02',
    title: 'AI With Practical Purpose',
    description:
      'We integrate AI where it measurably accelerates workflows, automates repetitive work, and sharpens product utility.',
  },
  {
    index: '03',
    title: 'Precision Craft & UX',
    description:
      'Dark-mode clarity, purposeful motion, and responsive layouts ensure your software feels modern on every screen.',
  },
  {
    index: '04',
    title: 'Transparent Partnership',
    description:
      'Clear milestones, direct technical communication, and full ownership of your architecture from day one to launch.',
  },
]

export const DEVELOPMENT_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    description:
      'We align on product goals, user journeys, constraints, and technical system architecture before writing production code.',
    deliverables: ['Scope & Roadmap', 'System Blueprint', 'Risk Assessment'],
  },
  {
    step: '02',
    title: 'Design & Prototyping',
    description:
      'We craft the visual system, interactive flows, and component language so stakeholders validate the experience early.',
    deliverables: ['UI Design System', 'Interactive Flows', 'Accessibility Check'],
  },
  {
    step: '03',
    title: 'Engineering & AI Integration',
    description:
      'We build frontend, backend, mobile, and AI layers in tight, testable increments with continuous code quality checks.',
    deliverables: ['Clean Modular Code', 'API & AI Pipelines', 'Automated Testing'],
  },
  {
    step: '04',
    title: 'Launch & Beyond',
    description:
      'We deploy with observability, performance tuning, and structured handover or ongoing iteration as your product grows.',
    deliverables: ['Production Launch', 'Monitoring Setup', 'Post-Launch Support'],
  },
]

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: 'architecture-first-ai-systems',
    category: 'AI & Automation',
    title: 'Designing Production AI Workflows That Never Rely on Guesswork',
    excerpt:
      'How schema validation, retrieval grounding, and human-in-the-loop checkpoints turn experimental prompts into dependable business software.',
    readTime: '5 min read',
    publishedLabel: 'Engineering Insight',
    sections: [
      {
        heading: 'Treat AI Models as Probabilistic Components Inside Deterministic Systems',
        paragraphs: [
          'Many early AI integrations fail in production because teams treat language models like traditional deterministic APIs. A resilient system assumes outputs can vary and wraps every inference call in strict JSON schema validation, timeout budgets, and deterministic fallbacks.',
          'At D4D Technologies, we separate orchestration logic from prompt templates so teams can evaluate, version, and swap underlying models without rewriting core application workflows.',
        ],
      },
      {
        heading: 'Ground Responses in Verified Domain Data',
        paragraphs: [
          'When automating customer support triage, document extraction, or internal knowledge retrieval, grounding outputs against scoped source records with explicit citations dramatically reduces hallucination risk and improves user trust.',
        ],
      },
      {
        heading: 'Build Observability From Day One',
        paragraphs: [
          'Logging token latency, validation failures, and human override rates turns AI automation into a measurable engineering discipline rather than a black box.',
        ],
      },
    ],
  },
  {
    slug: 'multi-tenant-saas-foundations',
    category: 'SaaS Architecture',
    title: 'Getting Multi-Tenant Isolation Right Before Your First Enterprise Customer',
    excerpt:
      'Key architectural decisions around tenant scoping, RBAC, and subscription webhooks that prevent costly rewrites as a SaaS product scales.',
    readTime: '6 min read',
    publishedLabel: 'Architecture Guide',
    sections: [
      {
        heading: 'Tenant Context Should Be Impossible to Forget',
        paragraphs: [
          'Retrofitting multi-tenancy onto a single-tenant prototype is one of the most expensive detours a startup can face. Enforcing tenant identifiers at the middleware and query-layer boundary prevents cross-tenant data exposure by design.',
        ],
      },
      {
        heading: 'Design Role-Based Access Around Capabilities, Not Job Titles',
        paragraphs: [
          'Enterprise buyers inevitably ask for custom permission boundaries. Modeling granular capability flags early lets you support Workspace Owners, Auditors, and Contributors cleanly without sprawling conditional checks across UI components.',
        ],
      },
    ],
  },
  {
    slug: 'high-craft-dark-ui-engineering',
    category: 'Web Engineering',
    title: 'Balancing Motion, Contrast, and Accessibility in Futuristic Dark Interfaces',
    excerpt:
      'Practical techniques for pairing ambient Canvas animations with high-legibility typography, reduced-motion support, and fast mobile rendering.',
    readTime: '4 min read',
    publishedLabel: 'Frontend Craft',
    sections: [
      {
        heading: 'Contrast Guards Keep Kinetic Backgrounds Readable',
        paragraphs: [
          'Ambient particle waves and radial glows create depth, but central headlines should never fight the background for legibility. Combining edge-weighted particle formations with subtle radial dark contrast guards preserves both visual drama and WCAG-friendly readability.',
        ],
      },
      {
        heading: 'Respect Motion Preferences and Mobile Power Budgets',
        paragraphs: [
          'Using IntersectionObserver to pause off-screen canvases, clamping devicePixelRatio, and rendering a clean static frame when prefers-reduced-motion is enabled ensures smooth performance across flagship desktops and everyday mobile devices alike.',
        ],
      },
    ],
  },
]

export const CAREER_TRACKS: CareerTrack[] = [
  {
    id: 'fullstack-engineering',
    title: 'Full-Stack & Platform Engineering',
    focus: 'TypeScript · React / Next.js · Node.js / APIs · PostgreSQL',
    description:
      'Architect clean, maintainable web applications, multi-tenant backends, and resilient cloud integrations.',
    skills: ['TypeScript', 'React', 'System Design', 'SQL & APIs'],
  },
  {
    id: 'ai-automation-engineering',
    title: 'AI & Workflow Automation Engineering',
    focus: 'LLM Pipelines · RAG · Structured Inference · Python / TS',
    description:
      'Build practical AI copilots, document automation pipelines, and evaluated inference workflows.',
    skills: ['Prompt Evaluation', 'Retrieval Pipelines', 'API Orchestration'],
  },
  {
    id: 'product-design-ui',
    title: 'Product Design & Design Engineering',
    focus: 'Design Systems · Responsive UI · Accessibility · Motion',
    description:
      'Shape calm, high-contrast digital interfaces, reusable component tokens, and fluid user journeys.',
    skills: ['Design Systems', 'Figma / Code', 'WCAG Accessibility'],
  },
]
