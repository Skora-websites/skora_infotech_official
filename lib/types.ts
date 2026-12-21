export type ServiceFeature = { title: string; description: string; meta: string };

export type Service = {
  id: number;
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
  cta_title: string;
  cta_text: string;
  cta_label: string;
  included: string[];
  stages: string[];
  tech: string[];
};

export type CaseBody = {
  excerpt: string;
  challenge: string;
  built: string;
  results: string[];
  stack: string[];
  timeline: string;
  quote: string;
  quote_author: string;
};

export type CaseStudy = {
  id: number;
  slug: string;
  number: string;
  client: string;
  industry: string;
  type: string;
  title: string;
  metric_value: string;
  metric_label: string;
  cover_image: string;
  body: CaseBody;
  featured: number;
  sort_order: number;
};

export type Client = { id: number; name: string; result: string };
export type TeamMember = {
  id: number;
  slug: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
};
export type Review = {
  id: number;
  client: string;
  author: string;
  author_role: string;
  avatar: string;
  initials: string;
  quote: string;
  pr_number: number;
  pr_title: string;
  filename: string;
};
export type Plan = {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  billing_label: string;
  is_popular: number;
  cta_label: string;
  base_price: number;
  engineer_price: number;
  engineers_default: number;
  designer_addon: number;
  features: string[];
  sort_order: number;
};
export type Faq = { id: number; question: string; answer: string };
export type Tool = { id: number; monogram: string; name: string; category: string };
export type ProcessTicket = { id: number; code: string; title: string };
export type ProcessStep = {
  id: number;
  number: string;
  title: string;
  week_range: string;
  summary: string;
  tickets: ProcessTicket[];
};
export type BlogPost = {
  id: number;
  slug: string;
  category: string;
  read_minutes: number;
  published_at: string;
  title: string;
  excerpt: string;
  body: string;
  cover_image: string;
  author: string;
};
export type Stat = { key: string; value: string; label: string };
export type CommitDay = { day: string; commits: number };
export type SiteSettings = Record<string, string>;
