export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  city?: string;
  author: string;
  publishedDate: Date;
  image: string;
  tags: string[];
  isBreaking?: boolean;
  readTime: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
}

export interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: Array<{
    day: string;
    high: number;
    low: number;
    condition: string;
  }>;
}

export interface HoroscopeSign {
  sign: string;
  prediction: string;
  luckyNumber: number;
  luckyColor: string;
}

export interface LotteryResult {
  name: string;
  numbers: number[];
  prize: string;
  drawDate: Date;
}