// Single source of truth for all portfolio content.
// Edit text, stats and links here — components only render this data.

export const profile = {
  name: 'Zaid Ashfaq',
  firstName: 'Zaid',
  lastName: 'Ashfaq',
  role: 'Full Stack Engineer',
  title: 'Founder & CEO',
  email: 'zaidabbasi933@gmail.com',
  location: 'Remote — Worldwide',
  company: 'Zarox Solutions',
  companyUrl: 'https://zaroxsolutions.com',
  companyDomain: 'zaroxsolutions.com',
  image: '/images/logo.png',
  cvUrl: '', // add a link to your CV (e.g. /cv.pdf) to show the download button
  tagline:
    'I lead Zarox Solutions and engineer fast, scalable web products — from pixel-perfect interfaces to the APIs and databases behind them.',
}

export type SocialKey = 'linkedin' | 'instagram' | 'tiktok' | 'website' | 'email'

export const socials: { key: SocialKey; label: string; handle: string; href: string }[] = [
  { key: 'linkedin', label: 'LinkedIn', handle: 'zaid-ashfaq', href: 'https://www.linkedin.com/in/zaid-ashfaq' },
  { key: 'instagram', label: 'Instagram', handle: '@zaidashfaqxz', href: 'https://www.instagram.com/zaidashfaqxz' },
  { key: 'tiktok', label: 'TikTok', handle: '@fullstackwebdev2', href: 'https://www.tiktok.com/@fullstackwebdev2' },
  { key: 'website', label: 'Zarox Solutions', handle: 'zaroxsolutions.com', href: profile.companyUrl },
  { key: 'email', label: 'Email', handle: profile.email, href: `mailto:${profile.email}` },
]

/* ------------------------------------------------------------------ SEO */

export const site = {
  // Live domain. Override per-environment with NEXT_PUBLIC_SITE_URL if needed.
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://dev-zaid.zaroxsolutions.com').replace(/\/$/, ''),
  title: `${profile.name} — Full Stack Developer & Founder of ${profile.company}`,
  shortTitle: `${profile.name} · Full Stack Developer`,
  description: `${profile.name} is a full stack web & mobile app developer and Founder & CEO of ${profile.company}. Hire an expert in React, Next.js, Node.js, Laravel, SaaS, e-commerce and AI chatbots — trusted by 20+ clients worldwide.`,
  keywords: [
    profile.name,
    'Zaid Ashfaq developer',
    'Zarox Solutions',
    'full stack developer',
    'hire full stack developer',
    'freelance web developer',
    'Next.js developer',
    'React developer',
    'Node.js developer',
    'Laravel developer',
    'mobile app developer',
    'SaaS developer',
    'AI chatbot developer',
    'e-commerce website developer',
    'web developer Pakistan',
    'software company Pakistan',
    'remote developer for hire',
  ],
  locale: 'en_US',
}

export const stats = [
  { value: 3, suffix: '+', label: 'Years shipping production code' },
  { value: 18, suffix: '+', label: 'Products delivered' },
  { value: 20, suffix: '+', label: 'Clients worldwide' },
  { value: 5, suffix: '.0', label: 'Average client rating' },
]

