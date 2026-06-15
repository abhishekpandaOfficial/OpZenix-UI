export type FindingsAnalytics = {
  high: number;
  medium: number;
  low: number;
  security: number;
  performance: number;
  architecture: number;
  maintainability: number;
  reliability: number;
  logging: number;
  testing: number;
};

export type ProviderAnalytics = {
  provider: string;
  reviews: number;
};

export type ReviewsOverTimePoint = {
  date: string;
  reviews: number;
};
