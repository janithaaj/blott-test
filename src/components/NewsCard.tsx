import type { NewsArticle } from "@/types/news";
import { ReadArticleLink } from "@/components/ReadArticleLink";

type NewsCardProps = {
  article: NewsArticle;
  variant?: "default" | "featured";
};

export const NewsCard = ({ article, variant = "default" }: NewsCardProps) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>) => {
    if (e.key === "Enter") {
      e.currentTarget.click();
    }
  };

  const isFeatured = variant === "featured";

  return (
    <article
      className="flex flex-col overflow-hidden"
      aria-labelledby={`article-title-${article.id}`}
    >
      {article.imageUrl && (
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full overflow-hidden bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label={`Read article: ${article.title}`}
        >
          <img
            src={article.imageUrl}
            alt=""
            className={`h-full w-full object-cover ${isFeatured ? "aspect-[2.2/1] md:aspect-[3/1]" : "aspect-video"}`}
            loading={isFeatured ? "eager" : "lazy"}
          />
        </a>
      )}
      {!article.imageUrl && (
        <div
          className={`bg-zinc-900 flex items-center justify-center bg-[#2d1b69] ${isFeatured ? "aspect-[2.2/1] md:aspect-[3/1]" : "aspect-video"}`}
          aria-hidden
        >
          <span className="text-sm font-medium text-white/80">BLOTT</span>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 pt-3">
        <h2
          id={`article-title-${article.id}`}
          className={`font-semibold leading-tight text-white ${isFeatured ? "text-xl md:text-2xl" : "text-base md:text-lg"}`}
        >
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline focus:outline-none focus:ring-2 focus:ring-white focus:ring-inset rounded"
            tabIndex={0}
            onKeyDown={handleKeyDown}
          >
            {article.title}
          </a>
        </h2>
        <ReadArticleLink
          href={article.url}
          ariaLabel={`Read article: ${article.title}`}
        />
      </div>
    </article>
  );
};
