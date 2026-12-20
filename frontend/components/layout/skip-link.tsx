/** First focusable element on every page: lets keyboard users jump past the header. */
export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="sr-only rounded-xl bg-brand px-5 py-3 font-semibold text-forest focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50"
    >
      {label}
    </a>
  );
}
