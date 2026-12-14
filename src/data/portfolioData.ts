export const CONTACT = {
  brandShort: 'AR',
  brandName: 'AL Rafi',
  fullName: 'Imam Hasan Al Rafi',
  email: 'freelancerrafi44@gmail.com',
  whatsappRaw: '8801637715707',
  whatsappDisplay: '+880 1637-715707',
  whatsappExact: '+8801637715707',
  phone: '09649500080',
  facebook: 'https://www.facebook.com/IAMRAFI01',
  instagram: 'https://www.instagram.com/i__m_rafi_',
  github: 'https://github.com/alrafi-ai',
  profileImage: '/assets/aistudio/snapgram.io_ht4h6lo4o56y_d430709d.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  "Hi AL Rafi! I visited your portfolio and would love to discuss a new project with you."
);

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Downloads', href: '#downloads' },
  { label: 'Contact', href: '#contact' },
] as const;

export const HERO_STATS = [
  { value: '6+', label: 'Live Projects', detail: 'Delivered across UK & Bangladesh' },
  { value: '5+', label: 'Core Services', detail: 'AI, Web, Apps, Growth & Video' },
  { value: '24/7', label: 'Dedicated Support', detail: 'Direct founder communication' },
] as const;

export interface AboutPillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    index: '01',
    title: 'AI First',
    subtitle: 'Workflow & Bot Architecture',
    description:
      'Building autonomous n8n pipelines, smart WhatsApp & Messenger bots, and lead engines that work around the clock.',
  },
  {
    index: '02',
    title: 'Full Stack',
    subtitle: 'Web & Cross-Platform Apps',
    description:
      'Shipping high-converting websites, scalable e-commerce storefronts, and responsive Flutter & React Native applications.',
  },
  {
    index: '03',
    title: 'Marketing',
    subtitle: 'Performance Growth',
    description:
      'Pairing clean technical builds with measurable SEO, Meta Ads, and Google Ads strategies designed for real ROI.',
  },
  {
    index: '04',
    title: 'Video',
    subtitle: 'Visual Storytelling',
    description:
      'Editing high-retention YouTube narratives, crisp vertical Reels, and cinematic ad creatives that hold attention.',
  },
];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  capabilities: string[];
  whatsappMessage: string;
  accentFrom: string;
  accentTo: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-automation',
    index: '01',
    title: 'AI Automation',
    description:
      'Eliminate repetitive manual tasks with intelligent customer support bots and automated lead capture systems tailored to your business.',
    capabilities: ['WhatsApp Bot', 'Messenger Bot', 'n8n Workflows', 'Lead Generation'],
    whatsappMessage:
      "Hi AL Rafi! I'm interested in AI Automation (WhatsApp/Messenger bots or n8n workflows) for my business.",
    accentFrom: '#60a5fa',
    accentTo: '#a855f7',
  },
  {
    id: 'web-development',
    index: '02',
    title: 'Web Development',
    description:
      'Fast, search-ready websites crafted to establish authority and turn visitors into paying clients across every screen size.',
    capabilities: ['WordPress', 'Custom Websites', 'E-Commerce', 'Speed Optimization'],
    whatsappMessage:
      "Hi AL Rafi! I'd like to discuss a Web Development project (Custom / WordPress / E-Commerce).",
    accentFrom: '#818cf8',
    accentTo: '#c084fc',
  },
  {
    id: 'app-development',
    index: '03',
    title: 'App Development',
    description:
      'Smooth, native-feeling mobile experiences built from a unified codebase for rapid launch on both Android and iOS.',
    capabilities: ['Android & iOS', 'Flutter', 'React Native', 'API Integration'],
    whatsappMessage:
      "Hi AL Rafi! I'm looking to build a mobile app (Android/iOS) and would like to talk details.",
    accentFrom: '#a855f7',
    accentTo: '#ec4899',
  },
  {
    id: 'digital-marketing',
    index: '04',
    title: 'Digital Marketing',
    description:
      'Full-funnel acquisition campaigns engineered to capture high-intent buyers, lower CPA, and grow brand visibility.',
    capabilities: ['Technical SEO', 'Meta Ads', 'Google Ads', 'Conversion Tracking'],
    whatsappMessage:
      "Hi AL Rafi! I want to grow my brand with Digital Marketing (SEO / Meta Ads / Google Ads).",
    accentFrom: '#38bdf8',
    accentTo: '#818cf8',
  },
  {
    id: 'video-editing',
    index: '05',
    title: 'Video Editing',
    description:
      'High-impact editing with crisp pacing, sound design, and motion graphics built to elevate social presence and ad performance.',
    capabilities: ['YouTube', 'Short-Form Reels', 'Performance Ads', 'Cinematic Edits'],
    whatsappMessage:
      "Hi AL Rafi! I need Video Editing support for my YouTube, Reels, or ad creatives.",
    accentFrom: '#c084fc',
    accentTo: '#f472b6',
  },
];

export type ProjectFilter = 'All' | 'Business' | 'E-Commerce' | 'Organization';

