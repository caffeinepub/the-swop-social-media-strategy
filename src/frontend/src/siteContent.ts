export const DEFAULT_CONTENT = {
  // Hero
  "hero.eyebrow": "Social Media Consulting",
  "hero.headline1": "Elevate Your",
  "hero.headline2": "Social Media",
  "hero.headline3": "Strategy",
  "hero.subheading":
    "Data-driven strategies that transform your digital presence.",
  "hero.body":
    "We partner with ambitious brands to craft social media strategies that resonate, engage, and drive measurable growth. From content planning to analytics, we handle it all.",
  "hero.cta": "Discover Our Strategies",

  // Services
  "services.eyebrow": "What We Do",
  "services.title": "Services",
  "services.card1.title": "Social Media Strategy",
  "services.card1.description":
    "Custom-built strategies aligned with your brand goals. We analyze your audience, competitive landscape, and growth opportunities to create a roadmap that delivers.",
  "services.card2.title": "Content Creation & Planning",
  "services.card2.description":
    "From editorial calendars to scroll-stopping creative, we produce consistent, on-brand content that captures attention and drives engagement across all platforms.",
  "services.card3.title": "Analytics & Reporting",
  "services.card3.description":
    "Deep-dive analytics and clear monthly reports. We track KPIs that matter — reach, engagement, conversions — and iterate rapidly to maximize performance.",
  "services.card4.title": "Brand Growth & Engagement",
  "services.card4.description":
    "Community management, influencer partnerships, and growth hacking techniques that organically expand your audience and build lasting brand loyalty.",

  // About
  "about.eyebrow": "Who We Are",
  "about.headline": "Strategy-first social media consultancy built for growth.",
  "about.body1":
    "Strategy-first social media consultancy built for modern growth.\n\nAt The Swop, we believe strong social media is not about posting for the sake of visibility. It is about building a brand people recognize, trust, and return to.\n\nWe help celebrities, influencers, companies, founders, and ecosystems develop sharper positioning, stronger content systems, and creative that actually moves audiences across platforms.",
  "about.body2":
    "Our team of strategists, creatives, and data analysts work together to deliver integrated campaigns across Instagram, LinkedIn, TikTok, X, and emerging platforms.",
  "about.stat1.value": "5+",
  "about.stat1.label": "Platforms Supported",
  "about.stat2.value": "4",
  "about.stat2.label": "Core Service Areas",
  "about.stat3.value": "10+",
  "about.stat3.label": "Content Formats Built",
  "about.stat4.value": "5+",
  "about.stat4.label": "Years of Expertise",

  // Contact
  "contact.eyebrow": "Reach Out",
  "contact.title": "Contact Us",
  "contact.subtitle": "Ready to grow? Tell us about your brand and goals.",
  "contact.success.title": "Message Received!",
  "contact.success.body":
    "Thank you for reaching out. Our team will get back to you within 24 hours.",

  // Footer
  "footer.tagline": "Social Media Strategy Consulting",
} as const;

export type ContentKey = keyof typeof DEFAULT_CONTENT;
export type ContentMap = Record<ContentKey, string>;
