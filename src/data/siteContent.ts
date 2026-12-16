export interface ServiceItem {
  id: string
  index: string
  title: string
  tagline: string
  description: string
  capabilities: string[]
}

export interface ConceptProject {
  id: string
  name: string
  domain: string
  statusLabel: 'Concept Project'
  summary: string
  architectureNotes: string
  stack: string[]
  accentFrom: string
  accentTo: string
}

export interface AdvantageItem {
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

export const SERVICES: ServiceItem[] = [
  {
    id: 'software-engineering',
    index: '01',
    title: 'Software Engineering',
    tagline: 'Resilient Core Systems',
    description:
      'Custom distributed systems, APIs, and enterprise platforms engineered with clean architecture, strict type safety, and long-term maintainability.',
    capabilities: ['Distributed Backends', 'API Architecture', 'Cloud Infrastructure'],
  },
  {
    id: 'web-development',
    index: '02',
    title: 'Web Development',
    tagline: 'High-Velocity Web Platforms',
    description:
      'Responsive, accessible, and edge-ready web applications designed for sub-second interaction, crisp motion, and international scale.',
    capabilities: ['Modern Frontends', 'Design Systems', 'Performance Engineering'],
  },
  {
    id: 'ai-automation',
    index: '03',
    title: 'AI & Automation',
    tagline: 'Applied Intelligence',
    description:
      'Practical AI copilots, automated operational workflows, retrieval pipelines, and intelligent decision layers integrated directly into your product.',
    capabilities: ['LLM Workflows', 'Process Automation', 'Intelligent Agents'],
  },
  {
    id: 'mobile-applications',
    index: '04',
    title: 'Mobile Applications',
    tagline: 'Fluid Cross-Platform Apps',
    description:
      'Intuitive iOS and Android experiences built with native responsiveness, offline-first synchronization, and consistent visual craft.',
    capabilities: ['iOS & Android', 'Offline Sync', 'Real-Time Telemetry'],
  },
  {
    id: 'saas-products',
    index: '05',
    title: 'SaaS Products',
    tagline: 'Concept to Multi-Tenant Scale',
    description:
      'Full-lifecycle SaaS product engineering covering multi-tenancy, identity, subscription billing, analytics, and continuous product evolution.',
    capabilities: ['Multi-Tenant Core', 'Subscription & Auth', 'Product Iteration'],
  },
]

export const ABOUT_CONTENT = {
  vision: {
    label: 'OUR VISION',
    title: 'Software that feels effortless at global scale.',
    body: 'We envision a digital landscape where ambitious organizations turn complex technical ideas into refined, intelligent products without friction or architectural debt.',
  },
  mission: {
    label: 'OUR MISSION',
    title: 'Bridge deep engineering with human-centered clarity.',
    body: 'QYNTRIVA TECHNOLOGIES partners with founders, product teams, and enterprises to architect dependable software, purposeful AI automation, and enduring digital platforms.',
  },
  approach: {
    label: 'TECHNOLOGY APPROACH',
    title: 'Modular foundations, AI-ready pipelines, zero bloat.',
    body: 'Every system begins with clear domain modeling, clean code boundaries, automated verification, and security-conscious infrastructure—so products adapt smoothly as markets evolve.',
  },
}

export const PORTFOLIO_CONCEPTS: ConceptProject[] = [
  {
    id: 'financeflow',
    name: 'FinanceFlow',
    domain: 'FinTech & Treasury Concept',
    statusLabel: 'Concept Project',
    summary:
      'A unified treasury and cashflow intelligence concept engineered for real-time ledger reconciliation, predictive liquidity modeling, and multi-currency visibility.',
    architectureNotes:
      'Concept blueprint featuring event-driven ledger streams, role-scoped approval workflows, and automated anomaly alerts.',
    stack: ['TypeScript', 'Event Streaming', 'AI Forecasting'],
    accentFrom: '#22D3EE',
    accentTo: '#3B82F6',
  },
  {
    id: 'luxecart',
    name: 'LuxeCart',
    domain: 'Headless Commerce Concept',
    statusLabel: 'Concept Project',
    summary:
      'An editorial luxury retail storefront concept combining instant edge page transitions, guided AI styling recommendations, and frictionless multi-region checkout.',
    architectureNotes:
      'Concept storefront built around composable inventory APIs, localized pricing rules, and high-frame-rate product inspection.',
    stack: ['Composable Commerce', 'Edge Rendering', 'Smart Search'],
    accentFrom: '#38BDF8',
    accentTo: '#6366F1',
  },
  {
    id: 'medicore',
    name: 'MediCore',
    domain: 'Digital Health Operations Concept',
    statusLabel: 'Concept Project',
    summary:
      'A clinical workflow and telehealth coordination concept designed to streamline patient intake triage, practitioner scheduling, and encrypted care summaries.',
    architectureNotes:
      'Concept architecture emphasizing strict access isolation, audit logging, and low-latency practitioner handoffs.',
    stack: ['Zero-Trust Auth', 'Telehealth UX', 'Clinical Triage AI'],
    accentFrom: '#2DD4BF',
    accentTo: '#0EA5E9',
  },
  {
    id: 'estatex',
    name: 'EstateX',
    domain: 'PropTech & Spatial Discovery Concept',
    statusLabel: 'Concept Project',
    summary:
      'A modern real-estate exploration concept pairing interactive spatial map filtering with transparent property comparison and digital transaction checklists.',
    architectureNotes:
      'Concept platform modeling geospatial indexing, interactive floorplan layers, and automated document readiness tracking.',
    stack: ['Geospatial Search', 'Interactive Canvas', 'Cloud APIs'],
    accentFrom: '#67E8F9',
    accentTo: '#2563EB',
  },
  {
    id: 'worksphere',
    name: 'WorkSphere',
    domain: 'Distributed Workspace SaaS Concept',
    statusLabel: 'Concept Project',
    summary:
      'An asynchronous collaboration OS concept uniting project roadmaps, technical documentation, and AI-assisted decision digests for remote product teams.',
    architectureNotes:
      'Concept multi-tenant workspace exploring real-time CRDT synchronization, semantic search, and automated status synthesis.',
    stack: ['Multi-Tenant SaaS', 'Real-Time Sync', 'Knowledge Graph'],
    accentFrom: '#22D3EE',
    accentTo: '#818CF8',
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
