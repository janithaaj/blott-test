import type { NewsArticle } from "@/types/news";
import { formatDate } from "@/utils/formatDate";

type NewsCardProps = {
  article: NewsArticle;
};

export const NewsCard = ({ article }: NewsCardProps) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>) => {
    if (e.key === "Enter") {
      e.currentTarget.click();
    }
  };

  return (
    <article
      className="flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-zinc-700 dark:bg-zinc-800"
      aria-labelledby={`article-title-${article.id}`}
    >
      {article.imageUrl && (
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-700"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label={`Read article: ${article.title}`}
        >
          <img
            src={article.imageUrl}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </a>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <span>{article.source}</span>
          <span aria-hidden>·</span>
          <time dateTime={article.publishedAt}>
            {formatDate(article.publishedAt)}
          </time>
        </div>
        <h2
          id={`article-title-${article.id}`}
          className="text-lg font-semibold leading-tight text-zinc-900 dark:text-zinc-100"
        >
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 rounded"
            tabIndex={0}
            onKeyDown={handleKeyDown}
          >
            {article.title}
          </a>
        </h2>
        {article.description && (
          <p className="line-clamp-3 text-sm text-zinc-600 dark:text-zinc-400">
            {article.description}
          </p>
        )}
        {article.author && (
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            By {article.author}
          </p>
        )}
      </div>
    </article>
  );
};
