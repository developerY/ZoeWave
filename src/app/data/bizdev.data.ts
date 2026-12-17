export interface BizDevPillar {
  title: string;
  badge: string;
  summary: string;
  highlights: string[];
  icon: string;
}

export interface BizDevRevenueStream {
  name: string;
  type: string;
  description: string;
  details: string[];
}

export interface BizDevPricingTier {
  plan: string;
  price: string;
  note: string;
}

export interface BizDevFinancialRow {
  metric: string;
  year1: string;
  year2: string;
  year3: string;
  isHighlight?: boolean;
}

export interface BizDevPhase {
  phase: string;
  title: string;
  objective: string;
  deliverables: string[];
}

export interface BizDev90DayWindow {
  window: string;
  title: string;
  focus: string[];
}

export interface BizDevRisk {
  risk: string;
  mitigation: string;
}

export interface BizDevComparisonRow {
  capability: string;
  positioning: string;
}

export interface BizDevCustomerGroup {
  group: string;
  profile: string;
  hook: string;
}

export interface BizDevPlan {
  id: 'seaweed' | 'kocolor' | 'goswift';
  name: string;
  subtitle: string;
  archetype: string;
  sector: string;
  relatedCompanyId?: string;
  icon: string;
  accentGradient: string;
  accentBadgeClass: string;
  accentBorderClass: string;
  sourceDocUrl: string;
  brandPromise: string;
  mission: string;
  vision: string;
  executiveSummary: string;
  primaryMarketingMessage: string;
  acquisitionHook: string;
  commercialEngine: string;
  marketContext: {
    heading: string;
    points: string[];
    footnote?: string;
  };
  pillars: BizDevPillar[];
  targetCustomers: BizDevCustomerGroup[];
  differentiation: BizDevComparisonRow[];
  revenueStreams: BizDevRevenueStream[];
  pricingToTest: BizDevPricingTier[];
  financialScenario: {
    disclaimer: string;
    assumptions: string[];
    rows: BizDevFinancialRow[];
    budgetOrUnitNotes: string;
  };
  marketingCampaigns: {
    name: string;
    description: string;
  }[];
  channels: string[];
  partnerships: {
    title: string;
    targets: string[];
    approach: string;
  };
  roadmap: BizDevPhase[];
  first90Days: BizDev90DayWindow[];
  kpis: {
    category: string;
    metrics: string[];
  }[];
  complianceAndGovernance: string[];
  risks: BizDevRisk[];
  strategicRecommendations: {
    title: string;
    detail: string;
  }[];
  finalStrategyNote: string;
}

