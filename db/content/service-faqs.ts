export type ServiceFaqItem = {
  question: string;
  answer: string;
  tags: string[];
};

export const SERVICE_FAQS: Record<string, ServiceFaqItem[]> = {
  'website-design': [
    {
      question: 'How long does it take to design and launch a website?',
      answer:
        'Most marketing websites go live in three to five weeks. We lock the sitemap and copy direction in week one, review staging links together in week two and three, and spend the final week testing speed, forms, and SEO before launch.',
      tags: ['3–5 weeks', 'Staging links', 'Fixed timeline', 'Launch support'],
    },
    {
      question: 'Will our team be able to edit pages without calling a developer?',
      answer:
        'Yes. We wire every page to clean CMS fields or an admin dashboard so your team can update headlines, case studies, team bios, and blog posts directly, plus we record a short walkthrough video at handover.',
      tags: ['CMS ready', 'No-code edits', 'Admin panel', 'Video guide'],
    },
    {
      question: 'Can you rebuild our existing site without losing Google rankings?',
      answer:
        'We audit all your ranking URLs before touching anything, map clean 301 redirects for any changed slugs, carry over metadata and schema markup, and verify Search Console indexing right after go-live.',
      tags: ['301 redirects', 'On-page SEO', 'Schema markup', 'Search Console'],
    },
    {
      question: 'Do we need to have all the copy and photos ready first?',
      answer:
        'Not at all. A rough outline or a 20-minute call is enough to start. We help structure the messaging around what your buyers actually ask, and point out exactly which photos or screenshots are worth capturing.',
      tags: ['Copy structure', 'Wireframes', 'Guided intake', 'Real assets'],
    },
    {
      question: 'Who owns the code, domain, and hosting once the site ships?',
      answer:
        'You do, 100 percent. Everything sits in your GitHub, Vercel or cloud account, and domain registrar. There is no lock-in or monthly retainer required just to keep the site online.',
      tags: ['Full ownership', 'Your Git repo', 'Zero lock-in', '30-day support'],
    },
  ],
  'digital-marketing': [
    {
      question: 'How soon do campaigns start bringing real enquiries?',
      answer:
        'Google and Meta ads usually generate initial calls and form leads within the first one to two weeks once tracking is live. Local SEO and organic content compound over sixty to ninety days as rankings settle.',
      tags: ['1–2 weeks ads', '60–90 days SEO', 'Lead tracking', 'Fast setup'],
    },
    {
      question: 'How do we know our ad budget is not being wasted on junk clicks?',
      answer:
        'We build tight keyword lists with negative keywords from day one, route clicks to focused landing pages instead of a generic homepage, and track actual phone calls, WhatsApp taps, and qualified forms.',
      tags: ['Negative keywords', 'Landing pages', 'Call tracking', 'Qualified leads'],
    },
    {
      question: 'Do ad budgets go through you or directly to Google and Meta?',
      answer:
        'Directly to Google and Meta on your own card or billing profile. You always see every rupee spent on media separately from our management fee, with full account ownership.',
      tags: ['Direct billing', 'Full transparency', 'Your ad account', 'Clear fee'],
    },
    {
      question: 'What does your monthly marketing report actually look like?',
      answer:
        'One plain summary you can read in five minutes: total spend, leads by channel, cost per enquiry, what we paused, and what we are testing next month. No 30-page PDF padded with impressions.',
      tags: ['5-min read', 'Cost per lead', 'GA4 + Looker', 'Clear actions'],
    },
    {
      question: 'Can you help fix our Google Business Profile and local reviews too?',
      answer:
        'Yes. We clean up your categories, service areas, photos, and Q&A, and set up a simple post-visit review link your staff can send on WhatsApp so steady local reviews build naturally.',
      tags: ['Google Profile', 'Local packs', 'Review flow', 'Map rankings'],
    },
  ],
  branding: [
    {
      question: 'What do we actually receive at the end of a branding project?',
      answer:
        'You get the full logo suite in SVG, PNG, and PDF formats, a color and typography spec, editable templates for proposals and social posts, and a single brand guide PDF anyone on your team can follow.',
      tags: ['SVG + PNG + PDF', 'Brand guide', 'Editable templates', 'Source files'],
    },
    {
      question: 'How many logo directions do you show before we decide?',
      answer:
        'We start with three distinct visual directions tested in real mockups like your website header, invoice, and social avatar, then refine the chosen direction across two focused revision rounds.',
      tags: ['3 concepts', 'Real mockups', '2 revision rounds', 'Clean handover'],
    },
    {
      question: 'Can you refresh our look without throwing away our existing recognition?',
      answer:
        'Yes. If customers already recognize your name or core color, we keep what works and tighten typography, spacing, contrast, and digital assets so everything feels consistent across web and print.',
      tags: ['Brand refresh', 'Type system', 'Color ratios', 'Digital first'],
    },
    {
      question: 'Will our team be able to make social posts and decks without hiring a designer every week?',
      answer:
        'That is the main goal. We package reusable templates in Figma or Canva locked to your fonts and palette so your team can produce clean announcements and decks in minutes.',
      tags: ['Figma / Canva', 'Deck covers', 'Social kits', 'Self-serve'],
    },
    {
      question: 'How long does a full identity project take?',
      answer:
        'Usually two to four weeks from kickoff to final files, depending on how many print and digital templates you need.',
      tags: ['2–4 weeks', 'Fixed scope', 'Fast sign-off', 'Notion handover'],
    },
  ],
  'video-production': [
    {
      question: 'Do we have to write the script ourselves before reaching out?',
      answer:
        'No. Just tell us who the video is for and what you want them to do after watching. We draft the script, talking points, and shot list for your approval before anyone hits record.',
      tags: ['Scriptwriting', 'Shot list', 'Talking points', 'Zero guesswork'],
    },
    {
      question: 'Can you work with footage shot remotely or in our office?',
      answer:
        'Yes. For founders or teams outside NCR, we share a simple framing, mic, and lighting checklist, direct the shoot live on a video call, and handle all editing, color, and sound here.',
      tags: ['Remote direction', 'On-site NCR', 'Color & sound', 'Clean framing'],
    },
    {
      question: 'What video formats do you deliver at the end?',
      answer:
        'You receive a horizontal 16:9 master for your website and YouTube, vertical 9:16 cuts for Reels and Shorts, burned-in captions plus SRT files, and clean thumbnail stills.',
      tags: ['16:9 master', '9:16 Reels', 'SRT captions', 'Thumbnails'],
    },
    {
      question: 'How do revision rounds work on edits?',
      answer:
        'We share time-stamped review links so you can leave exact notes right on the frame. Every video includes two full edit and music/caption revision rounds.',
      tags: ['Frame notes', '2 edit rounds', 'Music & SFX', 'Raw archive'],
    },
    {
      question: 'Can we book monthly packs for ongoing Reels and product clips?',
      answer:
        'Yes. Many clients batch one half-day shoot a month and get eight to twelve edited short videos ready to schedule across Instagram, LinkedIn, and YouTube Shorts.',
      tags: ['Monthly packs', 'Batch shoots', 'LinkedIn + IG', 'Steady output'],
    },
  ],
  'mobile-development': [
    {
      question: 'Do you build separate apps for iOS and Android or one shared codebase?',
      answer:
        'We build with React Native and TypeScript so one clean codebase ships natively to both the App Store and Play Store, cutting build and maintenance costs nearly in half.',
      tags: ['React Native', 'iOS + Android', 'Shared codebase', 'Native feel'],
    },
    {
      question: 'Do you handle App Store and Google Play submissions too?',
      answer:
        'Yes. We set up your developer accounts, prepare store screenshots and privacy disclosures, run TestFlight and closed-track QA builds, and manage store review until both apps are live.',
      tags: ['App Store', 'Play Console', 'TestFlight', 'Store review'],
    },
    {
      question: 'Can the mobile app connect to our existing website backend or database?',
      answer:
        'Yes. We either integrate cleanly with your existing REST or GraphQL APIs or build the backend, authentication, push notifications, and admin panel alongside the app.',
      tags: ['API sync', 'Push alerts', 'Offline cache', 'Admin panel'],
    },
    {
      question: 'How often will we see working builds on our own phones?',
      answer:
        'Every one to two weeks. Instead of waiting until month three, you install real test builds via TestFlight and Play testing on your own devices each sprint.',
      tags: ['Weekly builds', 'Real devices', 'Sprint demos', 'No surprises'],
    },
    {
      question: 'What happens if a bug shows up after launch?',
      answer:
        'Every mobile build includes 90 days of post-launch bug fixes, crash monitoring via Sentry or Firebase, and clear documentation so your internal team can take over smoothly.',
      tags: ['90-day warranty', 'Crash alerts', 'Analytics', 'Clean handover'],
    },
  ],
  'cloud-services': [
    {
      question: 'Will migrating to a new cloud setup cause downtime for our users?',
      answer:
        'We plan cutovers with database replication, pre-warmed environments, and DNS TTL adjustments during off-peak hours so most migrations finish with zero or under-a-minute downtime.',
      tags: ['Zero downtime', 'Cutover plan', 'Rollback ready', 'Off-peak sync'],
    },
    {
      question: 'Which cloud providers do you work with?',
      answer:
        'Primarily AWS, Azure, DigitalOcean, and Vercel, using Docker and GitHub Actions so your deployments stay portable and easy for any DevOps engineer to read.',
      tags: ['AWS + Azure', 'Docker', 'GitHub Actions', 'Portable stack'],
    },
    {
      question: 'Can you help lower our monthly cloud bill without hurting speed?',
      answer:
        'Yes. We audit idle instances, oversized databases, uncached media traffic, and log retention rules, usually trimming 20 to 40 percent off monthly bills in the first audit.',
      tags: ['Cost audit', 'Right-sizing', 'CDN caching', '20–40% savings'],
    },
    {
      question: 'How do backups and alerts work once everything is set up?',
      answer:
        'We automate daily encrypted snapshots with an actual test restore before handover, and wire uptime and error alerts to Slack, email, or WhatsApp with a clear runbook.',
      tags: ['Tested restores', 'Uptime alerts', 'Error logs', 'On-call runbook'],
    },
    {
      question: 'Do we keep root control of our cloud accounts?',
      answer:
        'Always. Everything runs inside your own AWS or Azure organization under least-privilege IAM roles, never in an agency-owned sub-account.',
      tags: ['Your AWS account', 'IAM security', 'Full access', 'Architecture docs'],
    },
  ],
  'saas-development': [
    {
      question: 'How do you keep different customer accounts cleanly isolated?',
      answer:
        'We design strict tenant boundaries at the database and API layer from day one, paired with role-based permissions, invite flows, and audit logs for sensitive actions.',
      tags: ['Multi-tenant', 'RBAC roles', 'Audit logs', 'Data isolation'],
    },
    {
      question: 'Can you integrate Stripe, Razorpay, or custom invoice billing?',
      answer:
        'Yes. We build plan upgrades, seat counts, trial expirations, GST-ready invoices, webhooks, and failed-payment retry flows using Stripe or Razorpay.',
      tags: ['Stripe + Razorpay', 'GST invoices', 'Trials & seats', 'Webhook sync'],
    },
    {
      question: 'Should we build every feature for v1 or launch a focused MVP first?',
      answer:
        'Launch focused. Before writing code, we split your roadmap into what paying users actually need on day one versus what can ship in week six, saving months of wasted engineering.',
      tags: ['Focused MVP', 'Weekly staging', 'Scope discipline', 'Fast launch'],
    },
    {
      question: 'Will we get an internal admin panel to manage customers and support?',
      answer:
        'Yes. Every SaaS build includes an operator dashboard for inspecting accounts, toggling feature flags, issuing manual extensions, and exporting usage data.',
      tags: ['Admin tooling', 'Feature flags', 'CSV exports', 'Usage metrics'],
    },
    {
      question: 'How fast can a v1 SaaS product go from kickoff to beta users?',
      answer:
        'Most v1 platforms reach closed beta in six to ten weeks with weekly staging deploys you can test with real customers along the way.',
      tags: ['6–10 weeks', 'Weekly demos', 'TypeScript stack', 'Full repo'],
    },
  ],
  crm: [
    {
      question: 'Why build a custom CRM instead of buying HubSpot or Zoho?',
      answer:
        'Off-the-shelf CRMs get expensive per seat fast and force your sales team into 40 fields they never fill. A custom CRM mirrors your exact stages, cuts seat fees, and automates the follow-ups your team actually uses.',
      tags: ['Zero seat fees', 'Custom stages', 'Fast UI', 'Built to fit'],
    },
    {
      question: 'Can it send WhatsApp and email updates automatically?',
      answer:
        'Yes. When a lead arrives or moves stages, approved WhatsApp and email templates can fire right away, and overdue follow-ups ping the assigned rep each morning.',
      tags: ['WhatsApp API', 'Email triggers', 'Daily reminders', 'Zero missed leads'],
    },
    {
      question: 'Can you import our old leads from Excel, Google Sheets, or an older CRM?',
      answer:
        'Yes. We clean duplicates, map custom columns, and migrate your existing contacts, notes, and deal history without breaking active follow-ups.',
      tags: ['CSV / Sheet import', 'Deduplication', 'History preserved', 'Clean switch'],
    },
    {
      question: 'Can leads from our website ads and forms land straight in the CRM?',
      answer:
        'Yes. Website forms, Google Ads, Meta lead forms, and WhatsApp enquiries flow directly into the pipeline tagged with their exact campaign source.',
      tags: ['Form sync', 'Ad attribution', 'Auto-assign', 'Instant alerts'],
    },
    {
      question: 'What reports will managers see?',
      answer:
        'One live dashboard showing leads by source, stage conversion rates, response speed, and rep activity without waiting for manual end-of-week spreadsheets.',
      tags: ['Conversion view', 'Source ROI', 'Rep activity', 'One-click export'],
    },
  ],
  pms: [
    {
      question: 'Will our team actually use this instead of going back to WhatsApp and Excel?',
      answer:
        'Only if it stays simple. We strip out bloated screens and design around daily checklists, clean due dates, and one-click status updates tailored to how your team already communicates.',
      tags: ['Clean UX', 'Daily checklists', 'Low friction', 'Team adoption'],
    },
    {
      question: 'Can our clients log in to view progress and approve deliverables?',
      answer:
        'Yes. Clients get a clean view showing only their milestones, shared files, and an approve or request-changes button, while internal notes and costs stay private to your team.',
      tags: ['Client portal', 'Approval log', 'Private internal', 'Share links'],
    },
    {
      question: 'Does it support timelines, dependencies, and workload tracking?',
      answer:
        'Yes. Managers get milestone Gantt timelines that highlight slippage early alongside simple task time logs and weekly team capacity views.',
      tags: ['Milestone view', 'Dependencies', 'Timesheets', 'Weekly capacity'],
    },
    {
      question: 'Can we standardize repeatable client or production workflows with templates?',
      answer:
        'Yes. Kick off a new project from a saved template and every stage, task owner, checklist, and target deadline generates automatically in seconds.',
      tags: ['Project templates', 'Auto-deadlines', 'Role permissions', 'Consistent QA'],
    },
    {
      question: 'How are deadline reminders and status notifications handled?',
      answer:
        'Configurable alerts notify owners on email or Slack/WhatsApp before due dates slip, without spamming everyone on unrelated tasks.',
      tags: ['Smart alerts', 'Due-date nudges', 'Role-scoped', 'Audit history'],
    },
  ],
};
