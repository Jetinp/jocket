export type IntegrationStatus = 'connected' | 'disconnected' | 'syncing' | 'error'

export interface Integration {
  id: string
  name: string
  category: 'Advertising' | 'Analytics' | 'Commerce' | 'Messaging' | 'Research'
  status: IntegrationStatus
  description: string
  iconUrl: string
  lastSync?: string
  accountsConnected?: number
  apiUrl: string
  dataConsumed: string[]
  syncFrequency: string
  tooltipText: string
}

export const initialIntegrations: Integration[] = [
  {
    id: 'meta-ads',
    name: 'Meta Ads',
    category: 'Advertising',
    status: 'connected',
    description: 'Sync campaigns, ad sets, ads, and performance metrics\nfrom Facebook and Instagram.',
    iconUrl: 'https://logo.clearbit.com/meta.com',
    lastSync: '10 mins ago',
    accountsConnected: 3,
    apiUrl: 'Meta Marketing API v19.0\n(graph.facebook.com/v19.0)',
    dataConsumed: [
      'Campaign names, objectives, status, and daily budget',
      'Ad set targeting: age, gender, location, interests, custom audiences',
      'Ad creative IDs, names, thumbnail URLs, and copy text',
      'Impressions, reach, clicks, CTR, CPC, CPM per ad',
      'Purchase events, ROAS, cost per purchase (via Pixel)',
      'Frequency, relevance score, and quality rankings',
      'Spend by day, ad set, placement (Feed, Stories, Reels)'
    ],
    syncFrequency: 'Every 15 minutes (live campaigns)\nDaily full backfill at 2:00 AM',
    tooltipText: 'Used to power ROAS tracking, creative fatigue detection, audience overlap alerts, and budget pacing insights in your Morning Brief and Command Center.'
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    category: 'Advertising',
    status: 'connected',
    description: 'Track search, display, and video campaigns\nalongside conversion data.',
    iconUrl: 'https://logo.clearbit.com/google.com',
    lastSync: '15 mins ago',
    accountsConnected: 1,
    apiUrl: 'Google Ads API v16\n(googleads.googleapis.com/v16)',
    dataConsumed: [
      'Campaign type, status, bidding strategy, and budget',
      'Ad group names, keywords, match types, and Quality Scores',
      'Impressions, clicks, CTR, average CPC, average position',
      'Conversion actions, conversion rate, cost per conversion',
      'Search impression share and lost impression share',
      'Video view rate and average watch time (YouTube campaigns)',
      'Geographic and device performance breakdown'
    ],
    syncFrequency: 'Every 15 minutes (active campaigns)\nDaily full backfill at 2:30 AM',
    tooltipText: 'Used to track keyword performance, Quality Score drops, and cross-platform spend efficiency alongside your Meta campaigns.'
  },
  {
    id: 'tiktok-ads',
    name: 'TikTok Ads',
    category: 'Advertising',
    status: 'disconnected',
    description: 'Import creative performance and audience engagement\nmetrics from TikTok.',
    iconUrl: 'https://logo.clearbit.com/tiktok.com',
    apiUrl: 'TikTok Marketing API v1.3\n(business-api.tiktok.com/open_api/v1.3)',
    dataConsumed: [
      'Campaign and ad group status, budget, and schedule',
      'Creative video metrics: views, watch time, completion rate',
      'Clicks, CTR, CPC, CPM per ad',
      'Conversion events: purchases, add-to-cart, initiate checkout',
      'Audience demographics: age, gender, interest categories',
      'Placement performance: TopView, In-Feed, Brand Takeover',
      'Creative fatigue score and frequency per unique user'
    ],
    syncFrequency: 'Every 30 minutes once connected\nDaily full backfill at 3:00 AM',
    tooltipText: 'Used to compare creative performance across platforms and detect when a format outperforms your Meta creatives.'
  },
  {
    id: 'amazon-ads',
    name: 'Amazon Ads',
    category: 'Advertising',
    status: 'disconnected',
    description: 'Pull sponsored products and brand metrics directly\nfrom Amazon Seller Central.',
    iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    apiUrl: 'Amazon Advertising API v3\n(advertising.amazon.com/API/3)',
    dataConsumed: [
      'Sponsored Products: impressions, clicks, spend, sales, ACOS',
      'Sponsored Brands: click-through rate and new-to-brand orders',
      'Keyword bid performance and search term report',
      'Product ASIN-level conversion rate and detail page views',
      'Return on Ad Spend (ROAS) by campaign and ad group',
      'Competitor share of voice by keyword category',
      'Budget caps and pacing by portfolio'
    ],
    syncFrequency: 'Every 1 hour once connected\nDaily full backfill at 4:00 AM',
    tooltipText: 'Used to track ACOS trends, sponsored product ROAS, and competitive keyword share alongside your Meta spend.'
  },
  {
    id: 'shopify',
    name: 'Shopify',
    category: 'Commerce',
    status: 'connected',
    description: 'Sync order volume, refunds, product catalog,\nand customer lifetime value data.',
    iconUrl: 'https://cdn.worldvectorlogo.com/logos/shopify.svg',
    lastSync: '1 hour ago',
    accountsConnected: 1,
    apiUrl: 'Shopify Admin REST API 2024-01\n(your-store.myshopify.com/admin/api/2024-01)',
    dataConsumed: [
      'Orders: order ID, revenue, product SKUs, quantity, discount codes',
      'Refunds and cancellations by product and order',
      'Customer records: first order date, order count, total spend (LTV)',
      'Product catalog: titles, variants, prices, inventory levels',
      'Checkout abandonment events and recovery rate',
      'UTM attribution on orders (source, medium, campaign)',
      'Subscription and repeat purchase rate by product'
    ],
    syncFrequency: 'Every 1 hour (order events)\nReal-time webhooks for new orders and refunds',
    tooltipText: 'Used to calculate true ROAS by matching ad spend to actual orders, and to track customer LTV across campaigns.'
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics 4',
    category: 'Analytics',
    status: 'disconnected',
    description: 'Integrate deep site session data and web\nconversion events.',
    iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Google_Analytics_icon_%282023%29.svg/1024px-Google_Analytics_icon_%282023%29.svg.png',
    apiUrl: 'Google Analytics Data API v1\n(analyticsdata.googleapis.com/v1beta)',
    dataConsumed: [
      'Sessions, users, new users by source, medium, and campaign',
      'Engagement rate, average session duration, bounce rate',
      'Page views and scroll depth per landing page',
      'Conversion events: purchases, sign-ups, add-to-cart',
      'E-commerce: revenue, transaction count, average order value',
      'Funnel visualisation: session → product view → checkout → purchase',
      'Device and browser breakdown for conversion rate'
    ],
    syncFrequency: 'Every 30 minutes once connected\nDaily full backfill at 3:30 AM',
    tooltipText: 'Used to diagnose landing page drop-offs, measure post-click behaviour, and correlate session quality with ad performance.'
  },
  {
    id: 'klaviyo',
    name: 'Klaviyo',
    category: 'Messaging',
    status: 'disconnected',
    description: 'Sync email and SMS flows to correlate\nbroader retargeting performance.',
    iconUrl: 'https://a.storyblok.com/f/116532/1218x1218/df87a2ea5b/klaviyo-logo.png',
    apiUrl: 'Klaviyo REST API v2024-02-15\n(a.klaviyo.com/api)',
    dataConsumed: [
      'Email campaign metrics: open rate, click rate, unsubscribe rate',
      'Flow performance: revenue per recipient, conversion rate by step',
      'SMS delivery rate, opt-out rate, click-through rate',
      'Segment membership and list growth rate',
      'Revenue attributed to email and SMS per campaign',
      'Abandoned cart flow recovery rate and revenue recovered',
      'Profile suppression counts and deliverability health score'
    ],
    syncFrequency: 'Every 1 hour once connected\nDaily full backfill at 5:00 AM',
    tooltipText: 'Used to attribute email-assisted revenue to ad campaigns and identify audiences to exclude from paid retargeting.'
  },
  {
    id: 'reddit-scraper',
    name: 'Reddit Organic Scraper',
    category: 'Research',
    status: 'connected',
    description: 'Listen to unvarnished consumer opinions\nfrom skincare and beauty subreddits.',
    iconUrl: 'https://logo.clearbit.com/reddit.com',
    lastSync: '10 mins ago',
    accountsConnected: 1,
    apiUrl: 'Reddit API v2\n(oauth.reddit.com)',
    dataConsumed: [
      'Subreddit keyword mentions (e.g. Mamaearth, Vitamin C)',
      'Sentiment analysis on comments and replies',
      'Upvote velocity on product-related threads',
      'Complaint clustering and extraction',
      'Emerging skincare trends (e.g. barrier repair, slugs)'
    ],
    syncFrequency: 'Every 1 hour',
    tooltipText: 'Used to power the Consumer Intel whitespace analysis and detect rising category complaints.'
  },
  {
    id: 'instagram-organic',
    name: 'Instagram Organic Scraper',
    category: 'Research',
    status: 'connected',
    description: 'Track competitor and influencer claims\nfrom Instagram reels and posts.',
    iconUrl: 'https://logo.clearbit.com/instagram.com',
    lastSync: '15 mins ago',
    accountsConnected: 1,
    apiUrl: 'Instagram Graph API v19\n(graph.instagram.com)',
    dataConsumed: [
      'Mention volume and sentiment across hashtags',
      'Competitor visual claims and text overlays',
      'Influencer tone vs. brand tone analysis',
      'Engagement rate on product feature posts',
    ],
    syncFrequency: 'Every 3 hours',
    tooltipText: 'Used to map the Instagram narrative matrix and track competitor claim frequency.'
  },
  {
    id: 'website-reviews',
    name: 'Website Reviews Aggregator',
    category: 'Research',
    status: 'connected',
    description: 'Aggregate verified purchase reviews\nfrom D2C and marketplace sites.',
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/9374/9374665.png',
    lastSync: '1 hour ago',
    accountsConnected: 1,
    apiUrl: 'Custom Webhook\n(api.yotpo.com / api.stamped.io)',
    dataConsumed: [
      'Star rating distributions over time',
      'Text extraction for product aspects (texture, smell, efficacy)',
      'Refund/return correlation with review text',
      'Before/after image tag rates'
    ],
    syncFrequency: 'Nightly batch at 1:00 AM',
    tooltipText: 'Used to generate the Product Insights sentiment matrix and match marketing claims to product realities.'
  }
]
