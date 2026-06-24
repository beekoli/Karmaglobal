export interface CaseStudy {
  slug: string;
  client: string;
  industry: 'Real Estate' | 'E-Commerce';
  title: string;
  subtitle: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  details: {
    spend: string;
    impressions: string;
    leadsOrSales: string;
    efficiency: string; // CPL or ROAS
  };
  highlights: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'gulshan-dynasty-luxury-leads',
    client: 'Gulshan Dynasty',
    industry: 'Real Estate',
    title: 'Generating Ultra-HNW leads for Noida\'s Most Premium Residency',
    subtitle: 'Luxury Real Estate Lead Generation & Brand Building',
    summary: 'How Karma Globals engineered a hyper-targeted Meta & Google Ads funnel to secure qualified ultra-HNW buyers for ₹5Cr+ luxury apartments, managing over ₹25L in ad spend with an industry-low CPL.',
    challenge: 'Targeting individuals in India with the financial capacity to purchase ultra-luxury residences (₹5 Crore+) requires bypassing standard interest tags. Mass-market lead generation leads to wasted ad spend on unqualified buyers, placing a heavy burden on the sales team.',
    solution: 'We deployed an AI-assisted predictive bidding model on Google Search combined with custom-curated audience layers on Meta (targeting luxury buyers, private jet travelers, and premium property investors). We built an interactive virtual tour landing page that qualified leads based on budget and timing prior to form submission.',
    metrics: [
      { label: 'Total Impressions', value: '1.2M+' },
      { label: 'Qualified Leads', value: '420+' },
      { label: 'Avg. CPL Reduction', value: '38%' },
      { label: 'Estimated Pipeline Value', value: '₹120Cr+' }
    ],
    details: {
      spend: '₹14.2 Lakhs',
      impressions: '1.2 Million',
      leadsOrSales: '420 High-Net-Worth Leads',
      efficiency: '₹3,380 Avg. CPL (Industry average: ₹6,000+)'
    },
    highlights: [
      'Implemented custom API integration with Salesforce CRM for real-time lead routing (under 5 seconds).',
      'A/B tested cinematic walk-through video ads against high-end architectural renders, yielding a 180% increase in click-through rates.',
      'Utilized regional exclusions and pin-code targeting to focus spend strictly on upscale residential hubs.'
    ]
  },
  {
    slug: 'godrej-properties-noida-launch',
    client: 'Godrej Properties',
    industry: 'Real Estate',
    title: 'Engineering a Sold-Out Project Launch in 45 Days',
    subtitle: 'Strategic Project Launch Digital Marketing Campaign',
    summary: 'A comprehensive multi-channel digital launch campaign (Meta, Google, Taboola, WhatsApp) that drove massive awareness and over 1,200 site visit bookings, resulting in a sold-out phase 1.',
    challenge: 'Launching a new residential tower in a crowded market with multiple competing developers. The client needed massive, rapid market penetration and high-intent leads ready to purchase within a 45-day window.',
    solution: 'We ran a synchronized, three-phase campaign: Pre-launch teaser campaigns on social media, high-intent Google Search campaigns capturing active buyer queries, and high-volume native ads on Taboola to drive premium blog traffic. This was supported by a automated WhatsApp chatbot that scheduled site visits instantly.',
    metrics: [
      { label: 'Total Impressions', value: '3.8M+' },
      { label: 'Site Visits Booked', value: '1,240+' },
      { label: 'CPL (Cost Per Lead)', value: '₹480' },
      { label: 'Phase 1 Inventory Sold', value: '100%' }
    ],
    details: {
      spend: '₹22.5 Lakhs',
      impressions: '3.8 Million',
      leadsOrSales: '3,450 Total Inquiries',
      efficiency: '1,240 Site Visits Scheduled (35% Conversion)'
    },
    highlights: [
      'Built a custom interactive site map where buyers could see real-time apartment availability.',
      'Executed native ad campaigns across top news sites, establishing local market authority.',
      'Automated WhatsApp follow-up sequences that reduced site-visit no-shows by 45%.'
    ]
  },
  {
    slug: 'd2c-fashion-brand-scale',
    client: 'VogueVibe E-Commerce',
    industry: 'E-Commerce',
    title: 'Scaling a D2C Fashion Brand from Zero to ₹45L Monthly Revenue',
    subtitle: 'E-Commerce Scaling & Performance Marketing',
    summary: 'Scaling an Indian D2C apparel brand using Meta Advantage+ shopping campaigns, catalog retargeting, and automated email/WhatsApp checkout recovery flows to achieve a consistent 4.2x ROAS.',
    challenge: 'Low average order value (AOV), high shopping cart abandonment rates (over 78%), and intense competition in the online fashion sector leading to unprofitable customer acquisition costs.',
    solution: 'We completely restructured their Meta Ads account, transitioning to an Advantage+ dominated setup with broad targeting. We set up an automated WhatsApp cart recovery sequence that triggered 15 minutes, 2 hours, and 24 hours after abandonment. We also optimized their Shopify store for mobile speed, reducing load time to 1.2 seconds.',
    metrics: [
      { label: 'Monthly Revenue Growth', value: '₹45 Lakhs' },
      { label: 'Average ROAS', value: '4.2x' },
      { label: 'Cart Recovery Rate', value: '22%' },
      { label: 'Store Conversion Rate', value: '3.4%' }
    ],
    details: {
      spend: '₹10.8 Lakhs / Month',
      impressions: '2.5 Million',
      leadsOrSales: '9,200+ Orders Processed',
      efficiency: '4.2x Average ROAS'
    },
    highlights: [
      'Decreased checkout page load time by 60%, boosting mobile conversion rates by 28%.',
      'Deployed dynamic catalog ads showcasing personalized items based on user viewing history.',
      'Recovered over ₹8.5L in lost revenue through highly personalized WhatsApp automation campaigns.'
    ]
  },
  {
    slug: 'mahagun-group-nri-campaign',
    client: 'Mahagun Group',
    industry: 'Real Estate',
    title: 'Capturing NRI Investors for Premium Commercial Retail Spaces',
    subtitle: 'International NRI Investor Targeting Campaign',
    summary: 'How Karma Globals targeted NRI investors in the Gulf (UAE, Oman, Qatar) and the US for Mahagun commercial real estate projects, generating high-ticket investments with a hyper-targeted funnel.',
    challenge: 'Targeting Non-Resident Indians (NRIs) looking to invest in high-yield commercial real estate in Noida. Reaching this demographic overseas requires precise messaging regarding ROI, lease guarantees, and trust.',
    solution: 'We ran Google Search and LinkedIn campaigns tailored to NRI professionals. The ads highlighted high rental yields (8%+ guaranteed) and hassle-free property management. Leads were directed to a personalized video presentation by the developer and immediately called by a dedicated NRI sales desk.',
    metrics: [
      { label: 'Total Spend', value: '₹8.4 Lakhs' },
      { label: 'NRI Inquiries', value: '180+' },
      { label: 'Avg. Investment Value', value: '₹1.8Cr' },
      { label: 'Closed Sales Value', value: '₹18Cr+' }
    ],
    details: {
      spend: '₹8.4 Lakhs',
      impressions: '650K+',
      leadsOrSales: '185 NRI Investor Leads',
      efficiency: '₹4,540 Cost Per NRI Lead'
    },
    highlights: [
      'Created custom geo-fenced campaigns targeting high-density NRI professional hubs in Dubai, Abu Dhabi, and New Jersey.',
      'Leveraged LinkedIn Conversions API to optimize campaigns for deep-funnel actions (brochure downloads & Zoom bookings).',
      'Provided clear tax-saving and legal compliance content to build confidence among foreign buyers.'
    ]
  },
  {
    slug: 'massage-wellness-d2c-brand',
    client: 'Restora Wellness',
    industry: 'E-Commerce',
    title: 'Dominating a Wellness Niche with Meta & Google Ads',
    subtitle: 'Niche D2C Performance Marketing & Brand Building',
    summary: 'A performance marketing campaign for an premium massage & wellness product brand, driving high AOV sales and establishing the client as the market leader in India.',
    challenge: 'Premium pricing (₹15,000+ per product) makes direct online purchasing a high-friction decision. The brand needed to educate consumers on health benefits and build strong trust to secure high-ticket checkouts.',
    solution: 'We designed a video-first education funnel on Meta Ads combined with Google Shopping ads. We leveraged customer testimonials, unboxing videos, and physiotherapist endorsements as social proof. We paired this with a no-cost EMI offer highlighted at checkout.',
    metrics: [
      { label: 'Total Purchases', value: '2,800+' },
      { label: 'Average ROAS', value: '3.8x' },
      { label: 'Average Order Value', value: '₹16,500' },
      { label: 'Ad Spend Managed', value: '₹15 Lakhs' }
    ],
    details: {
      spend: '₹15 Lakhs',
      impressions: '4.5 Million',
      leadsOrSales: '2,820 Product Orders',
      efficiency: '3.8x ROAS (₹4.65Cr Gross Revenue)'
    },
    highlights: [
      'Integrated Google Merchant Center and optimized product feeds for Google Shopping, driving high-intent organic sales.',
      'Created short-form influencer reaction videos, which became the top-performing creative, reducing cost-per-purchase by 30%.',
      'Set up exit-intent popups offering free wellness guides, capturing 8,000+ emails for nurture campaigns.'
    ]
  },
  {
    slug: 'devika-group-affordable-housing',
    client: 'Devika Group',
    industry: 'Real Estate',
    title: 'High-Volume Lead Generation for Affordable Housing Schemes',
    subtitle: 'Mass-Market Lead Generation & WhatsApp Nurturing',
    summary: 'Driving over 5,000 inquiries for affordable housing projects in Noida and Greater Noida, utilizing low-friction Meta Lead Forms and high-speed WhatsApp follow-up systems.',
    challenge: 'Affordable housing campaigns attract a massive volume of inquiries, but a significant portion are low-intent or unqualified (incorrect budgets, wrong locations). The sales team was overwhelmed by manual filtering.',
    solution: 'We ran high-volume Meta Lead Ads coupled with an automated WhatsApp qualification bot. The moment a lead was submitted, the WhatsApp bot engaged them, asking 3 qualifying questions regarding budget, location preference, and loan eligibility. Only qualified leads were forwarded to sales.',
    metrics: [
      { label: 'Total Inquiries', value: '5,200+' },
      { label: 'Qualified Leads', value: '1,850+' },
      { label: 'Cost Per Lead', value: '₹120' },
      { label: 'Sales Team Efficiency', value: '3.5x Increase' }
    ],
    details: {
      spend: '₹6.2 Lakhs',
      impressions: '1.8 Million',
      leadsOrSales: '5,240 Total Leads',
      efficiency: '₹118 Avg. CPL (₹335 per Qualified Lead)'
    },
    highlights: [
      'Utilized automated WhatsApp drip campaigns to nurture cold leads with weekly construction updates.',
      'A/B tested single-image ad creatives showing actual construction site progress against architectural renders; real photos reduced CPL by 40%.',
      'Reduced average lead response time from 4 hours to 5 seconds via WhatsApp integration.'
    ]
  }
];
