export interface PortfolioItem {
  id: string;
  title: string;
  category: 'ilustraciones' | 'manga' | 'banners' | 'logos';
  categoryLabel: string;
  imageUrl: string;
  badge: string;
  description: string;
  specs: {
    client: string;
    software: string;
    duration: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  priceMin: number;
  priceLabel: string;
  features: string[];
  iconName: 'feather' | 'monitor' | 'shield' | 'diamond';
}

export interface Testimonial {
  id: string;
  name: string;
  platform: 'twitch' | 'youtube' | 'kick' | 'other';
  handle: string;
  avatarUrl: string;
  comment: string;
  rating: number;
  tags: string[];
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  duration: string;
}
