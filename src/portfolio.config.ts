import type { PortfolioConfig } from './types.ts';

// Every word on the site lives here. Wrap a word in *asterisks* in any title
// to make it italic serif. Photos and video go in /public/media.

const config: PortfolioConfig = {
  site: {
    title: 'Jeremy Reid | AI Automation Specialist',
    description:
      'Building custom software, intelligent integrations, and scalable applications for growing businesses.',
    logo: 'Jeremy Reid',
    accent: '#E8720C',
    showCredit: true,
  },

  hero: {
    eyebrow: 'AI automation / Web design / Full stack',
    title: 'AI Automation *Specialist.*',
    intro: 'I build AI-driven workflows, integrations and intelligent systems for growing businesses.',
    backdropWord: 'JEREMY',
    // Stand-in until the talking video is made. Then:
    // video: 'media/hero.mp4', poster: 'media/hero.jpg'
    video: '',
    poster: 'media/hero-placeholder.webp',
    primaryCta: { label: 'See my work', href: '#work' },
    secondaryCta: { label: 'Zero Touch AI', href: 'https://zerotouchai.com' },
    quickFacts: [
      { value: '10+ yrs', label: 'in infrastructure and operations' },
      { value: '2', label: 'companies founded' },
    ],
  },

  about: {
    greeting: "Hi, I'm *Jeremy.*",
    paragraphs: [
      'I build AI systems that take the repetitive work off your plate, and I build them to stay up.',
      'I spent 10+ years in enterprise infrastructure and operations, starting with NOC monitoring at Bell Canada and later data center operations at TD Bank.',
      'Today I run two companies, Zero Touch AI and Rapid Rank Agency. That reliability-first background goes into every workflow, integration and intelligent system I build.',
    ],
    buttons: [
      { label: 'Visit Zero Touch AI', href: 'https://zerotouchai.com' },
      { label: 'View GitHub', href: 'https://github.com/ZeroTouchAI' },
    ],
    facts: [
      { label: 'Focus', value: 'AI automation' },
      { label: 'Founder of', value: 'Zero Touch AI, Rapid Rank Agency' },
      { label: 'Background', value: 'Bell Canada, TD Bank' },
      { label: 'Status', value: 'Open to work' },
    ],
    badge: {
      org: 'Zero Touch AI',
      photo: 'media/badge-placeholder.webp',
      role: 'Founder',
      idNumber: 'ZT-0001',
      back: [
        { label: 'Role', value: 'Founder' },
        { label: 'Builds', value: 'AI automation' },
        { label: 'Tools', value: 'n8n, Make, Zapier' },
        { label: 'Access', value: 'All workflows' },
      ],
    },
  },

  skills: {
    title: 'Tools of the *trade.*',
    subtitle: 'My periodic table. Hover any element.',
    groups: [
      { id: 'ai', label: 'AI & automation' },
      { id: 'tools', label: 'Automation tools' },
      { id: 'infra', label: 'Infrastructure' },
      { id: 'systems', label: 'Systems & networking' },
      { id: 'ops', label: 'Monitoring & operations' },
    ],
    elements: [
      { symbol: 'Wa', name: 'AI Workflow Automation', group: 'ai' },
      { symbol: 'Bp', name: 'Business Process Automation', group: 'ai' },
      { symbol: 'Bi', name: 'Backend Integrations', group: 'ai' },
      { symbol: 'Wo', name: 'Workflow Optimization', group: 'ai' },
      { symbol: 'Ao', name: 'AI Operations Support', group: 'ai' },
      { symbol: 'Am', name: 'AI System Monitoring', group: 'ai' },
      { symbol: 'N8', name: 'n8n', group: 'tools' },
      { symbol: 'Mk', name: 'Make', group: 'tools' },
      { symbol: 'Zp', name: 'Zapier', group: 'tools' },
      { symbol: 'Cc', name: 'Claude Code', group: 'tools' },
      { symbol: 'Dc', name: 'Data Center Operations', group: 'infra' },
      { symbol: 'Sv', name: 'Server Deployment', group: 'infra' },
      { symbol: 'Rs', name: 'Rack & Stack', group: 'infra' },
      { symbol: 'Ca', name: 'Structured Cabling', group: 'infra' },
      { symbol: 'Pd', name: 'Power Distribution', group: 'infra' },
      { symbol: 'Fo', name: 'Redundancy & Failover', group: 'infra' },
      { symbol: 'Wi', name: 'Windows', group: 'systems' },
      { symbol: 'Lx', name: 'Linux', group: 'systems' },
      { symbol: 'Ux', name: 'Unix', group: 'systems' },
      { symbol: 'Ip', name: 'TCP/IP', group: 'systems' },
      { symbol: 'Dn', name: 'DNS, DHCP, VLANs', group: 'systems' },
      { symbol: 'Fw', name: 'Firewalls', group: 'systems' },
      { symbol: 'Sn', name: 'SAN/NAS', group: 'systems' },
      { symbol: 'Vm', name: 'VMware', group: 'systems' },
      { symbol: 'Zx', name: 'Zabbix', group: 'ops' },
      { symbol: 'Pm', name: 'Performance Monitoring', group: 'ops' },
      { symbol: 'Up', name: 'Uptime & Reliability', group: 'ops' },
      { symbol: 'Ts', name: 'Troubleshooting', group: 'ops' },
    ],
  },

  // An `experience` block (see src/types.ts) adds a work-history timeline.
  // It needs job titles and dates from the resume.

  certifications: [
    { name: 'AI for Organizational Leaders', issuer: 'Microsoft & LinkedIn', year: '2025' },
    { name: 'AI for Managers', issuer: 'Microsoft & LinkedIn', year: '2025' },
    { name: 'Human Skills in the Age of AI', issuer: 'Microsoft & LinkedIn', year: '2025' },
    { name: 'Career Essentials in Generative AI', issuer: 'Microsoft & LinkedIn', year: '2025' },
  ],

  projects: [
    {
      title: 'Effortless Cold Calling',
      tagline: 'Outbound sales, on autopilot.',
      description: 'An AI-powered cold calling system that automates outbound sales calls for businesses.',
      stack: [],
      status: 'Sales',
    },
    {
      title: 'AI Driver Assistance System',
      tagline: 'The back office for a trucking company.',
      description:
        'Handles scheduling, routing, paychecks and customer invoices, tracks profit and loss, and generates monthly reports with suggestions for reducing costs. It also sends reminders, from birthdays to unpaid invoices.',
      stack: [],
      status: 'Logistics',
    },
    {
      title: 'Real Estate Cold Call Outreach',
      tagline: 'Fills open houses and finds referrals.',
      description:
        'Calls people in a target area to invite them to open houses, asks for referrals, and collects details for the agent to follow up.',
      stack: [],
      status: 'Real estate',
    },
    {
      title: 'Effortless Social Media',
      tagline: 'Content that makes itself.',
      description: 'An AI system that generates and manages social media content automatically.',
      stack: [],
      status: 'Marketing',
    },
    {
      title: 'AI Influencer System',
      tagline: 'Product details in, promo content out.',
      description:
        'Given a product and some details about it, this system generates an AI influencer that creates promotional content for it.',
      stack: [],
      status: 'Marketing',
    },
    {
      title: 'Google Reviews Automation',
      tagline: 'Reviews collected and managed.',
      description: 'An automation system that helps businesses collect and manage Google reviews.',
      stack: [],
      status: 'Reputation',
    },
    {
      title: 'Print on Demand AI Automation',
      tagline: 'From design to listing.',
      description: 'Designs custom print-on-demand clothing and publishes the listings automatically.',
      stack: [],
      status: 'E-commerce',
    },
    {
      title: 'Automated Job Search System',
      tagline: 'A tailored resume for every opening.',
      description:
        "Finds job openings that match a person's criteria, then delivers the link with a resume tailored to that role.",
      stack: [],
      status: 'Careers',
    },
  ],

  moments: {
    title: 'Proud *moments.*',
    subtitle: 'Keep scrolling.',
    items: [
      { value: '10+', unit: 'years', title: 'Keeping systems running', detail: 'From NOC monitoring at Bell Canada to data center operations at TD Bank.' },
      { value: '2', unit: 'companies', title: 'Founded', detail: 'Zero Touch AI and Rapid Rank Agency.' },
      { value: '8', unit: 'systems', title: 'AI automations built', detail: 'Across sales, logistics, real estate, marketing and more.' },
      { value: '4', unit: 'certs', title: 'Earned in applied AI', detail: 'From Microsoft and LinkedIn Learning.' },
    ],
  },

  contact: {
    title: "Let's *talk.*",
    text: 'Have a process that eats up your week? Tell me about it and we can work out how to automate it.',
    // Leave email empty to hide the email buttons. For a booking link, add:
    // cta: { label: 'Book a call', href: 'https://...' }
    email: '',
    links: [
      { label: 'Zero Touch AI', href: 'https://zerotouchai.com' },
      { label: 'GitHub', href: 'https://github.com/ZeroTouchAI' },
    ],
  },
};

export default config;
