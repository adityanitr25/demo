export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  source: string;
  publishedAt: string;
  category: string;
  imageUrl?: string;
  url?: string;
}

export interface ArticleSummary {
  id: string;
  tldr: string[];
  keyTakeaways: string[];
  simplifiedContent?: string;
}

export type Screen = "load" | "summarize" | "feed" | "article";

export interface AppState {
  currentScreen: Screen;
  articles: NewsArticle[];
  summaries: Record<string, ArticleSummary>;
  selectedArticle: NewsArticle | null;
  currentPage: number;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
}
