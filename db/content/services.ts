// Service content transcribed from skorainfotech.com/services/*
// Card copy, detail headlines, scopes, deliverables and CTAs live here so the
// pages stay copy-driven and the seed has a single source of truth.

export type ServiceFeature = { title: string; description: string; meta: string };

export type ServiceSeed = {
  slug: string;
  number: string;
  title: string;
  card_title: string;
  headline: string;
  summary: string;
  description: string;
  scope_title: string;
  scope_intro: string;
  features: ServiceFeature[];
  tech: string[];
  included: string[];
  cta_title: string;
  cta_text: string;
  cta_label: string;
};

export const services: ServiceSeed[] = [
  {
    slug: 'website-design',
    number: '01',
    title: 'Website design and development',
    card_title: 'Website Design & Engineering',
    headline: 'Websites that load fast and turn visits into enquiries',
    summary: 'Bespoke Next.js, sub-second page speed & high-conversion UI.',
    description:
      'We design and build Next.js websites with clear structure, on-page SEO, and content your team can update without developer help.',
    scope_title: 'What is included in a website project',
    scope_intro: 'Design, development, and launch handled as one scope with staging links you can review.',
    features: [
      {
        title: 'Design based on your content',
        description:
          'Wireframes and final layouts built around your services, pricing, and contact flow — not filler sections.',
        meta: '2 design rounds',
      },
      {
        title: 'Next.js development',
        description:
          'React and TypeScript codebase with reusable components, forms, and schema markup for search.',
        meta: '95+ Lighthouse target',
      },
      {
        title: 'Speed and SEO setup',
        description:
          'Image optimization, caching, sitemap, metadata, and analytics so you can measure enquiries.',
        meta: 'Core Web Vitals',
      },
      {
        title: 'Launch and handover',
        description:
          'Domain, SSL, deployment, and a walkthrough video so your team can publish updates.',
        meta: 'Training included',
      },
    ],
    tech: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Framer Motion',
      'GSAP',
      'Vercel',
      'GA4',
    ],
    included: [
      'Sitemap and wireframes approved before design',
      'Responsive website with CMS-ready content areas',
      'Contact forms with email and WhatsApp notifications',
      'On-page SEO: titles, descriptions, and schema',
      'Speed optimization and launch checklist',
      'Handover video and 30 days of launch support',
    ],
    cta_title: 'Need a new website or a rebuild?',
    cta_text: 'Share your current site and goals. We reply with scope, timeline, and fixed pricing.',
    cta_label: 'Request website estimate',
  },
  {
    slug: 'digital-marketing',
    number: '02',
    title: 'Digital marketing and SEO',
    card_title: 'Digital Marketing & Local SEO',
    headline: 'Marketing focused on enquiries, calls, and sales',
    summary: 'Local SEO, Meta and Google ads, and content that brings enquiries.',
    description:
      'Local SEO, Google and Meta ads, and content reporting tied to leads — not vanity metrics. You see spend, leads, and cost per lead.',
    scope_title: 'What is included in marketing and SEO',
    scope_intro: 'Monthly plan, execution, and a report you can read in five minutes.',
    features: [
      {
        title: 'Local SEO and Google profile',
        description:
          'Profile setup, categories, reviews process, and location pages for searches near you.',
        meta: 'Monthly local report',
      },
      {
        title: 'Google and Meta ads',
        description:
          'Campaign structure, negatives, and landing pages with conversion tracking from day one.',
        meta: 'ROAS tracking',
      },
      {
        title: 'Content and social',
        description:
          'Practical posts and short videos explaining your services, published on a shared calendar.',
        meta: 'Shared calendar',
      },
      {
        title: 'Lead tracking',
        description:
          'GA4, pixels, and call/WhatsApp tracking so every enquiry is attributed to a channel.',
        meta: 'Full attribution',
      },
    ],
    tech: [
      'Google Ads',
      'Meta Ads',
      'Google Business Profile',
      'GA4',
      'Search Console',
      'Tag Manager',
      'WhatsApp API',
      'Looker Studio',
    ],
    included: [
      'Account audit and measurement setup',
      'Keyword and audience plan',
      'Ad campaigns with budgets and negatives',
      'Content calendar with designs and captions',
      'Monthly report: spend, leads, cost per lead',
      'Lead alerts on email and WhatsApp',
    ],
    cta_title: 'Want steadier enquiries?',
    cta_text: 'Tell us your services and monthly budget. We suggest channels and expected lead volume.',
    cta_label: 'Request marketing plan',
  },
  {
    slug: 'branding',
    number: '03',
    title: 'Branding and identity',
    card_title: 'Branding & Visual Identity',
    headline: 'A clear visual identity for your business',
    summary: 'Logo design, positioning & corporate visual style guides.',
    description:
      'Logo, colors, typography, and usage rules documented in a brand guide your designers and vendors can follow.',
    scope_title: 'What is included in a branding project',
    scope_intro: 'Four working files and one guide your team can apply without us.',
    features: [
      {
        title: 'Logo and variations',
        description:
          'Primary logo, monochrome version, and favicon with spacing and minimum-size rules.',
        meta: '3 concepts',
      },
      {
        title: 'Color and typography',
        description:
          'Palette with usage ratios and a type system for headings, body, and captions.',
        meta: 'Usage guide',
      },
      {
        title: 'Templates',
        description:
          'Letterhead, invoice header, social templates, and presentation cover you can edit.',
        meta: 'Ready files',
      },
      {
        title: 'Brand guide',
        description:
          'One PDF with do and do-not rules, file formats, and handover of source files.',
        meta: '1 PDF + sources',
      },
    ],
    tech: [
      'Figma',
      'Illustrator',
      'Photoshop',
      'Canva templates',
      'Google Fonts',
      'SVG',
      'PDF guide',
      'Notion handover',
    ],
    included: [
      'Logo concepts with two revision rounds',
      'Final logo pack in SVG, PNG, and PDF',
      'Color palette and typography sheet',
      'Social and document templates',
      'Brand usage guide',
      'Full source file handover',
    ],
    cta_title: 'Need a consistent brand?',
    cta_text: 'Share your business name and references you like. We propose direction before final design.',
    cta_label: 'Request branding estimate',
  },
  {
    slug: 'video-production',
    number: '04',
    title: 'Video production',
    card_title: 'Video Production & Reels',
    headline: 'Videos that explain your work clearly',
    summary: 'Commercial product videos, Instagram reels & executive intros.',
    description:
      'Short product explainers, testimonials, and social videos with scripting, shooting guidance, and editing handled end to end.',
    scope_title: 'What is included in video production',
    scope_intro: 'Script to delivery — one team handles the shoot, the edit, and the platform cuts.',
    features: [
      {
        title: 'Explainer and product videos',
        description:
          'Script, storyboard, and edit for 60 to 120 second videos that show process and pricing.',
        meta: 'Script included',
      },
      {
        title: 'Testimonials',
        description:
          'Interview questions, remote or on-site direction, subtitles, and short cut-downs.',
        meta: 'Subtitles included',
      },
      {
        title: 'Short-form social videos',
        description:
          'Vertical videos for Instagram and YouTube Shorts with hooks, captions, and covers.',
        meta: 'Monthly packs',
      },
      {
        title: 'Editing and delivery',
        description:
          'Color correction, sound leveling, and exports sized for each platform.',
        meta: 'Platform exports',
      },
    ],
    tech: [
      'Premiere Pro',
      'After Effects',
      'DaVinci Resolve',
      'Audition',
      'YouTube',
      'Instagram Reels',
      'SRT captions',
      'Drive delivery',
    ],
    included: [
      'Script and shot list approved before filming',
      'Edited master video plus platform cut-downs',
      'Subtitles and thumbnail images',
      'Raw footage archive link',
      'Publishing checklist',
      'Two revision rounds per video',
    ],
    cta_title: 'Have a video in mind?',
    cta_text: 'Describe the topic and where it will be used. We send script outline and pricing.',
    cta_label: 'Request video estimate',
  },
  {
    slug: 'mobile-development',
    number: '05',
    title: 'Mobile app development',
    card_title: 'Mobile App Development',
    headline: 'iOS and Android apps your team can maintain',
    summary: 'Native iOS & Android applications built for scale.',
    description:
      'Cross-platform apps with login, data sync, and push notifications, tested on real devices and published to both stores.',
    scope_title: 'What is included in app development',
    scope_intro: 'One codebase, two stores, and a release process your team can run.',
    features: [
      {
        title: 'Product scope and screens',
        description:
          'User flows, screen list, and API needs agreed before coding starts.',
        meta: 'Fixed scope doc',
      },
      {
        title: 'Cross-platform build',
        description:
          'One codebase for iOS and Android with native performance for common flows.',
        meta: 'React Native',
      },
      {
        title: 'Backend and sync',
        description:
          'Authentication, database, file uploads, and offline handling where needed.',
        meta: 'API + database',
      },
      {
        title: 'Testing and release',
        description:
          'Test builds every sprint, store listings, and rollout plan with rollback steps.',
        meta: 'Store release',
      },
    ],
    tech: [
      'React Native',
      'TypeScript',
      'Node.js',
      'MongoDB',
      'Firebase',
      'Push notifications',
      'TestFlight',
      'Play Console',
    ],
    included: [
      'Screen flows and API contract',
      'iOS and Android test builds each sprint',
      'Admin panel for content and users',
      'Store listings with screenshots',
      'Crash reporting and analytics setup',
      '90 days of post-launch bug fixes',
    ],
    cta_title: 'Have an app idea?',
    cta_text: 'Share the main screens and users. We reply with build phases and cost.',
    cta_label: 'Request app estimate',
  },
  {
    slug: 'cloud-services',
    number: '06',
    title: 'Cloud and DevOps',
    card_title: 'Cloud Services & DevOps',
    headline: 'Reliable cloud setup with monitoring and backups',
    summary: 'AWS/Azure migrations, monitoring, backups & CI/CD pipelines.',
    description:
      'AWS and Azure configuration, deployments, and documentation with alerts, backups, and cost notes your team can follow.',
    scope_title: 'What is included in cloud and DevOps',
    scope_intro: 'Accounts, pipelines, alerts, and backups — documented so your team can run them.',
    features: [
      {
        title: 'Setup and migration',
        description:
          'Accounts, networks, databases, and cutover plan with downtime window agreed in advance.',
        meta: 'Cutover plan',
      },
      {
        title: 'CI/CD pipelines',
        description:
          'Preview, staging, and production deploys with checks before release.',
        meta: '3 environments',
      },
      {
        title: 'Monitoring and alerts',
        description:
          'Uptime checks, error alerts, and log retention with on-call routing.',
        meta: 'Alert runbook',
      },
      {
        title: 'Backups and costs',
        description:
          'Scheduled backups with restore test, plus monthly cost review and cleanup.',
        meta: 'Restore tested',
      },
    ],
    tech: [
      'AWS',
      'Azure',
      'Docker',
      'GitHub Actions',
      'Nginx',
      'MongoDB',
      'Redis',
      'Grafana',
    ],
    included: [
      'Architecture diagram and access list',
      'Staging and production environments',
      'Deployment pipeline with checks',
      'Monitoring dashboard and alert rules',
      'Backup schedule with restore test',
      'Handover document and cost notes',
    ],
    cta_title: 'Is your setup hard to maintain?',
    cta_text: 'Share your current stack. We audit it and suggest fixes in priority order.',
    cta_label: 'Request infrastructure audit',
  },
  {
    slug: 'saas-development',
    number: '07',
    title: 'SaaS development',
    card_title: 'SaaS Platform Development',
    headline: 'Multi-user software with billing and roles',
    summary: 'Multi-tenant cloud SaaS & automated recurring billing.',
    description:
      'Tenants, subscriptions, and team permissions built as one system with admin controls and data exports from the start.',
    scope_title: 'What is included in a SaaS build',
    scope_intro: 'Tenants, billing, workflows, and admin tooling designed as one product.',
    features: [
      {
        title: 'Tenants and roles',
        description:
          'Organizations, invites, and role-based access with audit logs for sensitive actions.',
        meta: 'RBAC + audit',
      },
      {
        title: 'Billing and plans',
        description:
          'Subscription plans, invoices, trials, and dunning emails connected to your gateway.',
        meta: 'Stripe/Razorpay',
      },
      {
        title: 'Core workflows',
        description:
          'Your main entities, lists, filters, and approvals designed around daily use.',
        meta: 'Weekly demos',
      },
      {
        title: 'Admin and data',
        description:
          'Support tooling, feature flags, exports, and usage metrics for your team.',
        meta: 'Admin panel',
      },
    ],
    tech: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'MongoDB',
      'Stripe',
      'Razorpay',
      'Redis',
      'Docker',
    ],
    included: [
      'Product scope with user stories',
      'Working staging build every sprint',
      'Billing with invoices and trials',
      'Roles, invites, and audit logs',
      'Admin panel and data exports',
      'Launch checklist and documentation',
    ],
    cta_title: 'Building a SaaS product?',
    cta_text: 'Share your users and pricing model. We map build phases and what can wait.',
    cta_label: 'Request SaaS estimate',
  },
  {
    slug: 'crm',
    number: '08',
    title: 'CRM development',
    card_title: 'Custom CRM & Automations',
    headline: 'A CRM that matches how your team sells',
    summary: 'Lead pipeline sync & automated WhatsApp triggers.',
    description:
      'Leads, follow-ups, and WhatsApp updates organized around your pipeline, with imports from spreadsheets and old tools.',
    scope_title: 'What is included in a custom CRM',
    scope_intro: 'Your pipeline, your stages, and follow-ups that fire without anyone remembering.',
    features: [
      {
        title: 'Pipeline and stages',
        description:
          'Custom stages, lost reasons, and assignment rules based on your current process.',
        meta: 'Process mapped',
      },
      {
        title: 'Follow-ups and reminders',
        description:
          'Tasks, overdue alerts, and daily lists so no lead waits more than a day.',
        meta: 'Daily lists',
      },
      {
        title: 'WhatsApp and email updates',
        description:
          'Templates and triggers for new leads, follow-ups, and payment reminders.',
        meta: 'Templates included',
      },
      {
        title: 'Reports',
        description:
          'Source-wise leads, stage conversion, and team activity in one weekly view.',
        meta: 'Weekly report',
      },
    ],
    tech: [
      'Next.js',
      'Node.js',
      'MongoDB',
      'WhatsApp API',
      'Email SMTP',
      'CSV import',
      'Role access',
      'Exports',
    ],
    included: [
      'Pipeline mapped to your stages',
      'Lead import from sheets or old CRM',
      'Follow-up tasks and reminders',
      'WhatsApp and email templates',
      'Team activity and conversion reports',
      'Training session and user guide',
    ],
    cta_title: 'Losing track of follow-ups?',
    cta_text: 'Describe your lead sources and team size. We suggest pipeline and automation.',
    cta_label: 'Request CRM estimate',
  },
  {
    slug: 'pms',
    number: '09',
    title: 'Project management systems',
    card_title: 'Project Management Systems',
    headline: 'Track work, deadlines, and approvals in one place',
    summary: 'Agile task workflows, Gantt charts & client approval portals.',
    description:
      'Tasks, milestones, timesheets, and client approvals configured for your delivery process, with roles for managers and clients.',
    scope_title: 'What is included in a project system',
    scope_intro: 'Plans, time, and approvals in one workspace your clients can open.',
    features: [
      {
        title: 'Projects and tasks',
        description:
          'Templates, priorities, dependencies, and file attachments your team will actually use.',
        meta: 'Templates included',
      },
      {
        title: 'Timelines',
        description:
          'Milestones and Gantt-style views with baseline dates and delay highlights.',
        meta: 'Milestone view',
      },
      {
        title: 'Timesheets and workload',
        description:
          'Simple time entries tied to tasks with weekly capacity views for managers.',
        meta: 'Weekly capacity',
      },
      {
        title: 'Client approvals',
        description:
          'Share links for deliverables with approve-or-request-changes flow and history.',
        meta: 'Approval log',
      },
    ],
    tech: [
      'Next.js',
      'Node.js',
      'MongoDB',
      'Gantt charts',
      'File storage',
      'Email alerts',
      'Role access',
      'Exports',
    ],
    included: [
      'Project and task templates',
      'Milestone timeline with dependencies',
      'Timesheet and workload views',
      'Client approval portal',
      'Notification rules for deadlines',
      'Training and admin guide',
    ],
    cta_title: 'Projects slipping on dates?',
    cta_text: 'Tell us how you track work today. We configure a system around it.',
    cta_label: 'Request PMS estimate',
  },
];
