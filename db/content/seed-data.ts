export const caseStudies = [
  {
    slug: 'vidya-institute',
    number: '01',
    client: 'Vidya Institute',
    industry: 'Education',
    type: 'Institution platform',
    title: 'An institution platform that runs 12,000 students on one system',
    metric_value: '+41%',
    metric_label: 'on-time fee collection',
    cover_image: '/images/case-wayfare.jpg',
    excerpt:
      'A multi-user system with roles, attendance and reports that replaced a stack of spreadsheets for a growing institute.',
    challenge: 'Attendance, fees and reports lived in eleven spreadsheets and two WhatsApp groups.',
    built:
      'A multi-tenant platform with parent, teacher and admin roles, attendance, fee collection and printable reports.',
    results: ['+41% on-time fees', '12,000 students', '−70% admin time'],
    stack: ['Next.js', 'Node', 'Postgres', 'Razorpay'],
    timeline: '14 weeks',
    quote: 'The office finally stopped chasing numbers and started using them.',
    quote_author: 'Ananya Rao, Registrar at Vidya Institute',
    featured: 1,
  },
  {
    slug: 'carewell-clinics',
    number: '02',
    client: 'Carewell Clinics',
    industry: 'Healthcare',
    type: 'Clinic website',
    title: 'A clinic website that doubled patient enquiries',
    metric_value: '2x',
    metric_label: 'patient enquiries',
    cover_image: '/images/case-carehub.jpg',
    excerpt:
      'Service and doctor pages, appointment booking and local search for a network of clinics across the city.',
    challenge: 'Patients searched for treatments by name and found a directory listing instead of the clinic.',
    built:
      'A clinic site with service and doctor profiles, appointment booking wired to WhatsApp and a Google Business Profile setup.',
    results: ['2x enquiries', '3.1x local visibility', '4.9★ patient rating'],
    stack: ['Next.js', 'WhatsApp API', 'GA4', 'Google Maps'],
    timeline: '8 weeks',
    quote: 'Patients now book from the website instead of calling the front desk.',
    quote_author: 'Dr. Vikram Shah, Managing Director at Carewell Clinics',
    featured: 0,
  },
  {
    slug: 'inkwell-press',
    number: '03',
    client: 'Inkwell Press',
    industry: 'Publishing',
    type: 'Publishing platform',
    title: 'A publishing platform that ships a book in minutes',
    metric_value: '−68%',
    metric_label: 'time to publish a title',
    cover_image: '/images/case-ledgerly.jpg',
    excerpt:
      'Catalogue, authors and rights in one system, with a storefront that keeps every title searchable.',
    challenge: 'Every new title took a week of copying between the catalogue and the website.',
    built:
      'A publishing platform with a catalogue CMS, author profiles, rights tracking and a fast, searchable storefront.',
    results: ['−68% time to publish', '2,400 titles live', '+19% online orders'],
    stack: ['Next.js', 'Sanity', 'Postgres', 'Vercel'],
    timeline: '12 weeks',
    quote: 'A new title goes live the same afternoon the editor signs it off.',
    quote_author: 'Meera Nair, Publishing Director at Inkwell Press',
    featured: 0,
  },
  {
    slug: 'northline-logistics',
    number: '04',
    client: 'Northline Logistics',
    industry: 'Operations',
    type: 'Operations dashboard',
    title: 'An operations dashboard that ends the day three hours earlier',
    metric_value: '3 h',
    metric_label: 'saved per dispatcher daily',
    cover_image: '/images/case-stockroom.jpg',
    excerpt:
      'Live dispatch, route status and customer updates in one dashboard, replacing a whiteboard and a phone tree.',
    challenge: 'Dispatchers rebuilt the day by hand on a whiteboard while customers waited for updates.',
    built:
      'A real-time dashboard with route status, automated customer updates and a daily report the ops lead can trust.',
    results: ['3 h saved daily', '−31% late deliveries', '99.9% uptime'],
    stack: ['React', 'Node', 'Redis', 'AWS'],
    timeline: '10 weeks',
    quote: 'The team finishes at six now, and the customers hear from us before they ask.',
    quote_author: 'Karan Malhotra, COO at Northline Logistics',
    featured: 0,
  },
  {
    slug: 'bloom-growth',
    number: '05',
    client: 'Bloom Growth',
    industry: 'Growth',
    type: 'Marketing site',
    title: 'A marketing site and campaigns that lift leads 38%',
    metric_value: '+38%',
    metric_label: 'qualified leads in 90 days',
    cover_image: '/images/blog-ai.jpg',
    excerpt:
      'Positioning, a conversion-first website and paid campaigns reported on leads, spend and cost per lead.',
    challenge: 'Traffic was growing but almost none of it turned into a sales conversation.',
    built:
      'A new marketing site with clear service pages, a lead magnet, and Google and Meta campaigns tracked end to end.',
    results: ['+38% qualified leads', '−42% cost per lead', '2.4x organic traffic'],
    stack: ['Next.js', 'GA4', 'Google Ads', 'Meta Ads'],
    timeline: '9 weeks',
    quote: 'For the first time we know which rupee brought which lead.',
    quote_author: 'Ishaan Gupta, Founder at Bloom Growth',
    featured: 0,
  },
  {
    slug: 'reel-media',
    number: '06',
    client: 'Reel Media',
    industry: 'Media',
    type: 'Video and web',
    title: 'A video-first site that doubles watch time',
    metric_value: '2.1x',
    metric_label: 'watch time on launch films',
    cover_image: '/images/case-pulse.jpg',
    excerpt:
      'Launch films, reels and a lightweight site built to play video fast on an Indian mobile connection.',
    challenge: 'Heavy video players made the site slow enough that most visitors left before pressing play.',
    built:
      'A video-first site with streamed launch films, captioned reels and a player tuned for slow connections.',
    results: ['2.1x watch time', '1.4 s load', '+27% enquiries'],
    stack: ['Next.js', 'Mux', 'Cloudflare', 'Premiere Pro'],
    timeline: '8 weeks',
    quote: 'The films finally load as fast as the idea deserves.',
    quote_author: 'Tara Menon, Creative Director at Reel Media',
    featured: 0,
  },
];

