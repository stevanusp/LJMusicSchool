export type Locale = "en" | "id";

export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Program {
  slug: string;
  name: string;
  tagline: string;
  desc: string;
  image: string;
  points: string[];
}

export interface Teacher {
  name: string;
  role: string;
  note?: string;
  image: string;
  featured?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  place: string;
}

export interface PricePlan {
  tier: string;
  teacher: string;
  cur: string;
  amount: string;
  suffix?: string;
  per: string;
  items: string[];
  featured?: boolean;
}

export interface HomeVisitPlan {
  tier: string;
  teacher: string;
  cur: string;
  amount: string;
  suffix?: string;
  per: string;
  items: string[];
}

export interface PlanSet {
  plans: PricePlan[];
  homeVisit: HomeVisitPlan;
}

export interface FAQItem {
  q: string;
  a: string[];
}

export interface ContactLink {
  label: string;
  value: string;
}

export interface PageMeta {
  title: string;
  description: string;
}

export type PageKey =
  | "home"
  | "programs"
  | "teachers"
  | "pricing"
  | "about"
  | "faq"
  | "contact";

export interface Dictionary {
  lang: Locale;
  meta: {
    title: string;
    description: string;
    siteName: string;
  };
  pages: Record<PageKey, PageMeta>;
  nav: {
    links: NavLink[];
    cta: string;
    trialHref: string;
    whatsappHref: string;
  };
  common: {
    homeVisitCities: string;
    whatsapp: string;
    email: string;
    instagram: string;
    viewAll: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    tail: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    captionName: string;
    captionRole: string;
    badge1: string;
    badge2: string;
    stats: Stat[];
  };
  marquee: string[];
  trust: {
    title: string;
    line: string;
  };
  programs: {
    eyebrow: string;
    title: string;
    accent: string;
    lede: string;
    cta: string;
    items: Program[];
    includedTitle: string;
    included: string[];
  };
  teachers: {
    eyebrow: string;
    title: string;
    accent: string;
    lede: string;
    items: Teacher[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    accent: string;
    lede: string;
    tabs: { id: "intl" | "idr"; label: string }[];
    intl: PlanSet;
    idr: PlanSet;
    note: string;
    otherFeesLabel: string;
    otherFees: { label: string; value: string }[];
    paymentNote: string;
  };
  how: {
    eyebrow: string;
    title: string;
    accent: string;
    steps: { title: string; text: string }[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    accent: string;
    lede: string;
    items: Testimonial[];
  };
  faq: {
    eyebrow: string;
    title: string;
    accent: string;
    lede: string;
    items: FAQItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    accent: string;
    lede: string;
    founderEyebrow: string;
    founderName: string;
    founderRole: string;
    founderBio: string[];
    credentials: Stat[];
    missionTitle: string;
    missionBody: string;
    valuesTitle: string;
    values: { title: string; text: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    accent: string;
    lede: string;
    form: {
      name: string;
      email: string;
      subject: string;
      message: string;
      submit: string;
      hint: string;
    };
    infoTitle: string;
    links: ContactLink[];
  };
  cta: {
    title: string;
    accent: string;
    sub: string;
    primary: string;
    secondary: string;
  };
  footer: {
    tagline: string;
    explore: string;
    contactLabel: string;
    hours: string;
    hoursText: string;
    language: string;
    rights: string;
  };
}