export const MOCK_CONSUMER_INTEL = {
  overviewKpis: {
    brandSentiment: {
      value: 74,
      scoreChange: +6,
      reason: 'Positive reviews for Onion Hair Oil up 22% on Flipkart; Instagram UGC mentions broadly favourable.',
    },
    consumerConfidence: {
      value: 68,
      scoreChange: -4,
      reason: 'Vitamin C serum complaints around stickiness rose this week, softening trust signals on Amazon.',
    },
    emergingOpportunity: {
      value: 81,
      scoreChange: +9,
      reason: 'Search volume for tinted SPF and gentle baby wash is growing; no dominant brand owns the space yet.',
    },
    competitivePressure: {
      value: 63,
      scoreChange: +11,
      reason: "Competitors Minimalist and Plum increased ad spend by ~30% this week, targeting Mamaearth's core Vitamin C audience.",
    },
  },
  
  secondaryKpis: {
    immediateReview: { value: 4, label: 'High-risk consumer shifts', riskValue: '$1,920' },
    messagingOpps: { value: 6, label: 'New testable angles', upside: '$2,340' },
    unmetJobs: { value: 5, label: 'White space candidates', growth: '+14% category fit' },
  },

  consumerPulseFeed: [
    {
      id: 'PULSE-1',
      severity: 'RED',
      category: 'PRODUCT TRUST',
      headline: 'Vitamin C serum reviews show rising concern around stickiness and irritation in humid climates.',
      delta: '-18% sentiment delta',
      ctaText: 'Investigate Themes',
      severityText: 'CRITICAL',
    },
    {
      id: 'PULSE-2',
      severity: 'AMBER',
      category: 'PLATFORM NARRATIVE SHIFT',
      headline: 'YouTube creators praise visible glow outcomes, while website reviews ask for better texture and less tackiness.',
      ctaText: 'Compare Platforms',
      severityText: 'REVIEW',
    },
    {
      id: 'PULSE-3',
      severity: 'BLUE', // using standard blue for growth mapping
      category: 'WHITESPACE SIGNAL',
      headline: 'Search and conversation volume around tinted sunscreen for Indian skin tones is rising.',
      ctaText: 'Explore Opportunity',
      severityText: 'GROWTH',
    },
    {
      id: 'PULSE-4',
      severity: 'BLUE',
      category: 'MESSAGE SIGNAL',
      headline: "Millennial mothers respond strongly to 'safe for everyday use' over 'natural ingredients' for baby skin products.",
      ctaText: 'Open Message Lab',
      severityText: 'GROWTH',
    }
  ],

  snapshotWidgets: {
    risingJobs: [
      'Stop hair fall without harsh chemicals',
      'Brighten skin without irritation',
      'Everyday sunscreen that does not leave white cast',
      'Gentle baby care for sensitive skin'
    ],
    complaintThemes: [
      'sticky texture',
      'smell too strong',
      'slow visible results',
      'packaging leakage'
    ],
    pullDrivers: [
      'toxin-free trust',
      'ingredient-led purchase',
      'visible results',
      'good for daily use'
    ]
  },

  productRanges: [
    'All',
    'Onion',
    'Ubtan',
    'Vitamin C',
    'Tea Tree',
    'Baby Care',
    'Sunscreen'
  ],

  platforms: [
    'Website Reviews',
    'Instagram',
    'YouTube',
    'Reddit',
    'Google Trends',
    'Meta Ad Library',
    'Google Ads Transparency'
  ],

  sentimentTrends: [
    { date: 'Mon', Onion: 72, Ubtan: 81, VitaminC: 69, TeaTree: 74 },
    { date: 'Tue', Onion: 74, Ubtan: 80, VitaminC: 67, TeaTree: 76 },
    { date: 'Wed', Onion: 75, Ubtan: 79, VitaminC: 64, TeaTree: 77 },
    { date: 'Thu', Onion: 77, Ubtan: 82, VitaminC: 62, TeaTree: 79 },
    { date: 'Fri', Onion: 78, Ubtan: 84, VitaminC: 60, TeaTree: 80 },
    { date: 'Sat', Onion: 78, Ubtan: 85, VitaminC: 58, TeaTree: 80 },
    { date: 'Sun', Onion: 79, Ubtan: 86, VitaminC: 55, TeaTree: 81 },
  ],
  
  signalMix: [
    { name: 'Website Reviews', value: 45 },
    { name: 'YouTube', value: 25 },
    { name: 'Instagram', value: 35 },
    { name: 'Reddit', value: 15 },
    { name: 'Google Trends', value: 60 },
  ],

  productTabSummary: {
    range: 'Onion Hair Range',
    sentiment: 78,
    primaryJob: 'Stop hair fall without harsh chemicals',
    strongestPull: 'visible hair fall reduction',
    mainPush: 'frustration with chemical-heavy oils / lack of results',
    mainComplaint: 'greasy feel / slow results for some users',
    usagePatterns: [
      'used 2-3 times weekly before wash',
      'paired with onion shampoo',
      'used during postpartum hair fall',
      'used for long-term regrowth expectations'
    ]
  },

  themeBreakdowns: [
    { theme: 'Hair fall reduction', volume: 'High', sentiment: 82, platforms: 'Insta, Web', momentum: 'Rising', evidence: 'High' },
    { theme: 'Hair regrowth expectations', volume: 'Medium', sentiment: 65, platforms: 'YouTube, Web', momentum: 'Flat', evidence: 'Med' },
    { theme: 'Greasy texture', volume: 'High', sentiment: 41, platforms: 'Web', momentum: 'Rising', evidence: 'High' },
    { theme: 'Smell tolerance', volume: 'Med', sentiment: 58, platforms: 'Reddit, Web', momentum: 'Flat', evidence: 'Low' },
    { theme: 'Routine consistency', volume: 'Low', sentiment: 75, platforms: 'Insta', momentum: 'Flat', evidence: 'Low' },
    { theme: 'Visible time to results', volume: 'High', sentiment: 48, platforms: 'Web, YouTube', momentum: 'Rising', evidence: 'High' }
  ],

  aspectSentiments: [
    { name: 'Efficacy', score: 85, distribution: { pos: 82, neu: 10, neg: 8 }, mentions: '2.4k' },
    { name: 'Safety/Trust', score: 92, distribution: { pos: 90, neu: 8, neg: 2 }, mentions: '3.1k' },
    { name: 'Price/Value', score: 76, distribution: { pos: 60, neu: 32, neg: 8 }, mentions: '1.8k' },
    { name: 'Availability', score: 88, distribution: { pos: 85, neu: 10, neg: 5 }, mentions: '900' },
    { name: 'Smell', score: 58, distribution: { pos: 35, neu: 45, neg: 20 }, mentions: '4.2k' },
    { name: 'Texture', score: 45, distribution: { pos: 25, neu: 40, neg: 35 }, mentions: '5.1k' },
    { name: 'Packaging', score: 60, distribution: { pos: 40, neu: 40, neg: 20 }, mentions: '1.2k' },
  ],

  pushPull: {
    push: [
      'current products feel chemical-heavy',
      'fear of hair damage',
      'weak results from alternatives'
    ],
    pull: [
      'natural positioning',
      'ingredient familiarity',
      'toxin-free trust',
      'social proof'
    ],
    emotional: [
      'feel like a responsible parent',
      'feel safer choosing daily-use skincare',
      'feel smart about ingredient-led beauty',
      'feel aligned with sustainability values'
    ]
  },

  platformSummary: [
    { name: 'Website Reviews', volume: '14.2K', sentiment: '64 / 100', topTheme: 'Texture & Usage' },
    { name: 'Instagram', volume: '2.8M reach', sentiment: '88 / 100', topTheme: 'Lifestyle & Glow' },
    { name: 'YouTube', volume: '450K views', sentiment: '78 / 100', topTheme: 'Routines & Proof' },
    { name: 'Google Trends', volume: 'High', sentiment: 'Rising', topTheme: 'Category Searches' },
  ],

  narrativeMatrix: [
    { theme: 'white cast', web: 'Major objection area', insta: 'Visual proof combats it', yt: 'Review focal point', search: 'Rising "no white cast sunscreen"', meaning: 'Must prove transparency instantly' },
    { theme: 'sticky texture', web: 'Climate-driven returns', insta: 'Not visible in statics', yt: 'Application tests focus', search: 'Low volume', meaning: 'Needs reformulation or expectation setting' },
    { theme: 'visible glow', web: 'Delayed praise', insta: 'Primary desirability hook', yt: 'Before/after anchor', search: 'Baseline expectation', meaning: 'Hero benefit to lead with' },
    { theme: 'onion smell', web: 'Tolerance heavily discussed', insta: 'Addressed gently', yt: 'Addressed defensively', search: 'High specific queries', meaning: 'Address head-on or neutralize' }
  ],

  competitors: [
    { name: 'Minimalist', strength: 'Actives & barrier', sentiment: 84, momentum: 'Rising', threat: 'High' },
    { name: 'Himalaya', strength: 'Herbals value', sentiment: 72, momentum: 'Flat', threat: 'Med' },
    { name: 'Biotique', strength: 'Ayurvedic legacy', sentiment: 68, momentum: 'Declining', threat: 'Low' },
    { name: 'WOW Skin Science', strength: 'Ingredient mimics', sentiment: 71, momentum: 'Flat', threat: 'High' },
    { name: 'The Moms Co', strength: 'Clean baby', sentiment: 79, momentum: 'Flat', threat: 'High' },
    { name: 'Lakmé', strength: 'Mass beauty', sentiment: 76, momentum: 'Rising', threat: 'Med' },
  ],

  competitorKPIs: { tracked: 8, newClaims: 12, pressureAlerts: 3, overlapCategories: 5 },

  competitorWinsLoses: {
    wins: [
      'natural ingredient recall',
      'toxin-free trust',
      'emotional brand goodness',
      'baby-safe association'
    ],
    loses: [
      'clinical credibility',
      'advanced skincare actives',
      'texture sophistication in some ranges',
      'premium efficacy perception in some cohorts'
    ]
  },

  unmetJobs: [
    {
      title: 'Tinted sunscreen for Indian skin tones without white cast',
      direction: 'Rising',
      ownership: 'Medium',
      evidence: 'search + reviews + creator chatter',
      action: 'test claim and landing angle'
    },
    {
      title: 'Barrier-support skincare for sensitive humid-climate users',
      direction: 'Rising',
      ownership: 'Stronger with Minimalist',
      evidence: 'climate-based support metrics',
      action: 'evaluate product gap vs message gap'
    },
    {
      title: 'Baby care for parents seeking ultra-gentle daily-use trust',
      direction: 'Stable',
      ownership: 'Moderate',
      evidence: 'community chatter, unboxing clips',
      action: 'refine safety-first communication'
    },
    {
      title: 'Hair fall solution with faster visible proof',
      direction: 'High',
      ownership: 'High',
      evidence: 'churned users, Web reviews',
      action: 'improve proof and expectation setting'
    }
  ],

  searchBackedOpportunities: [
    { query: '"sunscreen for acne prone skin no white cast"', intent: 'High-Intent Purchasing', volume: '+42% MoM', gap: 'High - Mostly Western Brands Ranking', action: 'Spin up dedicated SEO landing page' },
    { query: '"onion hair oil vs rosemary oil for hair growth"', intent: 'Comparison & Discovery', volume: '+85% MoM', gap: 'Medium - Unclaimed narrative', action: 'Deploy comparison advertorial' },
    { query: '"is salicylic acid serum safe for teenagers"', intent: 'Safety Validation', volume: '+30% MoM', gap: 'High - Reddit dominance, no brand authority', action: 'Create educational content series' }
  ],

  fastTestAngles: [
    { angle: 'The "Sweat-Proof" Vitamin C Test', rationale: 'Directly combats the sticky texture complaints during summer.', format: 'UGC Video', urgency: 'High' },
    { angle: 'Stop hiding your hair fall in the shower drain', rationale: 'Emotional hook addressing the specific moment of anxiety.', format: 'Static Image', urgency: 'Medium' },
    { angle: 'Skincare that actually respects the Indian climate', rationale: 'Positions brand natively against imported Western formulations.', format: 'Carousel', urgency: 'High' },
    { angle: 'No 15-step routines. Just 3 steps that work.', rationale: 'Taps into anti-complexity sentiment rising on Reddit.', format: 'Text-heavy Image', urgency: 'Medium' },
    { angle: 'Moms verify the label, so you don\'t have to', rationale: 'Re-frames "toxin free" into community trust.', format: 'UGC Video', urgency: 'High' },
    { angle: 'The exact amount of Ubtan you actually need', rationale: 'Educational hook driving product usage frequency.', format: 'Reel / Short', urgency: 'Low' }
  ],

  marketingHandoffQueue: [
    { insight: 'Sticky texture concern on Vitamin C in humid conditions', range: 'Vitamin C', matters: 'Driving 40% of returns', action: 'Update copy expectations', channel: 'Landing Page', status: 'Pending' },
    { insight: 'White cast search interest rising in sunscreen category', range: 'Sunscreen', matters: 'Missed keyword opps', action: 'Test anti-whitecast claim', channel: 'Meta / Search', status: 'In Progress' },
    { insight: 'Parents prefer "safe everyday use" over "natural ingredients"', range: 'Baby', matters: 'Core positioning shift', action: 'A/B test core hooks', channel: 'Meta', status: 'Pending' },
    { insight: 'Onion range users want faster proof', range: 'Onion', matters: 'LTV expansion risk', action: 'Drip campaign proof', channel: 'Email', status: 'Pending' }
  ],

  newAdCandidates: [
    { hook: '"Daily hair fall care that does not feel harsh"', signal: 'Chemical burn-out trend', audience: 'Urban Gen Z', platform: 'Meta', outcome: 'Boost early engagement CTR' },
    { hook: '"Glow that feels light, not sticky"', signal: 'Humid climate complaints', audience: 'Tier 2 Value Seekers', platform: 'Meta', outcome: 'Lower CPA' },
    { hook: '"Sunscreen made for Indian skin tones"', signal: 'White cast frustration', audience: 'All', platform: 'YouTube', outcome: 'Higher conversion' },
    { hook: '"Baby care parents can trust every day"', signal: 'Fear of toxins', audience: 'Millennial Mothers', platform: 'Meta/Insta', outcome: 'Higher brand lift' }
  ],

  existingAdBriefs: [
    { adName: 'Summer Sunscreen Advantage Base', signal: 'White-cast insight', keep: 'UVA/UVB framing', remove: '"Invisible formula" generic text', testNext: '"No white cast on any skin tone"' },
    { adName: 'Vitamin C Super Serum Flow', signal: 'Humid weather complaints', keep: 'Glow metric claims', remove: 'Heavy hydration phrasing', testNext: '"Lightweight glow for humid days"' },
    { adName: 'Baby Natural Care Routine', signal: 'Safety vs natural semantic shift', keep: 'Ingredient lists', remove: '"100% natural" hero text', testNext: '"Daily-safe trust"' }
  ]
}