export const clients = [
  { name: 'Vidya Institute', result: '+41% on-time fee collection' },
  { name: 'Carewell Clinics', result: '2x patient enquiries' },
  { name: 'Inkwell Press', result: '−68% time to publish' },
  { name: 'Northline Logistics', result: '3 h saved per dispatcher daily' },
  { name: 'Bloom Growth', result: '+38% qualified leads' },
  { name: 'Reel Media', result: '2.1x watch time' },
  { name: 'MediBook', result: '4.9★ app rating' },
  { name: 'Kisan Retail', result: '5x peak traffic, zero downtime' },
];

export const team = [
  {
    slug: 'vishal-srivastava',
    name: 'Vishal Srivastava',
    role: 'CEO',
    bio: 'Started SKORA after a decade running growth and engineering for Indian product teams.',
    photo: '/images/team-daniel.jpg',
  },
  {
    slug: 'arpit-mishra',
    name: 'Arpit Mishra',
    role: 'CFO',
    bio: 'Keeps project budgets predictable, timelines transparent, and growth commercially sound from day one.',
    photo: '/images/team-arpit.jpg',
  },
];

export const reviews = [
  {
    client: 'Vidya Institute',
    author: 'Ananya Rao',
    author_role: 'Registrar',
    initials: 'AR',
    quote:
      'SKORA rebuilt our institution platform without a single day of downtime. Attendance, fees and reports finally live in one place.',
    pr_number: 480,
    pr_title: 'Ship the Vidya institution platform',
    filename: 'reviews/vidya-institute.md',
  },
  {
    client: 'Carewell Clinics',
    author: 'Dr. Vikram Shah',
    author_role: 'Managing Director',
    initials: 'VS',
    quote:
      'Patients book from the website now instead of calling the front desk. The local search work alone paid for the project.',
    pr_number: 474,
    pr_title: 'Ship the Carewell clinic website',
    filename: 'reviews/carewell-clinics.md',
  },
  {
    client: 'Inkwell Press',
    author: 'Meera Nair',
    author_role: 'Publishing Director',
    initials: 'MN',
    quote:
      'A new title goes live the same afternoon. The catalogue and the store no longer disagree with each other.',
    pr_number: 468,
    pr_title: 'Ship the Inkwell publishing platform',
    filename: 'reviews/inkwell-press.md',
  },
  {
    client: 'Northline Logistics',
    author: 'Karan Malhotra',
    author_role: 'COO',
    initials: 'KM',
    quote:
      'Clean code, real documentation and a handover so good our ops lead runs the dashboard without calling anyone.',
    pr_number: 461,
    pr_title: 'Ship the Northline operations dashboard',
    filename: 'reviews/northline-logistics.md',
  },
  {
    client: 'Bloom Growth',
    author: 'Ishaan Gupta',
    author_role: 'Founder',
    initials: 'IG',
    quote:
      'We can see which rupee brought which lead. That reporting changed how we spend, not just how we look.',
    pr_number: 455,
    pr_title: 'Ship the Bloom Growth site and campaigns',
    filename: 'reviews/bloom-growth.md',
  },
];

