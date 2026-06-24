export interface Service {
  slug: string;
  title: string;
  iconName: string;
  description: string;
  shortDescription: string;
  details: string[];
  targetAudience: string;
  features: { title: string; desc: string }[];
}

export const services: Service[] = [
  {
    slug: 'meta-advertising',
    title: 'Meta Advertising',
    iconName: 'Megaphone',
    description: 'Facebook and Instagram campaigns designed to capture high-quality leads and drive conversions at scale. We combine advanced AI targeting with high-converting ad creatives to ensure your campaigns deliver the lowest possible Cost Per Lead (CPL) and highest Return on Ad Spend (ROAS).',
    shortDescription: 'Facebook & Instagram campaigns that generate qualified leads.',
    details: [
      'Custom audience profiling & competitor analysis',
      'High-converting ad copy and visual asset creation',
      'Advanced Lookalike and Retargeting campaign setup',
      'A/B testing of creatives, audiences, and placements',
      'Daily budget optimization and bid management',
      'Pixel and Conversions API (CAPI) integration for accurate tracking'
    ],
    targetAudience: 'Real estate developers looking for site visits and E-commerce/D2C brands seeking direct sales.',
    features: [
      { title: 'Lead Gen Funnels', desc: 'Custom instant forms and landing page integrations.' },
      { title: 'Dynamic Retargeting', desc: 'Re-engage users who viewed properties or abandoned carts.' },
      { title: 'CAPI Integration', desc: 'Bypass ad blockers and iOS tracking limits for 100% data accuracy.' }
    ]
  },
  {
    slug: 'google-ads-management',
    title: 'Google Ads Management',
    iconName: 'Search',
    description: 'Search, Display, YouTube, and Performance Max campaigns that capture high-intent buyers exactly when they are looking. We build search campaigns optimized for buying intent, shopping campaigns that scale D2C revenue, and high-impact YouTube ads for brand authority.',
    shortDescription: 'Search, Display, YouTube & Shopping campaigns for high-intent buyers.',
    details: [
      'Comprehensive keyword research & competitor bidding analysis',
      'Performance Max (PMax) campaign structure and asset optimization',
      'YouTube video ad placement and sequence targeting',
      'Negative keyword list management to eliminate ad waste',
      'Quality Score optimization for lower cost-per-click (CPC)',
      'Advanced conversion tracking and revenue attribution'
    ],
    targetAudience: 'Luxury real estate projects targeting specific search terms and E-commerce brands aiming for scaling ROAS.',
    features: [
      { title: 'Intent-Based Search', desc: 'Target keywords with clear transactional intent.' },
      { title: 'PMax Campaigns', desc: 'Leverage Google\'s AI to find converting customers across all channels.' },
      { title: 'Smart Bidding', desc: 'Maximize conversion value using machine learning bidding strategies.' }
    ]
  },
  {
    slug: 'taboola-native-ads',
    title: 'Taboola Native Ads',
    iconName: 'Layers',
    description: 'Reach your target audience on the world\'s premium publisher sites like Times of India, Hindustan Times, and MSN. Native advertising blends in with editorial content, driving high-quality click-throughs and building immense brand credibility away from crowded social feeds.',
    shortDescription: 'Reach your audience across 10,000+ premium content sites.',
    details: [
      'Native campaign creation and publisher targeting',
      'Click-worthy headline testing and thumbnail optimization',
      'Contextual targeting and behavioral audience segments',
      'Conversion tracking pixel implementation',
      'Publisher blacklist and whitelist management',
      'Staged bidding to maximize ROI on high-performing portals'
    ],
    targetAudience: 'Real estate groups looking to build premium authority and D2C brands looking for scale beyond social media.',
    features: [
      { title: 'Premium Placements', desc: 'Your brand featured next to top editorial articles.' },
      { title: 'High-Volume Traffic', desc: 'Scale your reach to millions of monthly active readers.' },
      { title: 'Authority Building', desc: 'Gain trust by appearing on respected national news networks.' }
    ]
  },
  {
    slug: 'social-media-management',
    title: 'Social Media Management',
    iconName: 'Share2',
    description: 'End-to-end organic social media management that builds active, loyal communities around your brand. We handle content strategy, graphic design, video/reel editing, copywriting, scheduling, and community interaction across Instagram, Facebook, LinkedIn, YouTube, and Twitter.',
    shortDescription: 'Content, scheduling, and community engagement across all platforms.',
    details: [
      'Complete content calendar creation and strategy',
      'High-quality graphic design and aesthetic layouts',
      'Short-form video editing (Reels, Shorts, TikToks)',
      'Engaging copywriting matching your brand\'s tone',
      'Hashtag optimization and organic reach strategy',
      'Community management, comment monitoring, and DM engagement'
    ],
    targetAudience: 'Real estate builders establishing developer trust and E-commerce brands building viral organic loops.',
    features: [
      { title: 'Reel/Video Strategy', desc: 'Create thumb-stopping short videos that expand organic reach.' },
      { title: 'LinkedIn Authority', desc: 'Build professional credibility and B2B connections for founders.' },
      { title: 'Aesthetic Curations', desc: 'Cohesive grid layouts that look premium and trustworthy.' }
    ]
  },
  {
    slug: 'search-engine-optimization',
    title: 'Search Engine Optimization',
    iconName: 'TrendingUp',
    description: 'Long-term organic growth engineered through search dominance. We optimize your technical architecture, create keyword-rich content hubs, and build high-authority editorial backlinks to ensure your brand ranks #1 for high-value transactional queries in India and globally.',
    shortDescription: 'On-page, off-page, technical SEO & local SEO for search dominance.',
    details: [
      'Deep technical SEO audit (Site speed, Core Web Vitals, crawlability)',
      'On-page content optimization (Meta tags, headings, schema markup)',
      'High-intent keyword mapping and content cluster development',
      'Premium link-building campaigns and digital PR outreach',
      'Local SEO optimization (Google Business Profile, local citations)',
      'Regular rank tracking, crawl error monitoring, and performance reports'
    ],
    targetAudience: 'Real estate developers wanting local project inquiries and E-commerce brands wanting zero-ad-cost sales.',
    features: [
      { title: 'Local Pack SEO', desc: 'Dominate Google Maps searches for "properties near me" or "luxury apartments".' },
      { title: 'Core Web Vitals', desc: 'Make your site ultra-fast to satisfy Google\'s page experience criteria.' },
      { title: 'Content Clusters', desc: 'Establish topical authority with high-quality, comprehensive articles.' }
    ]
  },
  {
    slug: 'news-pr-orm',
    title: 'News PR & ORM',
    iconName: 'Newspaper',
    description: 'Get featured on India\'s leading publications and take absolute control of your digital reputation. Through our extensive press release distribution network, we get your brand mentioned on Times of India, Forbes India, NDTV, and ZeeNews, while actively monitoring and suppressing negative search results.',
    shortDescription: 'Publish on 15+ major media outlets & manage your brand reputation.',
    details: [
      'Professional press release drafting by veteran journalists',
      'Guaranteed features on premium Indian news portals',
      'Online Reputation Management (ORM) strategy and monitoring',
      'Review generation campaigns and platform management',
      'Positive brand sentiment building in search engine result pages (SERPs)',
      'Crisis management planning and active search result filtering'
    ],
    targetAudience: 'Real estate developers launching high-profile projects and D2C brand founders seeking public credibility.',
    features: [
      { title: 'Guaranteed Press', desc: 'Guaranteed article features across 15+ premium media portals.' },
      { title: 'ORM Dashboard', desc: 'Track brand mentions and customer sentiment in real-time.' },
      { title: 'Search Control', desc: 'Push positive media coverage to the first page of Google.' }
    ]
  },
  {
    slug: 'whatsapp-marketing-automation',
    title: 'WhatsApp Marketing & Automation',
    iconName: 'MessageSquare',
    description: 'Leverage the official WhatsApp Business API to engage your prospects where they are most active. We build automated chatbots, run high-ROI broadcast campaigns, set up interactive catalogs, and automate customer journeys (like abandoned cart reminders and site visit schedules) with up to 98% open rates.',
    shortDescription: 'Official API, broadcast campaigns, chatbots & automation.',
    details: [
      'Official Green Tick WhatsApp Business API registration and setup',
      'Interactive chatbot development for lead qualification and FAQs',
      'Automated drip campaigns and transactional broadcast alerts',
      'Abandoned cart, order update, and booking confirmation flows',
      'CRM integration for automated message triggers',
      'Detailed analytics on delivery, read, and click-through rates'
    ],
    targetAudience: 'Real estate brokers nurturing leads and E-commerce stores looking to recover abandoned carts and drive repeat purchases.',
    features: [
      { title: 'Interactive Chatbots', desc: 'Qualify real estate buyers automatically before sales agents call.' },
      { title: 'Automated Recoveries', desc: 'Recover up to 25% of abandoned carts with direct WhatsApp prompts.' },
      { title: 'Mass Broadcasts', desc: 'Send bulk updates, offers, and newsletters with high-converting buttons.' }
    ]
  },
  {
    slug: 'e-commerce-development',
    title: 'E-Commerce Development',
    iconName: 'ShoppingBag',
    description: 'We build high-converting, lightning-fast, and visually stunning digital storefronts on Shopify, WooCommerce, and custom headless frameworks. Every site we build is optimized for mobile responsiveness, page speed, seamless checkout, and integrated conversion tracking.',
    shortDescription: 'Shopify, WooCommerce, D2C stores & marketplace management.',
    details: [
      'Custom Shopify and WooCommerce theme design and development',
      'Speed optimization and Core Web Vitals audit (Grade A performance)',
      'Seamless integration with payment gateways, shipping APIs, and CRMs',
      'User experience (UX) optimization for high add-to-cart rates',
      'Amazon, Flipkart, and Myntra marketplace integration and management',
      'Multi-currency and localization setup for global sales'
    ],
    targetAudience: 'D2C startups and established retail brands looking to scale their direct-to-consumer digital channels.',
    features: [
      { title: 'Mobile-First UI', desc: 'Optimized checkouts designed specifically for mobile screen buyers.' },
      { title: 'Speed Engineering', desc: 'Storefronts that load under 1.5 seconds for higher conversion rates.' },
      { title: 'Analytics Pre-built', desc: 'Integrated GA4, Meta Pixel, and tracking from day one.' }
    ]
  },
  {
    slug: 'crm-custom-development',
    title: 'CRM & Custom Development',
    iconName: 'Cpu',
    description: 'We build high-performance custom landing pages, web applications, and automate your sales pipelines. From setting up Salesforce, HubSpot, or Zoho for real estate lead routing, to building custom web tools, we align your marketing operations with your sales team for 100% lead accountability.',
    shortDescription: 'Custom landing pages, CRM setup, and lead routing automation.',
    details: [
      'Ultra-fast, high-converting custom Landing Page development',
      'CRM integration and pipeline customization (HubSpot, Zoho, Salesforce)',
      'Automated lead routing, scoring, and instant WhatsApp alerts for sales',
      'Custom API integrations and database management',
      'Interactive widgets (calculators, interactive site maps, property filters)',
      'Lead tracking dashboards and analytics visualization'
    ],
    targetAudience: 'Real estate sales offices managing multiple channel partners and brands needing custom technical integrations.',
    features: [
      { title: 'Instant Lead Alerts', desc: 'Notify sales agents via WhatsApp within 5 seconds of a lead submission.' },
      { title: 'Interactive Calculators', desc: 'Home loan and ROI calculators that capture user information.' },
      { title: 'Custom CRM Pipelines', desc: 'Track leads from initial click to site visit and final booking.' }
    ]
  }
];
