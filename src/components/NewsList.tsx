"use client";

import { useEffect, useState } from "react";
import { NewsCard } from "@/components/NewsCard";
import { Loader } from "@/components/Loader";
import { ErrorState } from "@/components/ErrorState";
import { fetchNews } from "@/services/newsService";
import type { NewsArticle } from "@/types/news";

type NewsListState =
  | { status: "loading" }
  | { status: "success"; articles: NewsArticle[] }
  | { status: "error"; message: string };

export const NewsList = () => {
  const [state, setState] = useState<NewsListState>({ status: "loading" });

  const loadNews = async () => {
    setState({ status: "loading" });
    try {
      const response = await fetchNews();
      setState({
        status: "success",
        articles: response.articles,
      });
    } catch {
      setState({
        status: "error",
        message: "Failed to load news. Please try again.",
      });
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  if (state.status === "loading") {
    return <Loader />;
  }

  if (state.status === "error") {
    return (
      <ErrorState message={state.message} onRetry={loadNews} />
    );
  }

  if (state.articles.length === 0) {
    return (
      <ErrorState message="No news articles found." onRetry={loadNews} />
    );
  }

  const [featured, ...rest] = state.articles;

  return (
    <>
      {/* Mobile: single column, all cards same size */}
      <ul
        className="flex flex-col gap-8 md:hidden"
        aria-label="News articles list"
      >
        {state.articles.map((article) => (
          <li key={article.id}>
            <NewsCard article={article} variant="default" />
          </li>
        ))}
      </ul>

      {/* Desktop: featured + grid (3 cols) */}
      <ul
        className="hidden md:block"
        aria-label="News articles list"
      >
        <li className="mb-8">
          <NewsCard article={featured} variant="featured" />
        </li>
        {rest.length > 0 && (
          <li className="space-y-8">
            <ul className="grid grid-cols-3 gap-6 lg:gap-8">
              {rest.slice(0, 3).map((article) => (
                <li key={article.id}>
                  <NewsCard article={article} variant="default" />
                </li>
              ))}
            </ul>
            {rest.length > 3 && (
              <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
                {rest.slice(3, 7).map((article) => (
                  <li key={article.id}>
                    <NewsCard article={article} variant="default" />
                  </li>
                ))}
              </ul>
            )}
          </li>
        )}
      </ul>
    </>
  );
};