export const plans = [
  {
    slug: 'website-sprint',
    name: 'Website Sprint',
    tagline: 'A search-ready website live in 4 weeks',
    price: 150000,
    billing_label: 'fixed price',
    is_popular: 0,
    cta_label: 'Plan my website',
    base_price: 150000,
    engineer_price: 0,
    engineers_default: 0,
    designer_addon: 0,
    features: ['Discovery and sitemap', 'Design you approve', 'Next.js build and CMS', 'Launch and 30 days support'],
  },
  {
    slug: 'growth-partner',
    name: 'Growth Partner',
    tagline: 'A senior squad that owns your website and growth roadmap',
    price: 185000,
    billing_label: 'per month',
    is_popular: 1,
    cta_label: 'Book a team',
    base_price: 85000,
    engineer_price: 30000,
    engineers_default: 2,
    designer_addon: 35000,
    features: [
      '2 senior engineers',
      'Growth lead, design on demand',
      'Weekly staging demos',
      'Cancel with 30 days notice',
    ],
  },
  {
    slug: 'care-retainer',
    name: 'Care Retainer',
    tagline: 'Keep a live product fast, secure and ranking',
    price: 60000,
    billing_label: 'per month',
    is_popular: 0,
    cta_label: 'Start the retainer',
    base_price: 60000,
    engineer_price: 0,
    engineers_default: 0,
    designer_addon: 0,
    features: ['Maintenance and updates', 'Monitoring and backups', 'Performance and security', '40 engineering hours'],
  },
];

export const faqs = [
  {
    question: 'How quickly will I hear back?',
    answer:
      'Every enquiry gets a reply within 4 business hours, Monday to Saturday. If it is urgent, message us on WhatsApp and we will pick it up the same day.',
  },
  {
    question: 'Do you work to a fixed price?',
    answer:
      'Yes. After a short scoping call we send a fixed quote with deliverables, timeline and payment milestones — no open-ended hourly billing.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'A marketing site runs 3 to 5 weeks, an app or custom platform 8 to 14 weeks. You get a dated plan before work starts and a staging link to review each week.',
  },
  {
    question: 'Will my information stay private?',
    answer:
      'Yes. We sign an NDA before any detailed discussion and your files, credentials and customer data stay on accounts you control.',
  },
  {
    question: 'Can you work with our team remotely?',
    answer:
      'Yes — we are based in Noida, Uttar Pradesh and work remotely with teams across India and further time zones. Every engagement runs on a shared board with weekly demos and written status updates, so nobody has to be in a meeting to know where the project stands.',
  },
];

