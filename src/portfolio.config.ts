import type { PortfolioConfig } from './types.ts';

// Every word on the site lives here. Wrap a word in *asterisks* in any title
// to make it italic serif. Photos and video go in /public/media.

const config: PortfolioConfig = {
  site: {
    title: 'Jeremy Reid | AI Automation, Websites and IT Infrastructure',
    description:
      'Founder of Zero Touch AI and Rapid Rank Agency. AI automation and websites, backed by 12 years in network and data center operations.',
    logo: 'Jeremy Reid',
    accent: '#E8720C',
    showCredit: false,
  },

  hero: {
    eyebrow: 'AI automation / Web design / Full stack',
    title: 'AI Automation *Specialist.*',
    intro: 'I build AI-driven workflows, integrations and intelligent systems for growing businesses.',
    backdropWord: 'JEREMY',
    // The .webm has a transparent background. Safari and iPhone use the .mp4 on white.
    video: 'media/hero.mp4',
    poster: 'media/hero.jpg',
    videoTransparent: 'media/hero.webm',
    posterTransparent: 'media/hero.webp',
    primaryCta: { label: 'See my work', href: '#work' },
    secondaryCtas: [
      { label: 'Zero Touch AI', href: 'https://zerotouchai.com' },
      { label: 'Rapid Rank Agency', href: 'https://rapidrankagency.com' },
    ],
    quickFacts: [
      { value: '12 yrs', label: 'in network and data center operations' },
      { value: '2', label: 'companies founded' },
    ],
  },

  about: {
    greeting: "Hi, I'm *Jeremy.*",
    paragraphs: [
      'I run two companies. Zero Touch AI builds the automation that takes repetitive work off your plate. Rapid Rank Agency builds, hosts and looks after the website your customers see.',
      'Before that came 12 years of hands-on IT: network operations, data center services, server deployments, structured cabling and overnight incident response.',
      'I also lead. I have run QA on a four-site data center build and coordinated projects from planning and materials to vendors and sign-off. Everything I build now gets that same reliability-first treatment.',
    ],
    buttons: [
      { label: 'Connect on LinkedIn', href: 'https://www.linkedin.com/in/jeremyreidtech' },
      { label: 'View GitHub', href: 'https://github.com/ZeroTouchAI' },
    ],
    facts: [
      { label: 'Focus', value: 'AI automation, websites and IT infrastructure' },
      { label: 'Background', value: 'Network operations (NOC), data center services (DCS)' },
      { label: 'Leadership', value: 'QA lead, project management, vendor coordination' },
      { label: 'Open to', value: 'Technical project, data center and AI roles, remote or hybrid' },
    ],
    badges: [
      {
        org: 'Zero Touch AI',
        strap: 'ai',
        accent: '#E000A0', // the magenta in the Zero Touch AI logo
        photo: 'media/badge-placeholder.webp',
        role: 'Founder',
        idNumber: 'ZT-0001',
        back: [
          { label: 'Builds', value: 'AI automation' },
          { label: 'Also', value: 'Voice agents, chatbots' },
          { label: 'Tools', value: 'n8n, Make, Zapier' },
          { label: 'Since', value: '2025' },
        ],
      },
      {
        org: 'Rapid Rank Agency',
        strap: 'web',
        photo: 'media/badge-placeholder.webp',
        role: 'Founder',
        idNumber: 'RR-0001',
        back: [
          { label: 'Builds', value: 'Websites' },
          { label: 'Also', value: 'Hosting, security, SEO' },
          { label: 'Tools', value: 'WordPress, Elementor' },
          { label: 'Since', value: '2025' },
        ],
      },
    ],
  },

  skills: {
    title: 'Tools of the *trade.*',
    subtitle: 'My periodic table. Hover any element.',
    groups: [
      { id: 'ai', label: 'AI & automation' },
      { id: 'web', label: 'Web & digital' },
      { id: 'dc', label: 'Data center' },
      { id: 'net', label: 'Systems & network' },
      { id: 'ops', label: 'Operations' },
      { id: 'lead', label: 'Leadership' },
    ],
    elements: [
      { symbol: 'Cc', name: 'Claude Code', group: 'ai' },
      { symbol: 'Oa', name: 'OpenAI API', group: 'ai' },
      { symbol: 'N8', name: 'n8n', group: 'ai' },
      { symbol: 'Mk', name: 'Make', group: 'ai' },
      { symbol: 'Zp', name: 'Zapier', group: 'ai' },
      { symbol: 'Ra', name: 'RetellAI', group: 'ai', note: 'AI voice agents.' },
      { symbol: 'Vp', name: 'Vapi', group: 'ai', note: 'AI voice agents.' },
      { symbol: 'Bp', name: 'Botpress', group: 'ai', note: 'Chatbots.' },
      { symbol: 'Wp', name: 'WordPress', group: 'web' },
      { symbol: 'El', name: 'Elementor', group: 'web' },
      { symbol: 'Ho', name: 'Hosting', group: 'web', note: 'Uptime, backups and updates.' },
      { symbol: 'Sc', name: 'SSL & DNS', group: 'web' },
      { symbol: 'Se', name: 'Technical SEO', group: 'web' },
      { symbol: 'Ga', name: 'Google Analytics', group: 'web' },
      { symbol: 'Wf', name: 'Website Performance', group: 'web' },
      { symbol: 'Ap', name: 'API Integrations', group: 'web', note: 'CRMs, databases and back ends.' },
      { symbol: 'Dc', name: 'Data Center Operations', group: 'dc' },
      { symbol: 'Sv', name: 'Server Deployment', group: 'dc' },
      { symbol: 'Rs', name: 'Rack & Stack', group: 'dc' },
      { symbol: 'Ca', name: 'Structured Cabling', group: 'dc', note: 'Fiber and copper.' },
      { symbol: 'Pd', name: 'Power Distribution', group: 'dc', note: 'PDUs and RPDUs.' },
      { symbol: 'Rh', name: 'Remote Hands', group: 'dc' },
      { symbol: 'Ss', name: 'Site Surveys', group: 'dc' },
      { symbol: 'Bf', name: 'Brownfield Build-Outs', group: 'dc' },
      { symbol: 'Wi', name: 'Windows Server', group: 'net' },
      { symbol: 'Lx', name: 'Linux & Unix', group: 'net' },
      { symbol: 'Vm', name: 'VMware', group: 'net' },
      { symbol: 'Ip', name: 'TCP/IP, DNS, DHCP', group: 'net' },
      { symbol: 'Vl', name: 'VLANs & Switches', group: 'net' },
      { symbol: 'Rt', name: 'OSPF & BGP', group: 'net' },
      { symbol: 'Fw', name: 'Firewalls & VPN', group: 'net' },
      { symbol: 'Sn', name: 'SAN/NAS', group: 'net' },
      { symbol: 'Sw', name: 'ServiceNow', group: 'ops' },
      { symbol: 'Ji', name: 'Jira', group: 'ops' },
      { symbol: 'Zx', name: 'Zabbix', group: 'ops' },
      { symbol: 'Ir', name: 'Incident Response', group: 'ops' },
      { symbol: 'Cm', name: 'Change Management', group: 'ops' },
      { symbol: 'Ha', name: 'High Availability', group: 'ops' },
      { symbol: 'Fo', name: 'Redundancy & Failover', group: 'ops' },
      { symbol: 'Sl', name: 'SLA Support', group: 'ops' },
      { symbol: 'Qa', name: 'QA Lead', group: 'lead', note: 'Standards and sign-off across four sites.' },
      { symbol: 'Pm', name: 'Project Coordination', group: 'lead' },
      { symbol: 'Vc', name: 'Vendors & Contractors', group: 'lead' },
      { symbol: 'Ps', name: 'Project Scheduling', group: 'lead' },
      { symbol: 'Wo', name: 'Work Orders', group: 'lead' },
      { symbol: 'Mt', name: 'Material Takeoffs', group: 'lead' },
      { symbol: 'Iv', name: 'Invoice Review', group: 'lead' },
      { symbol: '6s', name: 'Six Sigma Methods', group: 'lead' },
    ],
  },

  experience: {
    title: 'Twelve years, *hands on.*',
    subtitle: 'From the network operations floor to leading QA and running two companies.',
    jobs: [
      {
        role: 'QA Lead, L2/L3 Technical',
        company: 'Insight Global',
        location: 'British Columbia (contract)',
        start: '08/2026',
        end: 'Present',
        summary: 'Quality lead on a four-site data center build-out, owning standards and sign-off across cabling, labeling and installation.',
        highlights: [
          'Designed and built DataLine, a cabling platform managing 512 cable runs across 32 cabinets and 28,640 m of cable.',
          'Added automated design checks that flagged 256 double-assigned ports and 9 duplicate labels before installation.',
          'Run quality communication between trades, design and project management, so discrepancies are caught before they become rework.',
          'Produce handoff packages and progress reports that used to take hours to assemble by hand.',
        ],
        stack: ['Quality assurance', 'Design review', 'Structured cabling', 'DataLine'],
      },
      {
        role: 'Founder, AI Solutions',
        company: 'Zero Touch AI',
        location: 'Toronto, ON',
        start: '03/2025',
        end: 'Present',
        highlights: [
          'Build AI workflows that cut repetitive manual work and keep business processes consistent.',
          'Design AI voice and chat agents for sales, support, booking and lead follow-up.',
          'Connect APIs, CRMs, databases and back-end systems end to end.',
          'Monitor, troubleshoot and tune everything so it stays reliable.',
        ],
        stack: ['n8n', 'Make', 'Zapier', 'Claude Code', 'RetellAI', 'Vapi'],
      },
      {
        role: 'Founder, Web Management & Automation',
        company: 'Rapid Rank Agency',
        location: 'Toronto, ON',
        start: '01/2025',
        end: 'Present',
        highlights: [
          'Manage cloud-hosted websites: uptime, backups, SSL, updates, DNS and performance monitoring.',
          'Use automation and AI to speed up website reporting and maintenance.',
          'Handle analytics, technical SEO improvements and back-end integrations.',
        ],
        stack: ['WordPress', 'Elementor', 'Technical SEO', 'Google Analytics'],
      },
      {
        role: 'Data Center Technician, Data Center Services',
        company: 'Major Canadian bank',
        location: 'Toronto, ON',
        start: '06/2021',
        end: '11/2025',
        highlights: [
          'Coordinated data center projects end to end: planning, material orders, cable takeoffs, vendor scheduling and invoice sign-off.',
          'Delivered migrations, decommissions, hardware refreshes and live cutovers at sites in Canada, the US and Singapore.',
          'Decommissioned about 10 servers a night, peaking at 25, inside bank change windows and against a 99.9% uptime standard.',
          'Cut project cost by bringing colocation work in-house and matching technicians to job scope, without extending schedules.',
          'Drove deadlines across teams with no direct reporting line.',
          'Joined the on-call rotation for overnight incident response.',
        ],
        stack: ['Rack & stack', 'Fiber & copper', 'VMware', 'ServiceNow', 'Jira'],
      },
      {
        role: 'Network Operations Center Technician',
        company: 'Bell Canada',
        location: 'Markham, ON',
        start: '02/2014',
        end: '03/2021',
        highlights: [
          'Monitored enterprise applications, networks and servers in a 24/7 operations center.',
          'Trained new technicians to floor readiness and supported the shift lead on escalations and handover.',
          'Investigated, documented and escalated incidents affecting enterprise services.',
          'Installed and tested copper and fiber cabling, and resolved Layer 1 connectivity issues.',
          'Helped with patching, upgrades, changes and migrations.',
        ],
        stack: ['Cisco networking', 'Windows', 'Linux', 'VMware'],
      },
      {
        role: 'Shift Supervisor',
        company: 'Starbucks',
        location: 'Scarborough, ON',
        start: '10/2012',
        end: '03/2021',
        summary: 'Led the floor alongside my work at Bell, with teams of up to 30.',
        highlights: [
          'Kept the store running to standard through high volume and unexpected events, and set the example for the shift team.',
          'Trained and coached new team members with clear, timely and respectful feedback.',
          'Put customers first on every shift, connecting with each one.',
          'Followed cash handling, safety and security procedures to keep the whole team safe.',
        ],
        stack: ['Team leadership', 'Training & coaching', 'Customer service'],
      },
    ],
    earlier: [
      { role: 'Truck Driver & Dispatch', company: 'Citywide Express', years: '2007 – 2012' },
      { role: 'Sales Manager & Web Design', company: 'Still Nikaien', years: '2005 – 2009' },
    ],
  },

  certifications: [
    { name: 'AI for Organizational Leaders', issuer: 'Microsoft & LinkedIn', year: '2025' },
    { name: 'AI for Managers', issuer: 'Microsoft & LinkedIn', year: '2025' },
    { name: 'Human Skills in the Age of AI', issuer: 'Microsoft & LinkedIn', year: '2025' },
    { name: 'Career Essentials in Generative AI', issuer: 'Microsoft & LinkedIn', year: '2025' },
    { name: 'Mortgage Agent Course', issuer: 'Real Estate and Mortgage Institute', year: '2011' },
    { name: 'Air Brake Endorsement', issuer: 'Z Endorsement Consultants', year: '2007' },
    { name: 'Stewards Training 1 & 2', issuer: 'Mohawk College', year: '2005' },
    { name: 'CNC Operator Development', issuer: 'Innovative Cooling Dynamics', year: '2001' },
  ],

  // The products come live from the shared More-From-The-Makers list (see
  // src/components/Work.tsx). Add a product there and it shows up here by itself.
  // Only work that isn't on that list goes below.
  projects: [
    {
      title: 'Rapid Rank Agency',
      description: 'Websites designed, built, hosted and looked after, with backups, security, speed and SEO covered every month.',
      status: 'Agency',
      link: { label: 'Visit Rapid Rank Agency', href: 'https://rapidrankagency.com' },
    },
    {
      title: 'DataLine',
      description:
        'A cabling platform for a four-site data center build. It handles build sheets, cable inventory, labels, work assignments and progress, and checks the design for mistakes before anyone installs a cable.',
      status: 'Internal tool',
    },
    {
      title: 'AI Driver Assistance System',
      description:
        'Handles scheduling, routing, paychecks and invoices for a trucking company, tracks profit and loss, and generates monthly reports with ways to cut costs.',
      status: 'Logistics',
    },
    {
      title: 'Real Estate Cold Call Outreach',
      description:
        'Calls people in a target area to invite them to open houses, asks for referrals, and collects details for the agent to follow up.',
      status: 'Real estate',
    },
    {
      title: 'AI Influencer System',
      description:
        'Given a product and some details about it, generates an AI influencer that creates promotional content for it.',
      status: 'Marketing',
    },
    {
      title: 'Google Reviews Automation',
      description:
        'Helps businesses collect and manage their Google reviews automatically.',
      status: 'Reputation',
    },
    {
      title: 'Print on Demand AI Automation',
      description:
        'Designs custom print-on-demand clothing and publishes the listings automatically.',
      status: 'E-commerce',
    },
    {
      title: 'Automated Job Search System',
      description:
        "Finds job openings that match a person's criteria, then delivers the link with a resume tailored to that role.",
      status: 'Careers',
    },
  ],

  moments: {
    title: 'Proud *moments.*',
    subtitle: 'Keep scrolling.',
    items: [
      { value: '12', unit: 'years', title: 'Keeping systems running', detail: 'Network operations, data center services and technical leadership.' },
      { value: '256', unit: 'ports', title: 'Conflicts caught early', detail: 'DataLine flagged them before a single cable was installed.' },
      { value: '25', unit: 'servers', title: 'Retired in one night', detail: 'Inside a bank change window, against a 99.9% uptime standard.' },
      { value: '8', unit: 'products', title: 'Built and live', detail: 'From AI voice agents to a free job search helper.' },
      { value: '2', unit: 'companies', title: 'Founded', detail: 'Zero Touch AI for automation, Rapid Rank Agency for websites.' },
    ],
  },

  contact: {
    title: "Let's *talk.*",
    text: 'Need work automated, a website looked after, or a technical lead for your project? Tell me about it.',
    // Leave email empty to hide the email buttons. For a booking link, add:
    // cta: { label: 'Book a call', href: 'https://...' }
    email: '',
    links: [
      { label: 'Zero Touch AI', href: 'https://zerotouchai.com' },
      { label: 'Rapid Rank Agency', href: 'https://rapidrankagency.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jeremyreidtech' },
      { label: 'GitHub', href: 'https://github.com/ZeroTouchAI' },
    ],
  },
};

export default config;
