import type { ProfileData } from './types';

export const profileData: ProfileData = {
  name: 'Andreas Priftis',
  monogram: 'AP',
  title: 'Full-Stack Software Engineer | Applied AI & Product Engineering',
  headline:
    'Building intelligent digital products and reliable distributed systems from scratch.',
  subheadline:
    'I am a software engineer passionate about full-stack development, distributed systems, cloud infrastructure, and applied AI.',
  location: 'College Station, Texas, United States',
  availability:
    'Open to full-time software engineering opportunities, including remote opportunities.',
  email: 'andreaspriftisdev@gmail.com',
  specializations: [
    'Full-Stack Engineering',
    'Applied AI & Agentic Systems',
    'Product Engineering',
    'Cloud Architecture',
    'Distributed Systems',
  ],
  introParagraphs: [
    'I am a software engineer passionate about building intelligent digital products and designing systems that are reliable, scalable, and maintainable.',
    'My work spans full-stack development, distributed systems, cloud infrastructure, and applied AI. I enjoy taking products from an initial idea through architecture, implementation, testing, and deployment workflows.',
    'I hold an M.S. in Computer Science from the University of Chicago and a B.S. in Computer Science from the University of Piraeus.',
    'Beyond engineering, I am interested in entrepreneurship, product development, engineering leadership, mentoring, recruiting, and building high-performing teams.',
  ],
  professionalInterests: [
    'Building useful products from scratch',
    'Designing reliable distributed systems',
    'Creating practical AI-powered applications',
    'Software architecture and system design',
    'Developer experience',
    'Entrepreneurship',
    'Engineering leadership',
    'Mentoring and talent development',
    'Continuous learning',
  ],
  personalInterests: [
    'Strength training',
    'Fitness',
    'Technology',
    'Continuous self-improvement',
  ],
  engineeringPrinciples: [
    {
      index: '01',
      title: 'Grounded, Verifiable AI',
      description:
        'Design retrieval and agentic workflows with explicit preference confirmation, bounded tool calls, citation checks, and evaluation frameworks.',
    },
    {
      index: '02',
      title: 'End-to-End Product Ownership',
      description:
        'Take products from initial idea through architecture, frontend implementation, typed APIs, relational data models, automated testing, and deployment workflows.',
    },
    {
      index: '03',
      title: 'Production Reliability & Observability',
      description:
        'Engineer multi-tenant boundaries, distributed caching with fallback, event-driven processing, and observability with OpenTelemetry, Prometheus, and Grafana.',
    },
  ],
  assets: {
    portrait: {
      id: 'andreas-portrait',
      label: 'Andreas Priftis portrait',
      src: '/assets/andreas-portrait.webp',
      alt: 'Portrait of Andreas Priftis, Full-Stack Software Engineer',
      status: 'ready',
      aspectRatio: '1:1',
      width: 640,
      height: 650,
    },
    relaymarkScreenshot: {
      id: 'relaymark-raw-capture',
      label: 'Relaymark Live Console Capture',
      src: null,
      alt: 'Relaymark link management workspace screenshot placeholder',
      status: 'dev-placeholder',
      aspectRatio: '16:9',
      devNote: 'Raw product screenshot pending capture; hidden in production builds.',
    },
    travelAgentScreenshot: {
      id: 'ai-travel-agent-raw-capture',
      label: 'AI Travel Agent Live Session Capture',
      src: null,
      alt: 'AI Travel Agent conversational planner screenshot placeholder',
      status: 'dev-placeholder',
      aspectRatio: '16:9',
      devNote: 'Raw product screenshot pending capture; hidden in production builds.',
    },
  },
};
