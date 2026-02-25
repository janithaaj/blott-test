type ErrorStateProps = {
  message?: string;
  onRetry?: () => void;
};

export const ErrorState = ({
  message = "Something went wrong. Please try again.",
  onRetry,
}: ErrorStateProps) => {
  const handleRetry = () => {
    onRetry?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleRetry();
    }
  };

  return (
    <div
      className="flex min-h-[200px] flex-col items-center justify-center gap-4 rounded-lg border border-white/20 bg-zinc-900 p-8"
      role="alert"
    >
      <p className="text-center text-white/90">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={handleRetry}
          onKeyDown={handleKeyDown}
          className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
          aria-label="Retry"
          tabIndex={0}
        >
          Retry
        </button>
      )}
    </div>
  );
};
