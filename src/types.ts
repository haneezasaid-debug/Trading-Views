export type CategoryFilter = 
  | 'all'
  | 'crypto'
  | 'futures'
  | 'forex'
  | 'bonds'
  | 'stocks'
  | 'etfs';

export type NavTab = 
  | 'products'
  | 'community'
  | 'markets'
  | 'news'
  | 'brokers';

export interface SparklinePoint {
  time: string;
  value: number;
}

export interface MarketItem {
  id: string;
  symbol: string;
  name: string;
  category: CategoryFilter;
  price: number;
  change: number;
  changePercent: number;
  badgeText?: string;
  badgeBg?: string;
  badgeTextColor?: string;
  logoType?: 'nvidia' | 'apple' | 'microsoft' | 'tesla' | 'amazon' | 'google' | 'meta' | 'number' | 'crypto' | 'generic';
  logoColor?: string;
  subTitle?: string;
  region?: string;
  flag?: string;
  sparkline: number[];
  volume?: string;
  marketCap?: string;
  high52?: number;
  low52?: number;
  open?: number;
  high?: number;
  low?: number;
  peRatio?: number;
  technicalSentiment?: 'Strong Buy' | 'Buy' | 'Neutral' | 'Sell' | 'Strong Sell';
}

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  time: string;
  category: string;
  snippet: string;
  url?: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  time: string;
  title: string;
  symbol: string;
  sentiment: 'Bullish' | 'Bearish';
  likes: number;
  comments: number;
  body: string;
}

export interface BrokerItem {
  id: string;
  name: string;
  logo: string;
  rating: number;
  reviewsCount: number;
  features: string[];
  minDeposit: string;
  leverage: string;
  platforms: string[];
}