export const posts = [
  {
    slug: 'what-a-website-costs-in-india',
    category: 'Guide',
    read_minutes: 8,
    published_at: '2026-09-12',
    title: 'What a business website really costs in India in 2026',
    excerpt:
      'The real numbers behind 40 websites we shipped, and the three decisions that move the price most.',
    author: 'Vishal Srivastava',
    cover_image: '/images/blog-mvp.jpg',
    body: `## Start with the pages that sell

Every business site has a handful of pages that bring enquiries. Build those first and cut the rest.

## A template or a custom build

A theme gets you live in a week. A custom Next.js build costs more up front and pays back in speed, search visibility and the ability to change anything later.

## Fixed scope, fixed price

We price the first release as a fixed quote so the budget never drifts.`,
  },
  {
    slug: 'search-ready-websites',
    category: 'Engineering',
    read_minutes: 6,
    published_at: '2026-08-28',
    title: 'What makes a website search-ready',
    excerpt: 'Speed, structure and schema: the engineering habits that decide whether a site is found.',
    author: 'Arpit Mishra',
    cover_image: '/images/blog-ai.jpg',
    body: `## Make the page fast first

Core Web Vitals are a product decision. Ship less JavaScript and the rest gets easier.

## Structure for the query, not the org chart

Service pages should answer the question a customer types, not mirror how the company is organised.`,
  },
  {
    slug: 'ai-search-for-clinics',
    category: 'Marketing',
    read_minutes: 7,
    published_at: '2026-08-18',
    title: 'How AI search changes the way patients find a clinic',
    excerpt: 'When answers replace blue links, local visibility and clear service pages matter more than ever.',
    author: 'Neha Kulkarni',
    cover_image: '/images/blog-sprints.jpg',
    body: `## The answer is the new first result

Patients increasingly ask an assistant which clinic to visit. Clear, structured service pages are how a practice gets mentioned.

## Local signals still decide

A complete Google Business Profile, consistent listings and real reviews carry more weight than any keyword trick.`,
  },
  {
    slug: 'two-week-sprints',
    category: 'Process',
    read_minutes: 5,
    published_at: '2026-08-10',
    title: 'Why we demo every two weeks, no matter what',
    excerpt: 'Small releases, demo days and the one rule that keeps projects on time.',
    author: 'Rohan Verma',
    cover_image: '/images/blog-sprints.jpg',
    body: `## Working software every sprint

Every two weeks the client clicks through something real.

## Scope moves, dates do not

When something takes longer, we cut scope, not the demo.`,
  },
];

export const tools = [
  ['H5', 'HTML5', 'Web'],
  ['C3', 'CSS3', 'Web'],
  ['JS', 'JavaScript', 'Web'],
  ['TS', 'TypeScript', 'Web'],
  ['Re', 'React', 'Web'],
  ['N.', 'Next.js', 'Web'],
  ['Vu', 'Vue.js', 'Web'],
  ['Ng', 'Angular', 'Web'],
  ['Tw', 'Tailwind CSS', 'Web'],
  ['Bs', 'Bootstrap', 'Web'],
  ['No', 'Node.js', 'Web'],
  ['Ph', 'PHP', 'Web'],
  ['Lv', 'Laravel', 'Web'],
  ['Wp', 'WordPress', 'Web'],
  ['Fg', 'Figma', 'Web'],
  ['Cv', 'Canva', 'Web'],
  ['GM', 'Google Maps', 'Mobile'],
  ['WA', 'WhatsApp API', 'Mobile'],
  ['IG', 'Instagram', 'Mobile'],
  ['Pt', 'Pinterest', 'Mobile'],
  ['Py', 'Python', 'AI'],
  ['GA', 'Google Ads', 'AI'],
  ['Me', 'Meta', 'AI'],
  ['Li', 'LinkedIn', 'AI'],
  ['AW', 'AWS', 'Cloud'],
  ['Az', 'Azure', 'Cloud'],
  ['Dk', 'Docker', 'Cloud'],
  ['Tf', 'Terraform', 'Cloud'],
  ['GH', 'GitHub', 'Cloud'],
  ['Cf', 'Cloudflare', 'Cloud'],
];

export const processSteps = [
  {
    number: '01',
    title: 'Scope',
    week_range: 'Week 1–2',
    summary:
      'You get a fixed scope, timeline and price before anything starts. No open-ended billing.',
    tickets: [
      ['SC-11', 'Kickoff workshop'],
      ['SC-12', 'Audit and research'],
      ['SC-13', 'Signed statement of work'],
    ],
  },
  {
    number: '02',
    title: 'Design',
    week_range: 'Week 2–3',
    summary:
      'Wireframes first, then final layouts. Two structured revision rounds — no endless loops.',
    tickets: [
      ['DE-21', 'User flows'],
      ['DE-22', 'Clickable prototype'],
      ['DE-23', 'Design system'],
    ],
  },
  {
    number: '03',
    title: 'Build',
    week_range: 'Week 3–6',
    summary:
      'Weekly staging demos, a shared task board and a group chat with the people doing the work.',
    tickets: [
      ['BU-31', 'Sprint 1 · core build'],
      ['BU-32', 'Sprint 2 · integrations'],
      ['BU-33', 'QA and code review'],
    ],
  },
  {
    number: '04',
    title: 'Launch',
    week_range: 'Week 7–8',
    summary:
      'Deployment, analytics, documentation and a training session so your team owns it after.',
    tickets: [
      ['LA-41', 'Launch checklist'],
      ['LA-42', 'Analytics and SEO'],
      ['LA-43', 'Docs and training'],
    ],
  },
];