export const BIZDEV_PLANS: BizDevPlan[] = [
  {
    id: 'seaweed',
    name: 'SeaWeed Finance',
    subtitle: 'Pocket Money, Financial Intelligence & Credit Discovery',
    archetype: 'Consumer Financial Technology',
    sector: 'Banking, Money & Blockchain',
    relatedCompanyId: 'ashwave',
    icon: 'account_balance_wallet',
    accentGradient: 'from-emerald-500 via-teal-500 to-sky-500',
    accentBadgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    accentBorderClass: 'border-emerald-200/80',
    sourceDocUrl: 'https://github.com/developerY/ProBase/blob/main/applications/seaweed/docs/bizdev/InitBizDev.md',
    brandPromise: 'Know your money. Control your spending. Keep more of what you earn.',
    mission: 'Help people understand their money, make better financial decisions, reduce unnecessary financial costs, and retain more of their earnings.',
    vision: 'Build a scalable consumer financial technology business with diversified revenue across subscriptions, credit-card referral partnerships, credit union relationships, and financial intelligence.',
    executiveSummary: 'SeaWeed Finance pairs everyday cash-and-card money management with transparent credit product discovery. Its signature free feature, Pocket Money, bridges the gap left by bank-only trackers by reconciling physical wallet cash via OCR receipt scanning before expanding into budgeting intelligence and consumer-first credit comparisons.',
    primaryMarketingMessage: 'Know exactly how much money is in your pocket.',
    acquisitionHook: 'Pocket Money (Free OCR Receipt & Cash Wallet Tracker)',
    commercialEngine: 'Freemium Subscriptions + Transparent Credit Intelligence Referrals',
    marketContext: {
      heading: 'Consumer Cash-Flow & Credit Balance Pressures',
      points: [
        '82% of U.S. adults held a credit card in 2025 (Federal Reserve research published May 2026).',
        '45% of credit card holders carried an unpaid balance at least once during the prior year.',
        'Among financially strained households, average credit-card balances rose from $6,735 in 2023 to $9,265 in 2025.',
        'Traditional bank-linked trackers omit physical cash remaining in wallets and rarely connect daily spending to borrowing-cost optimization.'
      ],
      footnote: 'Macro indicators support category relevance; product-market fit is validated through controlled beta testing and retention.'
    },
    pillars: [
      {
        title: 'Pocket Money (Signature Hook)',
        badge: 'Acquisition & Daily Habit',
        summary: 'Real-time representation of physical wallet cash updated automatically from photographed receipts using OCR and AI categorization.',
        highlights: [
          'Start with actual wallet cash (e.g., $100) and snap receipts to deduct cash spend ($100 → $83)',
          'Strict payment-method separation: card spend never deducts from physical Pocket Money',
          'Supports split cash/card payments, manual corrections, and wallet balance reconciliation',
          'Free at the base tier to drive viral adoption and daily retention'
        ],
        icon: 'payments'
      },
      {
        title: 'Financial Intelligence',
        badge: 'Retention Layer',
        summary: 'Unified monthly visibility across cash and card spending, recurring expenses, savings goals, and household budgets.',
        highlights: [
          'Monthly budgeting, spending categorization, and cash-vs-card analytics',
          'Recurring expense tracking, budget alerts, and savings goal progress',
          'Future expansion into optional bank links, subscription detection, and debt payoff planning'
        ],
        icon: 'insights'
      },
      {
        title: 'Credit Intelligence',
        badge: 'Commercial Engine',
        summary: 'Transparent comparison layer helping balance holders evaluate lower-APR cards, 0% introductory balance transfers, and credit union offers.',
        highlights: [
          'Models true comparative cost including transfer fees (e.g., 3%), promo duration, and post-promo regular APR',
          'Ranks products strictly by consumer benefit rather than issuer referral commission',
          'Clearly distinguishes organic comparisons, advertisements, and issuer prequalifications'
        ],
        icon: 'credit_score'
      }
    ],
    targetCustomers: [
      {
        group: 'Group A: Everyday Money Managers',
        profile: 'Adults seeking simple expense visibility, cash control, and practical monthly budgets.',
        hook: 'Pocket Money'
      },
      {
        group: 'Group B: Cash & Card Users',
        profile: 'Consumers spending across physical cash, debit, and credit who want unified spending clarity.',
        hook: 'Unified Cash + Card Ledger'
      },
      {
        group: 'Group C: Credit-Card Balance Holders',
        profile: 'Cardholders carrying revolving balances who want to explore lower-APR or balance-transfer options.',
        hook: 'Credit Intelligence'
      }
    ],
    differentiation: [
      { capability: 'Cash Wallet Tracking', positioning: 'Signature Pocket Money real-time cash ledger' },
      { capability: 'Receipt Scanning', positioning: 'OCR extraction + AI expense categorization' },
      { capability: 'Budgeting', positioning: 'Integrated directly with physical cash spending' },
      { capability: 'Credit Comparison', positioning: 'Consumer-first ranking focused on true net borrowing cost' },
      { capability: 'Institutional Strategy', positioning: 'Credit unions first alongside national issuers — software intelligence layer, not a bank' }
    ],
    revenueStreams: [
      {
        name: 'Premium Subscriptions',
        type: 'Recurring SaaS',
        description: 'Freemium upgrade unlocking advanced analytics, multi-wallet management, and extended receipt archives.',
        details: ['Multiple wallets & household accounts', 'Expense forecasting & automated monthly summaries', 'Extended receipt history & advanced financial reports']
      },
      {
        name: 'Credit Card Referral Partnerships',
        type: 'Qualified Referrals',
        description: 'Partner-approved referral compensation from banks, credit unions, and affiliate networks without distorting rankings.',
        details: ['Qualified referral or completed application fees', 'Strict editorial independence from commission rates', 'Explicit FTC-compliant affiliate disclosures near offers']
      },
      {
        name: 'Financial Institution Partnerships',
        type: 'B2B2C Distribution',
        description: 'Credit union and community bank alliances for product discovery and financial wellness programs.',
        details: ['Credit union product discovery & co-branded education', 'Sponsored financial literacy initiatives', 'Customer acquisition pilots ($5k–$10k illustrative tier)']
      },
      {
        name: 'Financial Education',
        type: 'Engagement & Trust',
        description: 'Actionable consumer tools demystifying APR, balance transfers, emergency funds, and debt payoff strategies.',
        details: ['Interactive APR & transfer-fee calculators', 'Plain-language credit and savings playbooks']
      }
    ],
    pricingToTest: [
      { plan: 'Free Tier', price: '$0', note: 'Core Pocket Money receipt scanning & basic budgeting' },
      { plan: 'Premium Monthly', price: '$4.99 / mo', note: 'Multi-wallet, household budgets, forecasting & deep reports' },
      { plan: 'Premium Annual', price: '$39.99 / yr', note: 'Discounted annual plan (~$35/yr net modeled assumption)' }
    ],
    financialScenario: {
      disclaimer: 'Illustrative three-year planning scenario only — not a forecast or existing revenue commitment. Excludes founder salaries and major licensing.',
      assumptions: [
        'Average net premium subscription revenue: $35/year per paying user.',
        'Credit referral compensation modeled at $45 per completed, partner-accepted referral.',
        'Institutional partnerships modeled at 2 pilots ($5k each) in Year 2 and 4 relationships ($10k each) in Year 3.'
      ],
      rows: [
        { metric: 'Average Monthly Active Users', year1: '2,500', year2: '12,000', year3: '40,000' },
        { metric: 'Premium Conversion Rate', year1: '3%', year2: '4%', year3: '5%' },
        { metric: 'Average Premium Subscribers', year1: '75', year2: '480', year3: '2,000' },
        { metric: 'Subscription Revenue', year1: '$2,625', year2: '$16,800', year3: '$70,000' },
        { metric: 'Qualified Referral Volume', year1: '100', year2: '700', year3: '2,200' },
        { metric: 'Referral Revenue', year1: '$4,500', year2: '$31,500', year3: '$99,000' },
        { metric: 'Institutional Partnerships', year1: '$0', year2: '$10,000', year3: '$40,000' },
        { metric: 'Total Illustrative Revenue', year1: '$7,125', year2: '$58,300', year3: '$209,000', isHighlight: true }
      ],
      budgetOrUnitNotes: 'Preliminary lean operating budget range: $29,000–$73,000 (Legal & compliance $10k–$20k, Security/QA $5k–$12k, Marketing $5k–$15k, Infrastructure $3k–$8k, Support/Ops $3k–$10k, Other $3k–$8k).'
    },
    marketingCampaigns: [
      {
        name: '20-Second Pocket Money Demo',
        description: 'Visual hook showing $100 cash balance → $17 grocery receipt scan → instant AI recognition → $83 updated Pocket Money balance.'
      },
      {
        name: 'Credit Interest Reality Check',
        description: 'Secondary campaign ("Are you paying too much interest on your credit cards?") introducing transparent APR & balance-transfer comparisons.'
      }
    ],
    channels: ['Google Play Store (Controlled Android Launch)', 'YouTube & Short-Form Video (TikTok / Instagram)', 'SEO & Financial Education Content', 'Credit Union Partnerships', 'Personal Finance Communities & Referrals'],
    partnerships: {
      title: 'Credit Unions & Financial Institution Alliances',
      targets: ['Regional & Community Credit Unions', 'Credit-Card Issuers & Approved Affiliate Networks', 'Financial Wellness Employers & Educators'],
      approach: 'Approach credit unions first to deliver member-aligned discovery beyond big national banks, while staying strictly a software intelligence layer rather than becoming a regulated bank.'
    },
    roadmap: [
      {
        phase: 'Phase 1',
        title: 'Pocket Money Launch',
        objective: 'Validate product-market fit and repeat receipt-scanning habits.',
        deliverables: ['Streamlined onboarding & OCR accuracy polish', 'Cash balance reconciliation & split payment handling', 'Privacy/security review & controlled Android beta']
      },
      {
        phase: 'Phase 2',
        title: 'Financial Intelligence',
        objective: 'Deepen weekly engagement into a complete money hub.',
        deliverables: ['Monthly budget dashboard & expense trend reports', 'Recurring expense detection & savings goals', 'Financial health overview']
      },
      {
        phase: 'Phase 3',
        title: 'Credit Intelligence',
        objective: 'Launch compliant partner referral monetization.',
        deliverables: ['APR & balance-transfer true-cost calculators', 'Credit union & card catalog with clear disclosures', 'Partner referral tracking after fintech legal review']
      },
      {
        phase: 'Phase 4',
        title: 'Financial Ecosystem',
        objective: 'Scale institutional partnerships and household intelligence.',
        deliverables: ['Optional bank integrations & family accounts', 'Advanced AI financial insights', 'Expanded credit union distribution network']
      }
    ],
    first90Days: [
      {
        window: 'Days 1–30',
        title: 'Product Refinement',
        focus: ['Audit existing SeaWeed beta & fix stability gaps', 'Polish Pocket Money OCR & balance reconciliation', 'Finalize onboarding & core privacy documentation']
      },
      {
        window: 'Days 31–60',
        title: 'Customer Validation',
        focus: ['Recruit controlled beta cohort & observe receipt scanning', 'Measure D7/D30 retention and correction rates', 'Refine dashboards & app store positioning']
      },
      {
        window: 'Days 61–90',
        title: 'Commercial Preparation',
        focus: ['Prepare public Google Play launch & 20-sec demo video', 'Initiate credit union outreach & affiliate research', 'Obtain fintech compliance review before live credit offers']
      }
    ],
    kpis: [
      { category: 'Product Engagement', metrics: ['First receipt scanned rate', 'WAU / MAU', 'D7 & D30 retention', 'OCR correction rate'] },
      { category: 'Pocket Money Health', metrics: ['Receipts processed / active user', '% users maintaining cash balance', 'Reconciliation frequency', 'Reported balance accuracy'] },
      { category: 'Commercial & Trust', metrics: ['Premium conversion & ARR', 'Qualified partner referrals', 'App ratings & support tickets', 'Zero misleading-offer complaints'] }
    ],
    complianceAndGovernance: [
      'Do not issue credit, underwrite loans, hold deposits, or move customer funds—operate strictly as software & partner referrals.',
      'Obtain specialist fintech legal review covering FCRA, Regulation Z (Truth in Lending), UDAAP, GLBA, and state lead-gen rules before enabling Credit Intelligence.',
      'Document commission-independent product ranking methodology and display clear FTC affiliate disclosures adjacent to every offer.',
      'Route any regulated credit-report eligibility checks strictly through licensed partner workflows.'
    ],
    risks: [
      { risk: 'Receipt OCR errors eroding trust', mitigation: 'Require quick user confirmation, effortless editing, and manual entry fallback.' },
      { risk: 'Regulatory complexity in credit referrals', mitigation: 'Launch Pocket Money independently first; gate Credit Intelligence behind formal legal sign-off.' },
      { risk: 'Partner referral dependency', mitigation: 'Maintain premium subscriptions and wellness tools as independent recurring revenue.' },
      { risk: 'Sensitive financial data privacy', mitigation: 'Minimize collected data, enforce encrypted storage, and provide clear user deletion controls.' }
    ],
    strategicRecommendations: [
      { title: 'Make Pocket Money the Free Flagship Hook', detail: 'Its tangible $100 → $83 receipt experience differentiates SeaWeed immediately from generic bank trackers.' },
      { title: 'Decouple Credit Intelligence as a Commercial Module', detail: 'Keep the consumer app valuable even if a user never applies for a credit card.' },
      { title: 'Build the Intelligence Layer, Not a Bank', detail: 'Partner with credit unions and existing issuers instead of carrying banking compliance overhead.' }
    ],
    finalStrategyNote: 'Earn consumer trust through practical daily cash-and-budget management first, then monetize transparently through subscriptions and consumer-aligned credit partnerships.'
  },
  {
    id: 'kocolor',
    name: 'KoColor',
    subtitle: 'Personal Color Intelligence, Wardrobe Engine & Beauty Commerce',
    archetype: 'Fashion, Beauty & Commerce Technology',
    sector: 'Fashion & Cosmetics',
    relatedCompanyId: 'kocolor',
    icon: 'palette',
    accentGradient: 'from-pink-500 via-fuchsia-500 to-purple-500',
    accentBadgeClass: 'bg-pink-50 text-pink-700 border-pink-200',
    accentBorderClass: 'border-pink-200/80',
    sourceDocUrl: 'https://github.com/developerY/ProBase/blob/main/applications/kocolor/docs/BizDev/InitBizDev.md',
    brandPromise: 'Personal Color Intelligence. Fashion and beauty, connected through mathematics.',
    mission: 'Eliminate daily wardrobe guesswork and connect real personal clothing inventories to harmonious makeup and styling recommendations through deterministic color science.',
    vision: 'Build a unified fashion-and-beauty intelligence platform spanning KoColor Fashion, KoColor Beauty, KoColor Studio, and multi-brand cosmetics commerce.',
    executiveSummary: 'KoColor moves beyond generic seasonal color-analysis quizzes by pairing a deterministic mathematical color harmony engine (CIELAB, CIEDE2000, contrast & silhouette grading) with the clothes a user already owns. Its major commercial expansion—KoColor Beauty—bridges outfits directly to coordinated cosmetics recommendations, targeting M·A·C Cosmetics and multi-brand retail commerce.',
    primaryMarketingMessage: 'Know what works together.',
    acquisitionHook: 'Wardrobe Intelligence + Mathematical Color Harmony (Use What You Own)',
    commercialEngine: 'Freemium Subscriptions (Plus & Studio) + Cosmetics & Fashion Affiliate Commerce + Brand Partnerships',
    marketContext: {
      heading: 'Three Unsolved Consumer Style Problems',
      points: [
        'Choosing compatible clothing: Consumers own full closets yet struggle to coordinate colors, patterns, silhouettes, and accessories.',
        'Coordinating fashion and makeup: Cosmetics chosen in isolation often clash with the outfit, occasion, or lighting context.',
        'Redundant product purchases: Shoppers buy clothes and shades that fail to integrate with their existing wardrobe inventory.',
        'Existing apps (e.g., Dressika) offer seasonal palettes or try-on in silos, leaving room for a complete math-backed wardrobe-to-beauty system.'
      ]
    },
    pillars: [
      {
        title: 'Wardrobe Intelligence',
        badge: 'Core Inventory Foundation',
        summary: 'Catalogs real owned garments with automatic color extraction, category organization, availability tracking, and rotation scoring.',
        highlights: [
          'Prioritizes building fresh outfits from items consumers already own',
          'Tracks dominant/secondary garment colors, outfit history, and favorites',
          'Prevents repetitive outfits with wardrobe rotation intelligence'
        ],
        icon: 'checkroom'
      },
      {
        title: 'Mathematical Color & Harmony Engine',
        badge: 'Proprietary Tech Moat',
        summary: 'Deterministic color-science pipeline delivering explainable styling scores rather than black-box AI guesses.',
        highlights: [
          'Built on HSL/HSV, CIELAB color space, and CIEDE2000 perceptual color difference',
          'Existing engineering modules: ColorHarmonyEngine, ColorHarmonicsEvaluator, SilhouetteGrader & ContrastAnchorEvaluator',
          'Integrates weather, event context, anchor colors, and user intent fulfillment'
        ],
        icon: 'functions'
      },
      {
        title: 'Personal Styling Intelligence',
        badge: 'Context-Aware Daily Experience',
        summary: 'Translates mathematical harmony scores into effortless outfit suggestions tailored to occasion, weather, and evolving personal taste.',
        highlights: [
          'Contextual awareness across weather, formal/casual events, and seasonal shifts',
          'Explainable evaluations showing why combinations harmonize',
          'Continuous learning from accepted, saved, and rejected outfits'
        ],
        icon: 'auto_awesome'
      },
      {
        title: 'KoColor Beauty & M·A·C Integration',
        badge: 'Major Commercial Expansion',
        summary: 'Connects every selected outfit directly to harmonious lipstick, blush, eyeshadow, and beauty recommendations across prestige brands.',
        highlights: [
          'Staged M·A·C Cosmetics path: curated product discovery → authorized catalog/affiliate → strategic brand integration',
          'Complements M·A·C virtual try-on by answering "what makeup works with this outfit?"',
          'Brand-independent multi-brand roadmap (M·A·C, Clinique, Bobbi Brown, NARS, Estée Lauder, Sephora 200+ brands / 13,000+ products)'
        ],
        icon: 'face_retouching_natural'
      }
    ],
    targetCustomers: [
      {
        group: 'Group A: Everyday Fashion Consumers',
        profile: 'Adults who want to get dressed faster and get more mileage out of their current wardrobe.',
        hook: 'Wardrobe Intelligence'
      },
      {
        group: 'Group B: Beauty & Cosmetics Consumers',
        profile: 'Shoppers looking to match lip, eye, and cheek shades seamlessly with their outfits.',
        hook: 'KoColor Beauty'
      },
      {
        group: 'Group C: Fashion Enthusiasts',
        profile: 'Style-forward consumers who enjoy color theory, palettes, and creative outfit experimentation.',
        hook: 'Mathematical Color Harmony'
      },
      {
        group: 'Group D: Stylists & Beauty Professionals',
        profile: 'Personal stylists, makeup artists, creators, and boutique operators managing client looks.',
        hook: 'KoColor Studio'
      }
    ],
    differentiation: [
      { capability: 'Color Analysis', positioning: 'Evaluates actual mathematical CIELAB / CIEDE2000 color relationships vs. static color seasons' },
      { capability: 'Outfit Creation', positioning: 'Builds outfits from real owned wardrobe inventory with rotation tracking' },
      { capability: 'Beauty Coordination', positioning: 'Matches makeup shades directly to the selected outfit and personal style' },
      { capability: 'Context & Weather', positioning: 'Factors real weather, occasions, and user intent into every recommendation' },
      { capability: 'Commerce Integration', positioning: 'Recommends specific missing pieces or cosmetics that complete an existing look' }
    ],
    revenueStreams: [
      {
        name: 'Premium Subscriptions (Plus & Studio)',
        type: 'Recurring SaaS',
        description: 'Freemium consumer tier (KoColor Plus) plus a dedicated professional stylist tier (KoColor Studio).',
        details: ['Expanded wardrobe capacity & multi-profile support', 'Advanced harmony analysis & KoColor Beauty recommendations', 'Stylist client wardrobes, lookbooks & exportable style reports']
      },
      {
        name: 'Cosmetics Affiliate Commerce',
        type: 'Commerce Referral',
        description: 'Qualifying purchase commissions from authorized beauty retailers and multi-brand affiliate networks.',
        details: ['Target Sephora affiliate network (200+ brands, 13,000+ products)', 'Authorized prestige beauty shopping handoffs', 'Transparent FTC affiliate labeling']
      },
      {
        name: 'Fashion Affiliate Commerce',
        type: 'Wardrobe-Gap Shopping',
        description: 'Targeted recommendations for a missing garment, shoe, or accessory that unlocks multiple new outfits.',
        details: ['High-intent discovery tied to actual owned pieces', 'Reduces returns and impulse clutter']
      },
      {
        name: 'Brand Partnerships & Co-Marketing',
        type: 'Enterprise Campaigns',
        description: 'Seasonal color collections and coordinated fashion-and-beauty showcases with prestige brands.',
        details: ['M·A·C Cosmetics as initial flagship brand outreach target', 'Sponsored collections strictly separated from organic harmony scores']
      },
      {
        name: 'Professional Services (KoColor Studio)',
        type: 'Pro B2B Tooling',
        description: 'Client wardrobe management, custom color palettes, and professional outfit evaluations for stylists and MUAs.',
        details: ['Multi-client workspaces & lookbook generation', 'Higher-ARPU pro subscription tier']
      }
    ],
    pricingToTest: [
      { plan: 'Free Tier', price: '$0', note: 'Core wardrobe cataloging & essential outfit recommendations' },
      { plan: 'KoColor Plus Monthly', price: '$5.99 / mo', note: 'Expanded wardrobe, advanced color math & cosmetics matching' },
      { plan: 'KoColor Plus Annual', price: '$39.99 / yr', note: 'Annual savings tier for everyday fashion & beauty users' },
      { plan: 'KoColor Studio Monthly', price: '$12.99 / mo', note: 'Pro tier for personal stylists, makeup artists & power users' }
    ],
    financialScenario: {
      disclaimer: 'Illustrative three-year business scenario only — not a forecast or existing commitment. Excludes app store fees, taxes, refunds, affiliate reversals, and operating costs.',
      assumptions: [
        'Average annual subscription revenue per paid user: $45–$48.',
        'Effective affiliate commission modeled at 5% on $60–$70 average order values.',
        'Brand partnership revenue begins in Year 2 only after commercial validation.'
      ],
      rows: [
        { metric: 'Average Monthly Active Users', year1: '3,000', year2: '12,000', year3: '40,000' },
        { metric: 'Paid Conversion Rate', year1: '3%', year2: '4%', year3: '5%' },
        { metric: 'Average Paid Subscribers', year1: '90', year2: '480', year3: '2,000' },
        { metric: 'Subscription Revenue', year1: '$4,050', year2: '$22,080', year3: '$96,000' },
        { metric: 'Affiliate Orders', year1: '500', year2: '3,000', year3: '10,000' },
        { metric: 'Affiliate Revenue', year1: '$1,500', year2: '$9,750', year3: '$35,000' },
        { metric: 'Brand Partnerships', year1: '$0', year2: '$7,500', year3: '$30,000' },
        { metric: 'Total Illustrative Revenue', year1: '$5,550', year2: '$39,330', year3: '$161,000', isHighlight: true }
      ],
      budgetOrUnitNotes: 'Capital discipline rule: prioritize product polish, curated cosmetics metadata, creator demos, and privacy/legal setup—defer expensive custom virtual try-on builds until cosmetics recommendation demand is proven.'
    },
    marketingCampaigns: [
      {
        name: 'Campaign 1: One Outfit, Multiple Looks',
        description: 'Visual demo showing one base garment paired with multiple harmonious makeup and accessory options backed by KoColor scoring.'
      },
      {
        name: 'Campaign 2: Your Wardrobe, Reinvented',
        description: 'Demonstrates generating fresh, wearable outfits strictly from items already hanging in a user’s closet—zero purchase required.'
      },
      {
        name: 'Campaign 3: Fashion Meets Beauty',
        description: 'Flagship visual campaign illustrating the seamless jump from outfit colors to coordinated lipstick, blush, and eye palettes.'
      }
    ],
    channels: ['Instagram, TikTok & Pinterest Visual Demos', 'YouTube Style & Color Theory Content', 'Fashion & Beauty Creators / MUAs', 'Personal Stylists & Boutique Partners', 'Google Play & Beauty Retail Affiliates'],
    partnerships: {
      title: 'Staged Prestige Beauty & Multi-Brand Commerce',
      targets: ['M·A·C Cosmetics (The Estée Lauder Companies)', 'Sephora Affiliate Network (200+ Brands / 13,000+ SKUs)', 'Clinique, Bobbi Brown, NARS & Too Faced'],
      approach: 'Launch independently with a curated authorized catalog first (Stage 1), approach M·A·C to complement their virtual try-on with outfit-to-makeup intelligence (Stage 2), and scale into brand-independent multi-brand commerce (Stage 3).'
    },
    roadmap: [
      {
        phase: 'Phase 1',
        title: 'Core Wardrobe & Styling Launch',
        objective: 'Deliver everyday outfits users genuinely want to wear.',
        deliverables: ['Frictionless wardrobe onboarding & color extraction', 'Harmony, contrast & silhouette grading pipeline', 'Weather, event & wardrobe rotation support']
      },
      {
        phase: 'Phase 2',
        title: 'Mathematical Intelligence Calibration',
        objective: 'Deepen recommendation accuracy and explainability.',
        deliverables: ['Intent fulfillment tuning & fashion math discrimination', 'Preference parsing & calibration test coverage', 'Explainable harmony breakdowns']
      },
      {
        phase: 'Phase 3',
        title: 'KoColor Beauty Expansion',
        objective: 'Extend mathematical color matching from garments to cosmetics.',
        deliverables: ['Cosmetics product & shade metadata models', 'Lipstick, eyeshadow & blush outfit matching', 'Personal makeup inventory tracking']
      },
      {
        phase: 'Phase 4',
        title: 'Brand Commerce',
        objective: 'Activate authorized affiliate and retail partnerships.',
        deliverables: ['M·A·C partnership outreach & Sephora affiliate integration', 'Authorized catalogs, availability & shopping handoffs', 'Campaign-ready look collections']
      },
      {
        phase: 'Phase 5',
        title: 'KoColor Studio',
        objective: 'Capture professional stylist and MUA demand.',
        deliverables: ['Client wardrobe workspaces & lookbook generator', 'Custom professional palettes', 'Pro subscription tier rollout']
      }
    ],
    first90Days: [
      {
        window: 'Days 1–30',
        title: 'Core Product Audit',
        focus: ['Audit existing beta & eliminate onboarding friction', 'Validate mathematical color & contrast scoring accuracy', 'Benchmark recommendation relevance and app speed']
      },
      {
        window: 'Days 31–60',
        title: 'Beauty Expansion Prototype',
        focus: ['Build curated authorized cosmetics catalog & shade models', 'Implement lipstick & outfit-to-makeup matching screens', 'Prototype shopping handoffs & validate with real consumers']
      },
      {
        window: 'Days 61–90',
        title: 'Market Validation',
        focus: ['Recruit fashion & beauty beta cohort and track acceptance rates', 'Test Plus/Studio pricing willingness', 'Prepare M·A·C outreach deck & eligible affiliate applications']
      }
    ],
    kpis: [
      { category: 'Recommendation Quality (North Star)', metrics: ['Outfit acceptance rate', 'Outfits saved vs. rejected', 'Intent fulfillment score', 'Wardrobe rotation effectiveness'] },
      { category: 'Product & Wardrobe Engagement', metrics: ['Wardrobe items / active user', 'WAU / MAU', 'D7 & D30 retention', 'Repeat styling sessions'] },
      { category: 'Cosmetics & Commerce', metrics: ['Cosmetics views & saves', 'Try-on / retailer link clicks', 'Premium MRR / ARR conversion', 'Qualified affiliate orders & brand revenue'] }
    ],
    complianceAndGovernance: [
      'Provide clear FTC affiliate disclosures on all shopping links; brand sponsorships must never secretly bias organic compatibility scores.',
      'Do not assume public brand virtual try-on pages or creator programs grant app-publisher API rights—negotiate formal data & catalog permissions.',
      'Apply privacy-by-design to user photos and wardrobe inventories with explicit consent, secure storage, retention limits, and instant deletion.'
    ],
    risks: [
      { risk: 'Camera lighting & fabric texture distorting color analysis', mitigation: 'Use controlled image processing, confidence scoring, and easy user shade correction.' },
      { risk: 'Digital shade swatches differing from real cosmetics finish', mitigation: 'Store authorized finish/undertone metadata and display clear shade disclaimers.' },
      { risk: 'Major brand API or partnership rejection', mitigation: 'Launch independently with curated datasets and multi-brand affiliate paths (e.g., Sephora).' },
      { risk: 'Crowded AI stylist / color-season market', mitigation: 'Win on deterministic math + owned wardrobe inventory + fashion-to-beauty completeness.' }
    ],
    strategicRecommendations: [
      { title: 'Prioritize Math-Backed Wardrobe + Beauty Over Generic AI Chat', detail: 'Deterministic CIELAB/CIEDE2000 harmony paired with owned closets creates a defensible moat.' },
      { title: 'Complement M·A·C Try-On Rather Than Rebuilding It', detail: 'Own the outfit-to-makeup intelligence layer and hand off to official shade try-on and checkout.' },
      { title: 'Stage Commerce Independently', detail: 'Never delay the independent KoColor launch waiting on enterprise brand partnership approvals.' }
    ],
    finalStrategyNote: 'Flagship candidate combining recurring subscription revenue, high-intent beauty & fashion affiliate commerce, and prestige brand partnerships powered by mathematical color intelligence.'
  },
  {
    id: 'goswift',
    name: 'GoSwift & Hummingbird Fuel',
    subtitle: 'Universal Caffeine Intelligence Platform & Integrated Microdose Spray',
    archetype: 'Physical-Digital Consumer Health & Commerce Ecosystem',
    sector: 'Health & Pharma',
    relatedCompanyId: 'hummingbird-fuel',
    icon: 'bolt',
    accentGradient: 'from-amber-500 via-rose-500 to-purple-500',
    accentBadgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    accentBorderClass: 'border-amber-200/80',
    sourceDocUrl: 'https://github.com/developerY/ProBase/blob/main/applications/goswift/Docs/BizDev/InitBizDev.md',
    brandPromise: 'GoSwift: Know Your Caffeine. Manage Your Energy. | Hummingbird Fuel: Energy All Day. Sleep at Night.',
    mission: 'Unify every daily caffeine source—coffee, tea, energy drinks, and precision microdoses—into one intelligent timeline that empowers better energy timing and protects restorative sleep.',
    vision: 'Establish GoSwift as the premier consumer caffeine intelligence platform, with Hummingbird Fuel as its signature proprietary microdose physical product.',
    executiveSummary: 'GoSwift operates as a hybrid software and physical-product ecosystem. Rather than building an app solely to sell a spray, GoSwift acquires a broad everyday audience as a free universal caffeine tracker (coffee, green tea, espresso, energy drinks + wearable sleep context) and seamlessly integrates Hummingbird Fuel as a first-class, measured microdose entry in the same unified ledger.',
    primaryMarketingMessage: 'Track Your Caffeine. Understand Your Energy.',
    acquisitionHook: 'Free Universal Caffeine Tracker (Every Coffee, Tea & Drink Counts)',
    commercialEngine: 'Hummingbird Fuel Physical Sales & Replenishment + GoSwift Plus Subscriptions + Retail Partnerships',
    marketContext: {
      heading: 'Why Caffeine Tracking Needs Physical-Digital Integration',
      points: [
        'Fragmented consumption: Adults consume coffee, tea, espresso, and energy drinks across the day with no single consolidated record.',
        'Timing blindness: Users rarely see estimated remaining active caffeine relative to bedtime and sleep quality.',
        'Competitive baseline: Existing trackers (Doze, Caffi, Caffeine App) already offer logging, decay curves, and WearOS tiles—so standalone tracking is not enough.',
        'Breakthrough combination: Universal beverage tracking + wearable sleep intelligence + an optional proprietary measured microdose product.'
      ]
    },
    pillars: [
      {
        title: 'Pillar 1: Universal Caffeine Tracking',
        badge: 'Mass-Market Acquisition',
        summary: 'Fast, comprehensive daily logging across coffee, green/black tea, espresso, energy drinks, and custom beverages.',
        highlights: [
          'Curated beverage database covering everyday coffee shops, teas, sodas, and custom entries',
          'Unified daily caffeine dashboard showing cumulative totals and source breakdown',
          'Valuable completely standalone—no spray purchase required to get daily utility'
        ],
        icon: 'local_cafe'
      },
      {
        title: 'Pillar 2: Caffeine & Sleep Intelligence',
        badge: 'Wearable Context & Retention',
        summary: 'Personal caffeine metabolism timeline connected to authorized Apple Health, Google Health Connect, and WearOS sleep context.',
        highlights: [
          'Estimated active caffeine decay curves and personalized sleep cutoff visibility',
          'Quick-glance WearOS smartwatch logging and optional schedule-aware reminders',
          'Safety-first design: never assumes fatigue requires more caffeine and never pushes users toward 400 mg daily reference limits'
        ],
        icon: 'bedtime'
      },
      {
        title: 'Pillar 3: Hummingbird Fuel Microdose System',
        badge: 'Proprietary Commercial Differentiator',
        summary: 'Optional measured-actuation caffeine spray integrated directly into the same unified caffeine ledger for precise afternoon control.',
        highlights: [
          'Single consolidated ledger (e.g., 7:30 AM Coffee 120 mg + 10:00 AM Green Tea 35 mg + 12:30 PM Espresso 65 mg + 2:30 PM Hummingbird Fuel 10 mg = 230 mg)',
          'Requires lab-verified, consistent mg-per-spray actuation specs before public scaling',
          'Seamless in-app reordering, multi-bottle bundles, flavor packs, and transparent replenishment'
        ],
        icon: 'medication_liquid'
      }
    ],
    targetCustomers: [
      {
        group: 'Group A: Everyday Coffee & Tea Consumers',
        profile: 'Broad entry audience drinking daily coffee, espresso, and green tea who want intake awareness.',
        hook: 'Universal Beverage Tracker'
      },
      {
        group: 'Group B: Caffeine-Conscious & Sleep-Focused Users',
        profile: 'Adults connecting afternoon caffeine timing to sleep quality and evening wind-down.',
        hook: 'Caffeine Decay & Sleep Cutoffs'
      },
      {
        group: 'Group C: Professionals & Knowledge Workers',
        profile: 'High-focus workers seeking steady afternoon energy without late-night jitters or sleep disruption.',
        hook: 'Fast Wearable Logging & Microdosing'
      },
      {
        group: 'Group D: Fitness & Active Lifestyle Consumers',
        profile: 'Athletes and active users timing caffeine alongside training and endurance sessions.',
        hook: 'Wearable Telemetry Sync'
      },
      {
        group: 'Group E: Hummingbird Fuel Buyers',
        profile: 'Dual-ecosystem customers purchasing the spray and logging measured doses in GoSwift.',
        hook: 'Unified Spray-to-App Ledger'
      }
    ],
    differentiation: [
      { capability: 'Everyday Beverages', positioning: 'Full coffee, tea, energy drink & custom beverage database' },
      { capability: 'Metabolism & Sleep', positioning: 'Personal caffeine timeline paired with authorized wearable sleep context' },
      { capability: 'Smartwatch Experience', positioning: 'Integrated WearOS & Apple Health / Health Connect ecosystem' },
      { capability: 'Physical Microdose Product', positioning: 'Proprietary Hummingbird Fuel measured spray built directly into the ledger' },
      { capability: 'Commercial Moat', positioning: 'Acquire broadly via free software; monetize deeply via proprietary physical commerce & replenishment' }
    ],
    revenueStreams: [
      {
        name: 'Hummingbird Fuel Product Sales',
        type: 'Primary Physical Commerce',
        description: 'Direct-to-consumer spray sales via web and in-app commerce ($7.99 reference 2 fl oz price pending unit-economics validation).',
        details: ['Single bottles, multi-bottle bundles & flavor starter kits', 'Reusable packaging & refill evaluation', 'Tracked strictly on per-bottle contribution margin']
      },
      {
        name: 'GoSwift Plus Premium Subscription',
        type: 'Recurring SaaS',
        description: 'Optional upgrade for deep historical analytics while keeping core tracking and safety guardrails free.',
        details: ['Extended history & advanced sleep correlations', 'Advanced wearable analytics & cloud sync', 'Never paywalls core safety information']
      },
      {
        name: 'Product Replenishment & Subscriptions',
        type: 'Repeat Commerce',
        description: 'Smart in-app low-bottle reminders and optional, transparently cancellable multi-pack refills.',
        details: ['Explicit opt-in only with one-tap cancel', 'Loyalty rewards & flavor preference memory']
      },
      {
        name: 'Retail & Coffee-Shop Partnerships',
        type: 'Omnichannel Distribution',
        description: 'Placement in fitness studios, gyms, outdoor retailers, specialty beverage shops, and independent cafes.',
        details: ['Coffee shops co-verify exact menu caffeine data', 'Point-of-sale physical bottle distribution']
      },
      {
        name: 'Commercial & Corporate Wellness',
        type: 'B2B Partnerships',
        description: 'Privacy-preserving wellness partnerships with fitness communities, sports orgs, and wearable ecosystems.',
        details: ['Strict opt-in consent and data minimization', 'Co-branded energy & sleep education programs']
      }
    ],
    pricingToTest: [
      { plan: 'GoSwift Free', price: '$0', note: 'Full beverage tracking, custom drinks, daily totals & basic timeline' },
      { plan: 'GoSwift Plus Monthly', price: '$3.99 / mo', note: 'Extended history, sleep correlations, advanced analytics & cloud sync' },
      { plan: 'GoSwift Plus Annual', price: '$29.99 / yr', note: 'Discounted annual subscription for daily power users' },
      { plan: 'Hummingbird Fuel (2 fl oz)', price: '$7.99 ref.', note: 'Current published reference price; optimize around full landed unit economics' }
    ],
    financialScenario: {
      disclaimer: 'Illustrative three-year gross revenue scenario only — not a sales forecast or profit projection. Excludes COGS, manufacturing, bottle/actuator, fulfillment, payment fees, marketing, legal, and taxes.',
      assumptions: [
        'Product sales modeled at $7.99 realized selling price per unit.',
        'Subscription revenue modeled at $3.99/month per average paying subscriber.',
        'Partnership revenue modeled post-validation starting in Year 2.'
      ],
      rows: [
        { metric: 'Average Monthly Active Users', year1: '2,500', year2: '10,000', year3: '35,000' },
        { metric: 'Premium Conversion Rate', year1: '3%', year2: '4%', year3: '5%' },
        { metric: 'Average Paid Subscribers', year1: '75', year2: '400', year3: '1,750' },
        { metric: 'Hummingbird Fuel Units Sold', year1: '2,500', year2: '8,000', year3: '25,000' },
        { metric: 'Product Sales Revenue', year1: '$19,975', year2: '$63,920', year3: '$199,750' },
        { metric: 'Subscription Revenue', year1: '$3,591', year2: '$19,152', year3: '$83,790' },
        { metric: 'Partnership Revenue', year1: '$0', year2: '$5,000', year3: '$20,000' },
        { metric: 'Total Illustrative Gross Revenue', year1: '$23,566', year2: '$88,072', year3: '$303,540', isHighlight: true }
      ],
      budgetOrUnitNotes: 'Unit Economics Formula: Bottle Revenue − Ingredients & Manufacturing − Bottle/Actuator − Packaging − Shipping/Fulfillment − Payment Fees − Discounts/Returns = Contribution Margin per Bottle. Repeat purchase rate is critical to lowering blended CAC.'
    },
    marketingCampaigns: [
      {
        name: 'Campaign 1: Everything Counts',
        description: 'Your coffee counts. Your green tea counts. Your espresso counts. Your Hummingbird Fuel counts. One application, one daily caffeine record.'
      },
      {
        name: 'Campaign 2: The Caffeine Timeline',
        description: 'Visual storytelling illustrating how morning and afternoon caffeine stack up toward bedtime—and how measured microdosing protects sleep.'
      }
    ],
    channels: ['App Store & Google Play (Organic Caffeine Search)', 'Coffee & Tea Community Partnerships', 'Fitness Studios, Gyms & Endurance Athletes', 'Short-Form Video & Creator Demos', 'Direct Web Store & In-App Replenishment'],
    partnerships: {
      title: 'Beverage Database, Retail & Fitness Distribution',
      targets: ['Independent Coffee Shops & Specialty Tea Brands', 'Fitness Studios, Gyms & Outdoor Sports Retailers', 'Wearable Communities & Corporate Wellness Programs'],
      approach: 'Launch GoSwift first to establish high-retention everyday beverage tracking, then leverage engaged users to drive retail pull-through and verified beverage-database partnerships.'
    },
    roadmap: [
      {
        phase: 'Stage 1',
        title: 'GoSwift Application Launch',
        objective: 'Build a loyal daily caffeine-tracking audience independently of the spray.',
        deliverables: ['Complete coffee, tea & custom beverage database', 'Visual caffeine decay timeline & sleep schedule setup', 'Verified WearOS & Health Connect / Apple Health stability']
      },
      {
        phase: 'Stage 2',
        title: 'Hummingbird Fuel Integration',
        objective: 'Convert active trackers into physical microdose customers seamlessly.',
        deliverables: ['Lab-verified mg-per-spray & total bottle specs', 'One-tap measured spray logging in unified caffeine ledger', 'In-app product catalog, ordering & reordering flows']
      },
      {
        phase: 'Stage 3',
        title: 'Distribution & Retail Expansion',
        objective: 'Scale omnichannel sales and repeat replenishment.',
        deliverables: ['Multi-bottle bundles & opt-in replenishment programs', 'Independent coffee shop & fitness studio retail distribution', 'Creator & corporate wellness partnerships']
      }
    ],
    first90Days: [
      {
        window: 'Days 1–30',
        title: 'Polish the Core App',
        focus: ['Validate coffee & tea database accuracy and custom entries', 'Refine visual caffeine timeline, notifications & WearOS sync', 'Complete Health Connect & privacy/security review']
      },
      {
        window: 'Days 31–60',
        title: 'Physical Product Integration',
        focus: ['Lock down verified mg-per-spray & bottle specifications', 'Build measured spray quick-add & unified daily ledger', 'Implement in-app commerce, order tracking & reordering']
      },
      {
        window: 'Days 61–90',
        title: 'Commercial Launch & Website Cleanup',
        focus: ['Update website messaging (remove stale dates & non-caffeine drug references)', 'Complete FDA labeling, claims & compliance review', 'Launch controlled acquisition & start cafe/retail outreach']
      }
    ],
    kpis: [
      { category: 'App & Caffeine Tracking', metrics: ['First caffeine log rate', 'Entries per active user', 'D7 & D30 retention', 'Database accuracy & crash-free rate'] },
      { category: 'Hummingbird Fuel Commerce', metrics: ['App-to-product conversion', 'Repeat purchase & replenishment rate', 'Contribution margin per bottle', 'Blended CAC & return rate'] },
      { category: 'Subscription & Trust', metrics: ['Free-to-Plus conversion & churn', 'MRR / ARR & ARPU', 'Play / App Store ratings', 'Zero privacy or labeling complaints'] }
    ],
    complianceAndGovernance: [
      'Publish exact, quality-tested milligrams of caffeine per spray actuation and total milligrams per bottle before scaling commerce.',
      'Tighten consumer website positioning: remove legacy ADHD/cancer drug microdosing copy and stale launch dates so consumer messaging stays strictly focused on caffeine.',
      'Comply with FDA labeling/claims review, adult-only targeting (no youth marketing), and treat 400 mg as a general reference—never an encouraged target.',
      'Adhere strictly to Google Health Connect minimum-permission policies, Apple Health rules, and evaluate FTC Health Breach Notification Rule applicability.'
    ],
    risks: [
      { risk: 'Inconsistent caffeine concentration per spray', mitigation: 'Require verified lab concentration and actuator dosing consistency testing prior to scale.' },
      { risk: 'Regulatory exposure on energy/health claims', mitigation: 'Obtain formal regulatory and legal review of formulation, labeling, and marketing copy.' },
      { risk: 'App users never converting to physical spray', mitigation: 'Make the free tracker valuable independently and monetize via Plus subscriptions alongside separate physical-commerce funnels.' },
      { risk: 'Inventory & fulfillment margin squeeze', mitigation: 'Start with controlled production runs and validate true per-bottle contribution margins before retail expansion.' }
    ],
    strategicRecommendations: [
      { title: 'Acquire Through Universal Tracking, Monetize Through Integration', detail: 'Every coffee and tea drinker is a potential GoSwift user; Hummingbird Fuel converts engaged users into proprietary physical-product revenue.' },
      { title: 'Lock Verified Spray Dosage Before Paid Acquisition', detail: 'Exact mg-per-spray specs are mandatory for ledger integrity, labeling, and user safety.' },
      { title: 'Keep Consumer Positioning 100% Caffeine-Focused', detail: 'Separate broader clinical pharmacology R&D from the GoSwift / Hummingbird Fuel consumer brand.' }
    ],
    finalStrategyNote: 'Launch sequence: (1) GoSwift Caffeine Tracker → (2) Caffeine & Wearable Intelligence → (3) Optional Hummingbird Fuel Microdose Integration → (4) Repeat Replenishment & Retail Distribution.'
  }
];

