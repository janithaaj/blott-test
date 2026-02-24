import type { NewsArticle, NewsResponse } from "@/types/news";

const MOCK_ARTICLES: NewsArticle[] = [
  {
    id: "1",
    title: "Sample News Article One",
    description: "This is a sample description for the first news article.",
    url: "https://example.com/article-1",
    imageUrl: null,
    source: "Example News",
    publishedAt: new Date().toISOString(),
    author: "Jane Doe",
  },
  {
    id: "2",
    title: "Sample News Article Two",
    description: "This is a sample description for the second news article.",
    url: "https://example.com/article-2",
    imageUrl: null,
    source: "Example News",
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    author: "John Smith",
  },
  {
    id: "3",
    title: "Sample News Article Three",
    description: "This is a sample description for the third news article.",
    url: "https://example.com/article-3",
    imageUrl: null,
    source: "Example News",
    publishedAt: new Date(Date.now() - 172800000).toISOString(),
    author: null,
  },
];

export const fetchNews = async (): Promise<NewsResponse> => {
  try {
    const response = await fetch(
      "https://newsapi.org/v2/top-headlines?country=us&pageSize=10",
      {
        headers: {
          "X-Api-Key": process.env.NEXT_PUBLIC_NEWS_API_KEY ?? "",
        },
        next: { revalidate: 60 },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch news");
    }

    const data = await response.json();

    const articles: NewsArticle[] = (data.articles ?? []).map(
      (item: {
        title: string;
        description: string | null;
        url: string;
        urlToImage: string | null;
        source: { name: string };
        publishedAt: string;
        author: string | null;
      },
      index: number
      ) => ({
        id: item.url || `article-${index}`,
        title: item.title ?? "Untitled",
        description: item.description ?? null,
        url: item.url ?? "#",
        imageUrl: item.urlToImage ?? null,
        source: item.source?.name ?? "Unknown",
        publishedAt: item.publishedAt ?? new Date().toISOString(),
        author: item.author ?? null,
      })
    );

    return {
      articles,
      totalResults: data.totalResults ?? articles.length,
    };
  } catch {
    return {
      articles: MOCK_ARTICLES,
      totalResults: MOCK_ARTICLES.length,
    };
  }
};