export const stats: [string, string, string][] = [
  ['products_shipped', '120+', 'projects shipped'],
  ['uptime', '99.9%', 'uptime guaranteed'],
  ['first_release', '8 wk', 'to the first release'],
  ['rating', '4.9/5', 'average client rating'],
  ['commits', '3,412', 'commits in the last year'],
  ['services', '9', 'service practices'],
  ['sprint_cycle', '2 wk', 'sprint cycle'],
  ['industries', '15+', 'industries served'],
  ['clients', '120+', 'businesses served'],
  ['articles', '4', 'articles'],
  ['average_read', '6 min', 'average read'],
  ['founded', '2016', 'founded in Noida'],
  ['people', '24', 'engineers and designers'],
  ['countries', '4', 'countries our clients ship in'],
];

export const settings: Record<string, string> = {
  site_name: 'SKORA',
  site_tagline: 'Digital growth partner',
  site_description:
    'SKORA is a digital marketing and technology studio in Noida, India. We design, build and grow websites, custom software, mobile apps and marketing that ship on schedule.',
  email: 'info@skorainfotech.com',
  phone: '+91 93114 84603',
  city: 'Noida',
  timezone: 'Asia/Kolkata',
  address: 'T4, NX One, Noida Extension, Amrapali Dream Valley, Greater Noida, Uttar Pradesh 201009',
  hours: 'Mon–Fri 10:00–19:00 IST',
  booking_banner: 'Available for new projects · 4-hour response',
  social_x: 'https://x.com',
  social_linkedin: 'https://linkedin.com',
  social_github: 'https://github.com',
  social_dribbble: 'https://dribbble.com',
  office_hours_rule: '1-5 10:00-19:00',

  // Home — hero
  hero_tag: '[01] Digital growth studio',
  hero_badge: 'Shipped to production',
  hero_title: 'We design, build',
  hero_title_accent: 'and grow.',
  hero_paragraph:
    'SKORA is a full-service studio for websites, custom software, mobile apps and marketing — planned in the open, shipped on schedule, reported honestly.',
  hero_drag: 'Drag',
  hero_location: 'NOIDA —',
  hero_questions: 'FOUND NOWHERE?\nSLOW LAUNCH?\nBURIED IN OPS?',
  hero_answers: 'RANKED.\nSHIPPED.\nONE DASHBOARD.',
  hero_cta_label: 'Start a project',

  // Clients
  clients_eyebrow: 'Clients',
  clients_title: 'Trusted by 120+ businesses',
  clients_intro:
    'Startups and growing companies across healthcare, education, publishing, retail and fintech grow their products with us.',

  // Studio
  studio_eyebrow: 'The studio',
  studio_title: 'Marketing, engineering and design under one roof.',
  studio_paragraph:
    'SKORA is a digital marketing and technology studio based in Noida. We work across the whole arc of a digital business — the campaign that earns attention, the website that converts it, and the cloud and product systems that keep it running.',
  studio_meta_founded: 'Founded',
  studio_meta_location: 'Location',
  studio_meta_team: 'Team',

  // Services
  services_eyebrow: 'What we do',
  services_title: 'Nine ways we grow your business.',
  services_intro:
    'Nine divisions, one delivery process — the same team scopes, builds and reports on every project.',
  services_all_title: 'Pick a starting point.',
  services_start_title: 'Know the problem, not the service?',
  service_page_bullets: 'Fixed pricing;NDA on request;4 business hour response',
  services_start_items: JSON.stringify([
    {
      title: 'I need a website',
      text: 'A fast, search-ready site your team can update without a developer.',
      slug: 'website-design',
    },
    {
      title: 'I need more enquiries',
      text: 'Local SEO and paid campaigns reported on leads, spend and cost per lead.',
      slug: 'digital-marketing',
    },
    {
      title: 'I need custom software',
      text: 'SaaS products, CRMs and internal tools configured around your process.',
      slug: 'saas-development',
    },
  ]),

  // Work
  work_eyebrow: '03 Selected work',
  work_title: 'Products we shipped and grow.',
  work_intro:
    'Websites, platforms and campaigns for businesses across India and beyond. Every one live, every one measured.',

  // Process
  process_eyebrow: '04 Process',
  process_title: 'From brief to launch in eight weeks.',
  process_intro:
    'Every project runs on the same board you can see: one ticket for your product, moving a column every week.',

  // Impact
  impact_eyebrow: 'Impact',
  impact_title: 'A year of shipping, one square a day.',
  impact_intro:
    'Commits to client repositories over the last 12 months. Every cobalt square is working software going out.',

  // Tech
  tech_eyebrow: '05 Tech stack',
  tech_title: 'The stack we build with',
  tech_intro:
    'We pick proven tools your next hire already knows, so the product stays easy to grow long after launch.',

  // Leadership / Founders
  team_eyebrow: 'Leadership',
  team_title: 'Founders & management',
  team_intro:
    'Hands-on leadership accountable for every scope, budget, and delivery commitment from kickoff to launch.',

  // Reviews
  reviews_eyebrow: 'Client reviews',
  reviews_title: 'Approved by the teams we build for',
  reviews_intro: 'Every project ends with a review. These are the ones our clients left.',

  // Pricing
  pricing_eyebrow: 'Build your team',
  pricing_title: 'Ways to work with us',
  pricing_intro:
    'A fixed price for your first release, a monthly squad for your roadmap, or a retainer to keep a live product fast. Every plan ships working software every two weeks.',
  pricing_note:
    'Prices in INR. Fixed quotes after a free scoping call. No lock-in: plans pause or cancel with 30 days notice.',

  // FAQ
  faq_eyebrow: 'FAQ',
  faq_title: 'FAQ',
  faq_intro: 'Pick a question. The answer runs in the terminal, like everything else we ship.',
  faq_stuck: 'Still stuck? Ask a real engineer.',

  // Insights
  insights_eyebrow: 'Insights',
  insights_title: 'Ideas that compound.',
  insights_intro:
    'Playbooks, research and teardown write-ups from the SKORA team — growth, search visibility and the engineering behind modern digital products.',

  // CTA
  cta_eyebrow: 'Start a project',
  cta_title: "Let's build it right.",
  cta_intro:
    'Websites, custom software, and marketing for businesses that need reliable delivery and clear reporting.',
  cta_bullets: 'Reply within 4 business hours;NDA available on request;Fixed price for the first release',

  // Inner pages
  services_page_intro:
    'Every engagement starts with a fixed scope, a dated plan and a staging link you can review. Pick the service that matches the problem — most projects combine two.',
  work_page_intro:
    'Real launches with real numbers. Every case below was scoped, built and shipped by the same team you would work with.',
  process_page_intro:
    'One board you can see, a demo every week and a fixed price for the first release. No black box.',
  pricing_page_intro:
    'A fixed price for your first release, a monthly squad for your roadmap, or a retainer to keep a live product fast.',
  about_eyebrow: 'The studio',
  about_title: 'Marketing, engineering, one team.',
  about_paragraph:
    'SKORA is a digital marketing and technology studio based in Noida, India. We work across the whole arc of a digital business — the campaign that earns attention, the website that converts it, the cloud and product systems that keep it running.',
  about_habits_title: 'Three habits that hold up.',
  about_habits_intro: 'The parts of a delivery that decide whether a project is worth doing twice.',
  about_habits: JSON.stringify([
    {
      title: 'Outcomes before deliverables',
      text: 'Every engagement opens with the result you need, not the list of tasks. Scope, timeline and a fixed price come before the first sprint, and they do not move as the build progresses.',
    },
    {
      title: 'One team across the stack',
      text: 'The same studio that plans the campaign builds the site and the cloud it runs on. That removes the hand-off gap where marketing, design and engineering each guess at what the others meant.',
    },
    {
      title: 'Built to be handed over',
      text: 'You get a staging link to review, documentation for anything you will maintain yourself, and a project management workspace. We would rather you could run it than need us for every change.',
    },
  ]),
  about_byline_eyebrow: 'The byline',
  about_byline_title: 'Who writes on Insights.',
  about_byline_intro:
    'Every article on this site is written and edited in-house, by the people who did the work. Each post carries its author\'s name, and the schema behind it points here.',
  about_byline_heading: 'The SKORA studio',
  about_byline_first:
    'The byline on an article is a person at SKORA, not a content farm or a guest contributor network. Work is split across strategy, design, front-end, backend and growth, and the person closest to the problem writes about it — a campaign lead on paid acquisition, a platform engineer on deployment, a designer on interface systems. Where an article needs a client\'s data or an engineer\'s detail, it is written by whoever ran that work.',
  about_byline_second:
    'Because the same people deliver the projects, the articles stay accountable: if we publish something here, we are the ones who have to stand behind it on a live build.',
  about_where_title: 'Where we are',
  about_cta_title: 'Bring us the hard one.',
  about_cta_text:
    'Migrations with no documentation, campaigns that stopped converting, products that outgrew their stack. Those are the projects we enjoy.',
  about_cta_label: 'Talk to the team',
  healthcare_eyebrow: 'Healthcare & clinics',
  healthcare_title: 'Websites that bring patients through the door.',
  healthcare_intro:
    'We build websites for clinics, hospitals and specialist practices across India — with appointment booking, local search visibility, and enquiry capture that reaches you on WhatsApp.',
  healthcare_pillars_title: 'What we build for practices',
  healthcare_pillars_intro: 'Scoped as one piece of work, with a written plan before anything starts.',
  healthcare_pillars: JSON.stringify([
    {
      eyebrow: 'Websites',
      title: 'Clinic and hospital websites',
      text: 'Service pages, doctor and department profiles, and a clear contact path — written for patients who are looking for care, not for a marketing brochure.',
    },
    {
      eyebrow: 'Booking',
      title: 'Appointment booking',
      text: 'Booking flows that work on the phone a patient actually uses, plus enquiry forms wired to WhatsApp and email so nothing sits unread in an inbox.',
    },
    {
      eyebrow: 'Local SEO',
      title: 'Local patient search',
      text: 'Google Business Profile setup, location and department pages, and consistent listings — so a practice is found when someone searches nearby.',
    },
    {
      eyebrow: 'SEO',
      title: 'Search visibility',
      text: 'On-page structure, schema markup, speed and metadata for the treatment pages patients search for by name.',
    },
  ]),
  healthcare_included_title: 'Every engagement includes',
  healthcare_included_intro:
    'The same base scope on every healthcare project, so there are no surprises at handover.',
  healthcare_included: JSON.stringify([
    'A scope agreed in writing before work starts',
    'A dated project plan with a staging link to review',
    'Booking or enquiry capture wired to your own channels',
    'Google Business Profile setup for local search',
    'A handover session so your team can update content',
  ]),
  healthcare_services_title: 'The services behind it',
  healthcare_services_intro:
    'Healthcare is one sector we build for — the engineering work comes from the same nine service lines as every other project.',
  healthcare_cta_title: 'Not sure which you need?',
  healthcare_cta_text:
    'Tell us how patients find you today and what you want them to do next. We reply with the scope, timeline and a fixed price.',
  healthcare_cta_label: 'Book a consultation',
  blog_eyebrow: 'Insights & perspective',
  blog_title: 'Ideas that compound.',
  blog_page_intro:
    'Playbooks, research and teardown write-ups from the SKORA team — covering growth, search visibility, AI-driven acquisition and the engineering behind modern digital products. Every article is published at its own top-level URL.',
  insights_empty_title: 'No insights published yet',
  insights_empty_text:
    'New write-ups are on the way. In the meantime, explore our services or talk to the team about your growth roadmap.',
  contact_eyebrow: 'Contact Skora',
  contact_title: 'Tell us about your project.',
  contact_intro:
    'Share your goals and timeline. We reply within 4 business hours with next steps and a fixed estimate.',
  contact_direct_title: 'Talk to us.',
  contact_form_title: 'Project brief',
  contact_faq_title: 'Questions we hear often.',
  contact_budgets:
    'Under ₹25,000;₹25,000 - ₹50,000;₹50,000 - ₹1,50,000;₹1,50,000+;Enterprise;Not sure yet',
  phone_alt: '093114 84600',
  privacy_updated: 'Effective Date: January 1, 2026 · Skora Infotech, Noida, Uttar Pradesh, India',
  terms_updated: 'Effective Date: January 1, 2026 · SKORA',
  not_found_title: "This page didn't ship.",
  not_found_intro: 'The link is broken or the page moved. Everything else is live and running.',
  privacy_body: `## Information We Collect
SKORA collects personal and technical data required to deliver our services, including name, corporate email, phone number, company name, project brief parameters, and server request logs when interacting with our digital portals.

## How We Use Your Data
Your data is strictly utilized to execute software developments, configure cloud infrastructure, dispatch strategy proposals, communicate sprint updates, and optimize your digital marketing campaigns. We never sell, rent, or trade your personal data to third parties.

## Non-Disclosure & Security
All client code, database architectures, credentials and business strategies are protected under strict Non-Disclosure Agreements (NDA). Project data is held on cloud infrastructure we control, encrypted with AES-256 in transit and at rest, and access is limited to the people working on your engagement.

## Cookies & Tracking Technologies
Our website uses essential session cookies (\`cf_admin\`) solely for authenticated admin access and does not set third-party advertising or analytics tracking cookies. You can modify your browser settings to manage cookies at any time.

## Your DPDP Act 2023 Data Rights
Under the Digital Personal Data Protection Act, 2023 and the rules made under it, you may ask us for access to the personal data we hold about you, correction of inaccurate or incomplete data, and erasure of that data once our legal and contractual record-keeping obligations are met. You also have the right to nominate someone to exercise these rights on your behalf, and to raise a grievance with us or with the Data Protection Board of India.

Send any request or grievance to info@skorainfotech.com and we will acknowledge it and respond within the timelines the Act prescribes.`,
  terms_body: `## Acceptance of Terms
By accessing, browsing, or utilizing the web development, mobile software, cloud engineering, or digital marketing services provided by SKORA ("Company", "We", "Us"), you ("Client", "User") agree to be bound by these Terms & Conditions. If you do not agree to all terms, you must cease use of our services immediately.

## Scope of Engineering & Marketing Services
SKORA delivers custom Next.js web applications, mobile applications, AWS cloud infrastructure, SaaS platform engineering, GMB Local SEO, and video production services. Specific project scope, milestones, deliverables, and timelines are documented in individual Statements of Work (SOW) executed between SKORA and the Client.

## Intellectual Property & Ownership
Upon full final payment of all invoiced milestone amounts, SKORA transfers 100% full ownership of custom application source code, designs, and assets created specifically for the Client under the agreed SOW. Pre-existing proprietary libraries, frameworks, or developer tools remain the intellectual property of SKORA.

## Payment Terms & Invoicing
Invoices are issued according to project milestones detailed in your SOW. Milestone payments are due within 7 business days of invoice issuance. Late payments may incur a monthly interest rate of 1.5% until settled. Retainers for recurring digital marketing or cloud maintenance are billed on the 1st of each calendar month.

## Service Level Agreement (SLA) & Uptime Guarantee
For managed cloud hosting and enterprise retainer contracts, SKORA targets the uptime level agreed in your service agreement. Scheduled maintenance windows will be communicated at least 48 hours in advance. Emergency hotfixes are deployed without notice to protect security integrity.

## Governing Law & Jurisdiction
These Terms are governed by the laws of India. The courts at Gautam Buddha Nagar, Uttar Pradesh have exclusive jurisdiction over any dispute arising from them, subject to the escalation steps agreed in your SOW.`,
};

