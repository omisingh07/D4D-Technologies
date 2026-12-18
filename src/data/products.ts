import type { ProjectScreenshot } from './siteContent'

export interface ProductFeatureGroup {
  title: string
  items: string[]
}

export interface ProductLink {
  label: string
  url: string
}

export interface ProductProject {
  slug: string
  name: string
  tagline: string
  category: string
  statusLabel: string
  statusNote: string
  logoSrc: string
  logoAlt: string
  summary: string
  overview: string
  architectureSummary: string
  implementedFeatures: ProductFeatureGroup[]
  stack: string[]
  screenshots: ProjectScreenshot[]
  screenshotEmptyNote?: string
  links: {
    live?: ProductLink
    github?: ProductLink
  }
  accentColor: 'emerald' | 'cyan'
}

export const FLAGSHIP_PRODUCTS: ProductProject[] = [
  {
    slug: 'mysiya',
    name: 'MYSIYA',
    tagline: 'My Sound, My Story',
    category: 'Music Technology / Digital Music Platform',
    statusLabel: 'Flagship Product · Active Codebase',
    statusNote:
      'Implemented across a React web frontend, Node.js/Express + Socket.IO backend (with MongoDB/Mongoose and in-memory fallback), and a Flutter mobile companion codebase. Not publicly deployed yet.',
    logoSrc: '/products/mysiya-logo.jpg',
    logoAlt: 'MYSIYA Music Streaming Platform logo',
    summary:
      'A full-stack music streaming and social audio platform built for modern music discovery, playlists, creator studio uploads, community profiles, real-time messaging, and content management.',
    overview:
      'MYSIYA is a D4D Technologies product combining audio playback, genre and artist exploration, playlist curation, creator publishing workflows, and social audio interaction in one unified ecosystem spanning web and a Flutter mobile companion.',
    architectureSummary:
      'Three-part architecture consisting of a React 18 + Vite web client (with Audio, Auth, and Messaging contexts), an Express 4 + Socket.IO backend with JWT authentication and dual-mode MongoDB/in-memory persistence, and a Flutter/Dart mobile companion app under mobile_app/.',
    implementedFeatures: [
      {
        title: 'Audio Playback & Player Experience',
        items: [
          'Mini player and full-screen player modal with play/pause, seek, queue, shuffle, and repeat',
          'Real-time canvas audio visualizer component (VisualizerCanvas)',
          'External music discovery API integration via youtubei.js service layer',
        ],
      },
      {
        title: 'Discovery, Exploration & Moods',
        items: [
          'Explore, Search, and Mood-based browsing views',
          'Artist profile pages (ArtistPageView) and category creation workflow',
          'Seeded catalog covering curated genres, moods, and featured artists',
        ],
      },
      {
        title: 'Playlists, Library & Creator Studio',
        items: [
          'Create, edit, pin, share, and organize playlists with folder and trash views',
          'Creator Studio module for artist uploads and track management',
          'Song action menus and download helper utilities',
        ],
      },
      {
        title: 'Community, Privacy & Admin Management',
        items: [
          'Community profiles with avatar uploads, follow system, and granular privacy controls',
          'Real-time direct messaging powered by Socket.IO (MessagingView & MessagingContext)',
          'Admin portal, broadcast module, Owner dashboard, and support chat',
        ],
      },
    ],
    stack: [
      'React 18',
      'Vite 5',
      'Tailwind CSS',
      'Node.js',
      'Express 4',
      'Socket.IO',
      'MongoDB / Mongoose',
      'JWT & BcryptJS',
      'Flutter / Dart',
      'youtubei.js',
    ],
    screenshots: [],
    screenshotEmptyNote:
      'No static UI screenshots are stored in the MYSIYA repository yet. The real project logo above and module details come directly from the MYSIYA codebase.',
    links: {
      github: {
        label: 'View GitHub Repository',
        url: 'https://github.com/omisingh07/mysiya',
      },
    },
    accentColor: 'emerald',
  },
  {
    slug: 'sanamark',
    name: 'SANAMARK',
    tagline: 'AI-Powered Trading & Market Intelligence',
    category: 'Artificial Intelligence / Financial Technology',
    statusLabel: 'Flagship Product · Active Prototype',
    statusNote:
      'Built as a client-side React + TypeScript application featuring simulated/paper trading, strategy engines, multi-agent deliberation UI, and market intelligence views. It does not execute live real-money brokerage orders.',
    logoSrc: '/products/sanamark-logo.svg',
    logoAlt: 'SANAMARK AI Trading Intelligence brand mark',
    summary:
      'An AI-powered trading and market intelligence platform focused on chart analysis, strategy generation, quantitative factor screening, multi-agent deliberation, backtesting, and behavioral portfolio diagnostics.',
    overview:
      'SANAMARK brings structured market research, strategy design, and risk-aware analysis into a single web workspace. It combines an interactive trading chart and paper-trading desk with quantitative factor screens, a multi-agent debate arena, and counterfactual behavioral analysis.',
    architectureSummary:
      'Modular React 19 + TypeScript + Vite 8 application organized around TradingContext state, dedicated quantitative/strategy engine modules (aiStrategyEngine, alphaFactors, agentSwarm, backtestEngine, codeGenerator, indicators, shadowAccount), and market/news service adapters.',
    implementedFeatures: [
      {
        title: 'AI Strategy Studio & Code Generation',
        items: [
          'Plain-English strategy builder (PlainEnglishBuilder) and YouTube strategy importer UI',
          'Automated strategy parsing and code export modal (PineScript/code generator engine)',
          'AI Assistant drawer and AI Decision modal integrated across workspace views',
        ],
      },
      {
        title: 'Multi-Agent Swarm & Alpha Factor Zoo',
        items: [
          'Multi-Agent Swarm debate arena with Macro, Quant, Catalyst, and Risk agent roles',
          'Alpha Factor Zoo screener UI with searchable Momentum, Reversal, Volatility, and Liquidity factors',
          'Indicator calculation library and factor evaluation engines',
        ],
      },
      {
        title: 'Trading Terminal, Backtesting & Paper Desk',
        items: [
          'Interactive trading chart with indicator overlays, orderbook widget, and order entry panel',
          'Backtesting view and custom strategy modal backed by backtestEngine',
          'Paper trading desk, webhook simulator modal, and global market session clock',
        ],
      },
      {
        title: 'Portfolio Diagnostics & Market Intelligence',
        items: [
          'Behavioral Shadow Account view for counterfactual stop-loss and holding-period diagnostics',
          'Portfolio dashboard, trade journal, and broker gateway interface',
          'Live news feed, macro calendar, crypto intel, forex macro, and institutional flow panels',
        ],
      },
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Vite 8',
      'Lucide React',
      'html2canvas',
      'jsPDF',
      'pptxgenjs',
      'Quantitative Engines',
    ],
    screenshots: [
      {
        src: '/products/sanamark-home.png',
        alt: 'SANAMARK home dashboard showing live market terminal overview and order execution panel',
        caption: 'Application Screen 01 — Home overview & annotated market terminal preview',
      },
      {
        src: '/products/sanamark-agent-swarm.png',
        alt: 'SANAMARK Multi-Agent Swarm Debate Arena displaying four AI agent votes and transcript',
        caption: 'Application Screen 02 — Multi-Agent Swarm debate arena & deliberation transcript',
      },
      {
        src: '/products/sanamark-alpha-zoo.png',
        alt: 'SANAMARK Quantitative Alpha Factor Zoo with searchable formulas and active signal filters',
        caption: 'Application Screen 03 — Quantitative Alpha Factor Zoo & signal screener',
      },
      {
        src: '/products/sanamark-shadow-account.png',
        alt: 'SANAMARK Behavioral Shadow Account comparing original vs counterfactual PnL diagnostics',
        caption: 'Application Screen 04 — Behavioral diagnostics & counterfactual Shadow Account',
      },
    ],
    links: {
      github: {
        label: 'View GitHub Repository',
        url: 'https://github.com/omisingh07/Anamark',
      },
    },
    accentColor: 'emerald',
  },
]