export interface PortfolioBizDevStatus {
  companyId: string;
  companyName: string;
  sector: string;
  commercialModel: string;
  partnershipFocus: string;
  bizDevPlanId?: BizDevPlan['id'];
}

export const PORTFOLIO_BIZDEV_MATRIX: PortfolioBizDevStatus[] = [
  {
    companyId: 'ashwave',
    companyName: 'SeaWeed Finance / AshWave',
    sector: 'Banking, Money & Blockchain',
    commercialModel: 'Freemium SaaS + Credit Union Referrals + FinTech Infrastructure',
    partnershipFocus: 'Credit unions, card issuers & distributed settlement partners',
    bizDevPlanId: 'seaweed'
  },
  {
    companyId: 'kocolor',
    companyName: 'KoColor / LunaSea',
    sector: 'Fashion & Cosmetics',
    commercialModel: 'Plus & Studio Subscriptions + Beauty/Fashion Affiliate + Brand Deals',
    partnershipFocus: 'M·A·C Cosmetics, Sephora affiliate network & prestige beauty brands',
    bizDevPlanId: 'kocolor'
  },
  {
    companyId: 'hummingbird-fuel',
    companyName: 'GoSwift / Hummingbird Fuel',
    sector: 'Health & Pharma',
    commercialModel: 'D2C Physical Spray + Replenishment + GoSwift Plus Subscriptions',
    partnershipFocus: 'Specialty coffee shops, gyms, fitness studios & beverage retailers',
    bizDevPlanId: 'goswift'
  },
  {
    companyId: 'ylabz',
    companyName: 'YLabZ',
    sector: 'R&D, Design & Deep Hardware',
    commercialModel: 'IP Licensing, Joint R&D Co-Development & Venture Spin-Outs',
    partnershipFocus: 'Enterprise AI/ML labs, biosensor OEMs & university research partners'
  },
  {
    companyId: 'gnseven',
    companyName: 'G.N.Seven',
    sector: 'R&D, Design & Deep Hardware',
    commercialModel: 'Product Incubation, Rapid Prototyping & Platform Licensing',
    partnershipFocus: 'Mobile/WearOS ecosystems & consumer hardware studio alliances'
  },
  {
    companyId: 'zoeware',
    companyName: 'ZoeWare',
    sector: 'Spatial AR / VR',
    commercialModel: 'Enterprise XR Licensing, Spatial Health Apps & B2B Environments',
    partnershipFocus: 'visionOS / Android XR hardware makers, wellness & education institutions'
  },
  {
    companyId: 'swift-ai-ad',
    companyName: 'Swift AI Ad Agency',
    sector: 'Advertising & Media',
    commercialModel: 'Generative Campaign Retainers & Usage-Based Multi-Variant Production',
    partnershipFocus: 'D2C brands, retail malls (FAPA edge) & media buying networks'
  },
  {
    companyId: 'rxdigita',
    companyName: 'RxDigita',
    sector: 'Health & Pharma',
    commercialModel: 'Clinical AI SaaS, Pharmacometrics Licensing & Adherence Platforms',
    partnershipFocus: 'Digital health clinics, pharmaceutical researchers & pharmacy networks'
  },
  {
    companyId: 'zoewear',
    companyName: 'ZoeWear',
    sector: 'Fashion & Cosmetics',
    commercialModel: 'Smart Apparel D2C + Biometric Telemetry Subscription',
    partnershipFocus: 'Conductive textile mills, luxury fashion houses & wearable sensor OEMs'
  },
  {
    companyId: 'zoenude',
    companyName: 'ZoeNude',
    sector: 'Fashion & Cosmetics',
    commercialModel: 'Clean Bio-Cosmetics D2C + Skin-Tone Adaptive Apparel Drops',
    partnershipFocus: 'Clean formulation labs, inclusive beauty retailers & KoColor Beauty'
  },
  {
    companyId: 'ashbike',
    companyName: 'AshBike',
    sector: 'Transportation',
    commercialModel: 'Electric Mobility Hardware Sales + Connected Fleet & Carbon Eco-Rewards',
    partnershipFocus: 'Frame manufacturers, urban fleet operators & clean-transit programs'
  },
  {
    companyId: 'zoebike',
    companyName: 'ZoeBike',
    sector: 'Transportation',
    commercialModel: 'Biometric Commuter E-Bike Sales + Corporate Wellness Transit',
    partnershipFocus: 'Employer commuter programs, smart city bike corridors & wearable apps'
  },
  {
    companyId: 'seacatz',
    companyName: 'SeaCatz',
    sector: 'Transportation',
    commercialModel: 'Hydro-Electric Watercraft Builds, Marina Fleets & Autonomous Marine Tech',
    partnershipFocus: 'Coastal marinas, eco-tourism operators & marine battery suppliers'
  },
  {
    companyId: 'zoerobo',
    companyName: 'ZoeRobo',
    sector: 'Robotics & Edge',
    commercialModel: 'Assistive Robotics Hardware + Robotics.rs Edge Autonomy Licensing',
    partnershipFocus: 'Assisted living facilities, home security integrators & actuator OEMs'
  },
  {
    companyId: 'babymonster',
    companyName: 'Seven Agentic LLM',
    sector: 'AI & Agentic LLM',
    commercialModel: 'Multi-Agent Orchestration API & Enterprise Cognitive Workflows',
    partnershipFocus: 'Cloud compute providers & enterprise workflow automation teams'
  },
  {
    companyId: 'swiftmonster',
    companyName: 'SwiftMonster',
    sector: 'Sport & Fitness',
    commercialModel: 'Performance Athletic Hardware & Biomechanical Training Platforms',
    partnershipFocus: 'Athletic training centers, sports science labs & specialty gear retailers'
  }
];