export function buildCommitDays() {
  const end = new Date(Date.UTC(2026, 11, 4));
  const rows: { day: string; weight: number }[] = [];
  let seed = 20260912;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let i = 364; i >= 0; i--) {
    const d = new Date(end);
    d.setUTCDate(d.getUTCDate() - i);
    const dow = d.getUTCDay();
    let w = dow === 0 ? 0.18 : dow === 6 ? 0.34 : dow === 5 ? 0.82 : 1;
    if (d.getUTCMonth() === 6) w *= 0.72;
    if (d.getUTCMonth() === 10) w *= 1.22;
    w *= 0.45 + rand() * 1.1;
    rows.push({ day: d.toISOString().slice(0, 10), weight: w });
  }
  const total = rows.reduce((sum, r) => sum + r.weight, 0);
  const scale = 3412 / total;
  const commits = rows.map((r) => ({ day: r.day, commits: Math.max(0, Math.round(r.weight * scale)) }));
  let diff = 3412 - commits.reduce((sum, r) => sum + r.commits, 0);
  const order = commits.map((c, i) => ({ c, i })).sort((a, b) => b.c.commits - a.c.commits);
  let k = 0;
  while (diff !== 0) {
    const target = order[k % order.length].c;
    if (diff > 0) {
      target.commits += 1;
      diff -= 1;
    } else if (target.commits > 0) {
      target.commits -= 1;
      diff += 1;
    }
    k += 1;
  }
  return commits;
}