export const navItems = [
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/work' },
  { label: 'Stack', href: '/stack' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Contact', href: '/contact' },
]

export const about = {
  statement:
    'I build digital products that feel effortless to use and stay effortless to maintain. Clean architecture, measurable performance and honest communication — on every project, for every client.',
  body: [
    `As Founder & CEO of ${profile.company}, I lead a studio that ships web platforms, SaaS products and business systems for clients worldwide — while staying hands-on as a full stack engineer.`,
    'Whether it is an enterprise team or an early-stage startup, we bring a results-oriented approach: clear scope, steady delivery and software that drives real business growth.',
  ],
  highlights: [
    { title: 'Modern stack', text: 'React, Next.js, Node.js, Laravel and cloud-native tooling.' },
    { title: 'Performance first', text: 'Fast load times, efficient queries, scalable architecture.' },
    { title: 'Client focused', text: 'Transparent updates and on-time delivery, every time.' },
    { title: 'Clean code', text: 'Maintainable, documented and tested for the long run.' },
  ],
}

export const work = [
  {
    index: '01',
    title: 'E-Commerce Platforms',
    text: 'Full-featured online stores with payment integration, inventory management and conversion-focused design.',
    tags: ['Payment Gateway', 'Inventory', 'User Dashboard', 'Admin Panel'],
    hue: 'from-indigo-200/50',
  },
  {
    index: '02',
    title: 'Task Management SaaS',
    text: 'Collaborative project tools with real-time updates, team workspaces and actionable analytics.',
    tags: ['Real-time', 'Collaboration', 'Analytics', 'Notifications'],
    hue: 'from-sky-200/50',
  },
  {
    index: '03',
    title: 'Learning Management Systems',
    text: 'Education platforms with course management, progress tracking, video streaming and assessments.',
    tags: ['Courses', 'Progress', 'Video', 'Assessments'],
    hue: 'from-violet-200/50',
  },
  {
    index: '04',
    title: 'Social & Analytics Dashboards',
    text: 'Data-rich dashboards for social performance tracking, reporting and third-party API integrations.',
    tags: ['Data Viz', 'Reports', 'API Integration', 'Live Stats'],
    hue: 'from-amber-200/50',
  },
  {
    index: '05',
    title: 'Real Estate Portals',
    text: 'Property platforms with advanced search, virtual tours, agent profiles and lead management.',
    tags: ['Search', 'Virtual Tours', 'Agents', 'Leads'],
    hue: 'from-emerald-200/50',
  },
  {
    index: '06',
    title: 'Restaurant POS Systems',
    text: 'Point-of-sale solutions with order flow, kitchen display, payments and customer analytics.',
    tags: ['Orders', 'Kitchen Display', 'Payments', 'Insights'],
    hue: 'from-rose-200/50',
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    level: 90,
    items: ['HTML, CSS, JavaScript', 'React.js, Vue.js, Next.js', 'Tailwind CSS', 'Responsive & accessible UI'],
  },
  {
    title: 'Backend',
    level: 85,
    items: ['Node.js, PHP', 'Laravel', 'REST & GraphQL APIs', 'Authentication & security'],
  },
  {
    title: 'Data',
    level: 80,
    items: ['MySQL, PostgreSQL, MongoDB', 'Schema design', 'Query optimization', 'Data migration'],
  },
  {
    title: 'Delivery',
    level: 85,
    items: ['Team leadership', 'Project planning', 'Collaboration', 'Content creation'],
  },
]

export const tools = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Laravel', 'PHP', 'Vue.js', 'Tailwind CSS',
  'PostgreSQL', 'MySQL', 'MongoDB', 'GraphQL', 'Redux', 'Docker', 'AWS', 'Firebase',
  'WebSocket', 'Jest', 'Git', 'Figma',
]

export type Experience = {
  period: string
  role: string
  org: string
  location: string
  href?: string
  linkedin?: string
  current?: boolean
  text: string
  highlights: string[]
  stack: string[]
}

export const experience: Experience[] = [
  {
    period: '2026 — Present',
    role: 'Founder & CEO',
    org: 'Zarox Solutions',
    location: 'Remote · Worldwide',
    href: profile.companyUrl,
    current: true,
    text: 'Founded and lead a software studio building websites, SaaS platforms, mobile apps and AI chatbots for growing businesses.',
    highlights: [
      'Own strategy, client partnerships, scoping and delivery',
      'Lead design and engineering — and still ship production code weekly',
      'Launched products including Talkgen, Rivalups, SagScreen and Letting World',
    ],
    stack: ['Next.js', 'React Native', 'Node.js', 'Laravel', 'AI / LLMs', 'AWS'],
  },
  {
    period: '2024 — 2026',
    role: 'Full Stack Web & App Developer',
    org: 'Saglinks',
    location: 'Islamabad, Pakistan',
    href: 'https://saglinks.com',
    linkedin: 'https://www.linkedin.com/company/saglinks',
    text: 'Core engineer at a custom software company serving international clients across SaaS, e-commerce, fintech and e-learning.',
    highlights: [
      'Built full-stack web platforms and cross-platform mobile apps end-to-end',
      'Designed and optimized REST APIs and databases for performance at scale',
      'Delivered modern, responsive UIs from Figma to production',
    ],
    stack: ['Laravel', 'Node.js', 'React', 'Next.js', 'MySQL', 'Flutter'],
  },
  {
    period: 'Alongside',
    role: 'Freelance Engineer',
    org: 'Independent',
    location: 'Remote',
    text: 'Delivered e-commerce, LMS, finance and media platforms end-to-end for clients in multiple countries.',
    highlights: ['20+ clients worldwide with a 5.0 average rating'],
    stack: ['React', 'Vue.js', 'PHP', 'PostgreSQL'],
  },
]

