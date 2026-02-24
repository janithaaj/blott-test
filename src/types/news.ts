export type NewsArticle = {
  id: string;
  title: string;
  description: string | null;
  url: string;
  imageUrl: string | null;
  source: string;
  publishedAt: string;
  author: string | null;
};

export type NewsResponse = {
  articles: NewsArticle[];
  totalResults: number;
};