export interface ProjectItem {
  id: string;
  title: string;
  categoryLabel: string;
  filterGroup: Exclude<ProjectFilter, 'All'>;
  url: string;
  domain: string;
  year: string;
  location: string;
  description: string;
  tech: string[];
  image?: string;
  /** Subtle framing adjustments so screenshots exclude browser chrome / corner marks */
  imageClassName?: string;
  mockType?: 'wedo' | 'cakik';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'deshi-scaffolding',
    title: 'Deshi Scaffolding',
    categoryLabel: 'Business Website',
    filterGroup: 'Business',
    url: 'https://www.deshiscaffolding.co.uk/',
    domain: 'deshiscaffolding.co.uk',
    year: '2025',
    location: 'Birmingham, UK',
    description:
      'Conversion-focused corporate site for a UK commercial & residential scaffolding contractor featuring instant quote capture and 3D hero visuals.',
    tech: ['Custom Web', 'Interactive 3D', 'Lead Capture', 'Local SEO'],
    image: '/assets/aistudio/image_9ee2bb60.png',
    imageClassName: 'object-cover object-[50%_28%] scale-[1.13]',
  },
  {
    id: 'wedo-bangladesh',
    title: 'WEDO Bangladesh',
    categoryLabel: 'Organization Website',
    filterGroup: 'Organization',
    url: 'https://wedobd.net/',
    domain: 'wedobd.net',
    year: '2025',
    location: 'Bangladesh',
    description:
      'Digital presence and outreach portal for WEDO Bangladesh, structured for transparent community programs, event updates, and volunteer engagement.',
    tech: ['WordPress', 'Custom Theme', 'Responsive UI', 'SEO Architecture'],
    mockType: 'wedo',
  },
  {
    id: 'china-accessories-kik',
    title: 'China Accessories KiK',
    categoryLabel: 'E-Commerce',
    filterGroup: 'E-Commerce',
    url: 'https://www.cakikbd.com/',
    domain: 'cakikbd.com',
    year: '2025',
    location: 'Dhaka, BD',
    description:
      'High-speed e-commerce storefront for imported tech accessories with streamlined mobile checkout, categorized catalog filtering, and WhatsApp order sync.',
    tech: ['E-Commerce', 'WooCommerce', 'Speed Optimization', 'Meta Pixel'],
    mockType: 'cakik',
  },
  {
    id: 'el-capitano-bd',
    title: 'El Capitano BD Limited',
    categoryLabel: 'Global Trade & Ventures',
    filterGroup: 'Business',
    url: 'https://elcapitanobd.com/',
    domain: 'elcapitanobd.com',
    year: '2026',
    location: 'Global Trade',
    description:
      'Executive brand platform for an international sourcing and venture management group connecting Dhaka and Shenzhen to buyers across the US, UK, and GCC.',
    tech: ['Custom Web', 'Interactive Globe', 'Luxury Dark UI', 'Investor Deck'],
    image: '/assets/aistudio/image_8530794c.png',
    imageClassName: 'object-cover object-[48%_26%] scale-[1.13]',
  },
  {
    id: 'b1-test-birmingham',
    title: 'B1 Test Training Birmingham',
    categoryLabel: 'Education & Training',
    filterGroup: 'Organization',
    url: 'https://b1testbirmingham.co.uk/',
    domain: 'b1testbirmingham.co.uk',
    year: '2025',
    location: 'Birmingham, UK',
    description:
      'Student enrollment website for UK Visa & British Citizenship English exam preparation with direct WhatsApp consultation and structured course tracks.',
    tech: ['Custom Web', 'Course Funnel', 'WhatsApp Integration', 'UK SEO'],
    image: '/assets/aistudio/image_87701135.png',
    imageClassName: 'object-cover object-[50%_26%] scale-[1.13]',
  },
  {
    id: 'free-eco-grants',
    title: 'Free Eco Grants',
    categoryLabel: 'Energy & Lead Generation',
    filterGroup: 'Business',
    url: 'https://freeecogrants.org/',
    domain: 'freeecogrants.org',
    year: '2025',
    location: 'United Kingdom',
    description:
      'Clean energy eligibility platform helping UK homeowners and tenants qualify for government home energy efficiency funding.',
    tech: ['Lead Generation', 'Eligibility Flow', 'Performance Web', 'Google Ads Ready'],
    image: '/assets/aistudio/image_61fa0661.png',
    imageClassName: 'object-cover object-[48%_24%] scale-[1.13]',
  },
];

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: { name: string; role: string }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-automation',
    index: '01',
    title: 'AI & Automation',
    summary: 'Autonomous pipelines, agent orchestration, and conversational bots.',
    items: [
      { name: 'n8n', role: 'Workflow & Webhook Orchestration' },
      { name: 'ChatGPT', role: 'Prompt Systems & Assistant Logic' },
      { name: 'Gemini', role: 'Multimodal Reasoning & Automation' },
      { name: 'Claude', role: 'Architecture, Copy & Code Systems' },
    ],
  },
  {
    id: 'development',
    index: '02',
    title: 'Development',
    summary: 'Production engineering for modern web and cross-platform mobile apps.',
    items: [
      { name: 'Android Studio', role: 'Native Android Builds & Tooling' },
      { name: 'Visual Studio', role: 'Full-Stack Application Engineering' },
      { name: 'GitHub', role: 'Version Control & CI Workflows' },
      { name: 'Flutter', role: 'Cross-Platform iOS & Android UI' },
    ],
  },
  {
    id: 'video-creative',
    index: '03',
    title: 'Video & Creative',
    summary: 'Motion graphics, visual pacing, and high-retention ad post-production.',
    items: [
      { name: 'After Effects', role: 'Motion Graphics & Visual Effects' },
      { name: 'Premiere Pro', role: 'Cinematic Cuts, Reels & YouTube' },
    ],
  },
  {
    id: 'hosting',
    index: '04',
    title: 'Hosting & Infrastructure',
    summary: 'Fast deployment, domain routing, SSL hardening, and uptime reliability.',
    items: [
      { name: 'Hostinger', role: 'Cloud Web & WordPress Hosting' },
      { name: 'Namecheap', role: 'DNS Architecture & Domain Ops' },
      { name: 'GoDaddy', role: 'Enterprise Domain Management' },
    ],
  },
];
