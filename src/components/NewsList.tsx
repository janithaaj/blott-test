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

  return (
    <ul
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      aria-label="News articles list"
    >
      {state.articles.map((article) => (
        <li key={article.id}>
          <NewsCard article={article} />
        </li>
      ))}
    </ul>
  );
};