export const processSteps = [
  { step: 'Discover', text: 'Goals, users and constraints mapped into a clear scope and roadmap.' },
  { step: 'Design', text: 'Architecture, data model and interface designed before a line of production code.' },
  { step: 'Build', text: 'Iterative delivery with weekly demos, code review and automated tests.' },
  { step: 'Launch & scale', text: 'Deployment, monitoring and performance tuning — then continuous improvement.' },
]

export const values = [
  {
    title: 'Passion-driven development',
    text: 'Every project gets full commitment — treated as a craft, not a ticket.',
  },
  {
    title: 'Results-oriented',
    text: 'Focused on tangible business outcomes and measurable success.',
  },
  {
    title: 'Client-centric',
    text: 'Transparent communication, regular updates and shared decisions.',
  },
  {
    title: 'Innovation & problem solving',
    text: 'Creative, modern solutions for complex challenges.',
  },
]

export type Review = {
  name: string
  comment: string
  date: string // YYYY-MM
  project: string
}

export const reviews: Review[] = [
  {
    name: 'Catherine',
    comment:
      'Our platform combines paid social growth with a task-based earning system and wallet payouts, complex on paper, but Zarox turned it into something simple for users. The website and the Android app work together seamlessly, orders are tracked properly and support is quick to respond. They genuinely care about the product, not just the deadline.',
    date: '2024-09',
    project: 'Social Growth Platform + App (RivalUps)',
  },
  {
    name: 'Tony',
    comment:
      'Working with Zaid on my interview preparation website was a fantastic experience. He built clean, responsive pages, integrated quizzes, and added a content management system that made everything easy to update. Highly professional and always quick to respond.',
    date: '2024-10',
    project: 'Interview Preparation Website',
  },
  {
    name: 'Daniel',
    comment:
      'Zaid designed a beautiful and modern website for my beauty salon. The booking system, service showcase, and elegant UI helped us get more clients instantly. His creativity and technical skills truly shine in this project!',
    date: '2024-11',
    project: 'Beauty Salon Website',
  },
  {
    name: 'Aqib Javaid',
    comment:
      'We needed a website for our software agency that makes enterprise clients take us seriously, modern design, clear service pages and fast performance. Zarox delivered a site that looks expensive and loads instantly. It positions our brand exactly the way we wanted and has already helped us win new clients.',
    date: '2025-01',
    project: 'Software Agency Website (SAGLINKS)',
  },
  {
    name: 'John',
    comment:
      'Zaid built a video-sharing platform for us similar to TikTok, and the results were outstanding. The video upload system, feed algorithm, and smooth animations worked flawlessly. This was a highly technical project, and he delivered it with perfection.',
    date: '2025-03',
    project: 'Short-Form Video Platform',
  },
  {
    name: 'Amna Mazhar',
    comment:
      'Zarox built three complete hospital management projects for my final year, modules for patients, doctors, appointments, billing and reports. Everything was well structured, properly documented and explained clearly so I could present and defend them confidently. They treated a student project with the same care as a real product.',
    date: '2025-07',
    project: 'Hospital Management (Final Year)',
  },
  {
    name: 'Maryam',
    comment:
      'The finance management system Zaid built for me has completely streamlined our processes. From expense tracking to automated reports and analytics, everything works perfectly. His understanding of business workflows is truly impressive.',
    date: '2025-09',
    project: 'Finance Management System',
  },
  {
    name: 'Denham',
    comment:
      'We came to Zarox with a clear idea, an AI receptionist that answers every call, books appointments and plugs into our calendar, but no idea how to build it. They took the concept from Figma to a working product in weeks. The attention to detail is unreal: fast load times, a dashboard that actually makes sense, and they kept us posted at every step. Our clients now never miss a call, and TALKGEN practically sells itself.',
    date: '2025-11',
    project: 'AI Receptionist SaaS (TALKGEN)',
  },
  {
    name: 'Bigdawg',
    comment:
      'We run a platform where creators buy followers, views and engagement, and the hardest part was making wallet payments, order tracking and automatic delivery bulletproof. Zarox understood the business logic quickly and built exactly what we needed, a clean dashboard, fast checkout, reliable delivery. Communication was clear throughout and the final product exceeded our expectations.',
    date: '2025-12',
    project: 'Social Growth Platform (TrendFuelHQ)',
  },
  {
    name: 'Wanbie',
    comment:
      'I needed a full digital store, gift cards, game top-ups, subscriptions, in both Arabic and English, plus an Android app to go with it. Zarox delivered the website and the app together, and both look premium. Orders, payments and delivery all work smoothly, and whenever I had a question the team replied fast. Highly recommended.',
    date: '2026-02',
    project: 'Digital Store + Android App (Wanbai)',
  },
  {
    name: 'Mehmood Hussain',
    comment:
      'I wanted a proper online store for pet food, treats and pharmacy products, something that feels trustworthy and is easy for customers to order from. Zarox built Pet Verse beautifully, with a smooth checkout and WhatsApp ordering that our customers love. Orders started coming in within days of launch. Great team, great result.',
    date: '2026-05',
    project: 'Pet Store E-Commerce (Pet Verse)',
  },
  {
    name: 'Husnain Khalid',
    comment:
      'I have worked with Zarox on many freelance projects, mobile apps, websites and most recently an e-commerce store for a client. Every project is delivered on time, communication is excellent and the quality keeps getting better. They handle everything from planning to deployment, which lets me focus on my clients instead of the technical side.',
    date: '2026-08',
    project: 'Mobile Apps & E-Commerce',
  },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
// Deterministic formatting (no timezone drift between server and client)
export function formatMonth(yyyyMm: string) {
  const [y, m] = yyyyMm.split('-')
  return `${MONTHS[Number(m) - 1]} ${y}`
}

/* ------------------------------------------------------------- Projects */

export type Project = {
  slug: string
  name: string
  url: string
  domain: string
  category: string
  summary: string
  tags: string[]
  image: string // desktop screenshot in /public/projects
  mobile?: string // mobile screenshot → shown in a phone frame
  hasApp?: boolean // native mobile app shipped
  accent: string // brand-ish colour for glow
}

export const projects: Project[] = [
  {
    slug: 'talkgen',
    name: 'Talkgen',
    url: 'https://talkgen.net',
    domain: 'talkgen.net',
    category: 'AI SaaS',
    summary: '24/7 AI receptionist that answers calls, books appointments and confirms bookings — even after hours.',
    tags: ['AI Voice', 'SaaS', 'Booking', 'Google Auth'],
    image: '/projects/talkgen.jpg',
    accent: '#7C3AED',
  },
  {
    slug: 'rivalups',
    name: 'Rivalups',
    url: 'https://rivalups.com',
    domain: 'rivalups.com',
    category: 'Social Growth Platform · Web + App',
    summary: 'Buy real followers, likes and views across TikTok, Instagram and YouTube — or earn coins completing social tasks and cash out.',
    tags: ['Marketplace', 'Wallet', 'Task Engine', 'Mobile App'],
    image: '/projects/rivalups.jpg',
    mobile: '/projects/rivalups-m.jpg',
    hasApp: true,
    accent: '#84CC16',
  },
  {
    slug: 'zarox',
    name: 'Zarox Solutions',
    url: 'https://zaroxsolutions.com',
    domain: 'zaroxsolutions.com',
    category: 'Company Website',
    summary: 'My software studio — websites, mobile apps, AI chatbots and custom software for growing businesses.',
    tags: ['Next.js', 'Brand', 'Lead Gen', 'AI Chatbot'],
    image: '/projects/zarox.jpg',
    accent: '#2563EB',
  },
  {
    slug: 'sagscreen',
    name: 'SagScreen',
    url: 'https://sagscreen.com',
    domain: 'sagscreen.com',
    category: 'Digital Signage SaaS',
    summary: 'Push menus, offers and schedules to every screen in a venue — existing TVs become managed signage in minutes.',
    tags: ['SaaS', 'Realtime', 'Scheduling', 'Multi-location'],
    image: '/projects/sagscreen.jpg',
    accent: '#10B981',
  },
  {
    slug: 'lettingworld',
    name: 'Letting World',
    url: 'https://lettingworld.com',
    domain: 'lettingworld.com',
    category: 'PropTech · Web + App',
    summary: 'The letting app for UK landlords — properties, tenants, agreements, repairs and certificates with smart reminders.',
    tags: ['PropTech', 'Documents', 'Reminders', 'Mobile App'],
    image: '/projects/lettingworld.jpg',
    mobile: '/projects/lettingworld-m.jpg',
    hasApp: true,
    accent: '#3B82F6',
  },
  {
    slug: '11done',
    name: '11 Done',
    url: 'https://11done.co.uk',
    domain: '11done.co.uk',
    category: 'Home Services Booking · Web + App',
    summary: 'Book Gas Safe & NICEIC engineers across the UK — boiler service, EICR, plumbing, electrical, cleaning and landlord certificates with fixed prices and same-day availability.',
    tags: ['Booking', 'Payments', 'Certificates', 'Mobile App'],
    image: '/projects/11done.jpg',
    mobile: '/projects/11done-m.jpg',
    hasApp: true,
    accent: '#2563EB',
  },
  {
    slug: 'yestrades',
    name: 'YesTrades',
    url: 'https://yestrades.co.uk',
    domain: 'yestrades.co.uk',
    category: 'Trades Booking · Web + App',
    summary: 'Family-run trades platform for Edinburgh & West Lothian — book plumbers, electricians and Gas Safe engineers, from quick repairs to full renovations.',
    tags: ['Booking', 'Local Trades', 'Quotes', 'Mobile App'],
    image: '/projects/yestrades.jpg',
    mobile: '/projects/yestrades-m.jpg',
    hasApp: true,
    accent: '#16A34A',
  },
  {
    slug: 'emergencyangel',
    name: 'Emergency Angel',
    url: 'https://emergencyangel.co.uk',
    domain: 'emergencyangel.co.uk',
    category: 'Emergency Trades · Web + App',
    summary: '24/7 emergency platform connecting UK homes with plumbers, electricians and heating engineers — request a callback with live availability and pricing.',
    tags: ['24/7 Callback', 'Dispatch', 'Realtime', 'Mobile App'],
    image: '/projects/emergencyangel.jpg',
    mobile: '/projects/emergencyangel-m.jpg',
    hasApp: true,
    accent: '#F59E0B',
  },
  {
    slug: 'trendfuel',
    name: 'TrendFuelHQ',
    url: 'https://trendfuelhq.tech',
    domain: 'trendfuelhq.tech',
    category: 'Creator Tools & Services',
    summary: 'Free creator tools, social media services and virtual numbers — automatic delivery and automatic refunds.',
    tags: ['E-commerce', 'Automation', 'Payments', 'Refunds'],
    image: '/projects/trendfuel.jpg',
    accent: '#F97316',
  },
  {
    slug: 'wanbai',
    name: 'Wanbai Stoer',
    url: 'https://wanbai-stoer.com',
    domain: 'wanbai-stoer.com',
    category: 'Digital Store · Web + App',
    summary: 'Arabic-first digital store for subscriptions, gift cards, game top-ups and e-payments with instant delivery.',
    tags: ['RTL / Arabic', 'E-commerce', 'Instant Delivery', 'Mobile App'],
    image: '/projects/wanbai.jpg',
    mobile: '/projects/wanbai-m.jpg',
    hasApp: true,
    accent: '#E11D48',
  },
  {
    slug: 'petverse',
    name: 'PetVerse',
    url: 'https://petverse.pk',
    domain: 'petverse.pk',
    category: 'E-commerce',
    summary: 'Pakistan’s pet supplies store — categories, brands, pharmacy and nationwide delivery with WhatsApp support.',
    tags: ['E-commerce', 'Catalog', 'Checkout', 'WhatsApp'],
    image: '/projects/petverse.jpg',
    accent: '#16A34A',
  },
  {
    slug: 'zeme',
    name: 'ZEME Enterprises',
    url: 'https://zemeenterprises.com',
    domain: 'zemeenterprises.com',
    category: 'Manufacturing & Export',
    summary: 'Corporate site for a premium apparel manufacturer and exporter — product catalogue and quote requests.',
    tags: ['Corporate', 'Catalog', 'Lead Gen', 'SEO'],
    image: '/projects/zemeen.jpg',
    accent: '#06B6D4',
  },
]

export const academicProjects = [
  {
    name: 'Hospital Management System',
    text: 'Patients, appointments, doctors, billing and records in one role-based system.',
    tags: ['Final Year Project', 'Role-based access', 'Billing'],
  },
  {
    name: 'POS & Billing System',
    text: 'Point-of-sale with product inventory, invoices, receipts and sales reports.',
    tags: ['Inventory', 'Invoicing', 'Reports'],
  },
  {
    name: 'AI Chatbot',
    text: 'Conversational assistant powered by large language models with context-aware replies.',
    tags: ['AI / LLM', 'NLP', 'Chat UI'],
  },
]
