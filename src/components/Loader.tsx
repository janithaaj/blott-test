export const Loader = () => {
  return (
    <div
      className="flex min-h-[200px] items-center justify-center"
      role="status"
      aria-label="Loading content"
    >
      <div
        className="h-10 w-10 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-600 dark:border-zinc-600 dark:border-t-zinc-300"
        aria-hidden
      />
    </div>
  );
};
