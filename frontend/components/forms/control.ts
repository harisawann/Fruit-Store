/** Shared look of text-like form controls. The border uses the "muted" grey (4.8:1) so the control edge meets WCAG 3:1. */
export const controlClass =
  "w-full rounded-xl border border-muted bg-paper px-4 text-base text-ink placeholder:text-muted " +
  "transition-colors hover:border-forest focus-visible:border-forest focus-visible:outline-3 focus-visible:outline-offset-1 " +
  "aria-invalid:border-danger aria-invalid:border-2 disabled:cursor-not-allowed disabled:bg-canvas disabled:opacity-60";
