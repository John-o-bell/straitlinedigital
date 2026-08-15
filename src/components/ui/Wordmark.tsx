import Link from "next/link";

import { cn } from "@/lib/cn";
import { site } from "@/content/site";

type WordmarkProps = {
  /** Renders as a link back to the top of the page when true. */
  asLink?: boolean;
  inverse?: boolean;
  className?: string;
};

export function Wordmark({
  asLink = false,
  inverse = false,
  className,
}: WordmarkProps) {
  const content = (
    <span className={cn("flex flex-col leading-none", className)}>
      <span
        className={cn(
          "font-display text-[0.9375rem] font-semibold tracking-[0.2em]",
          inverse ? "text-paper" : "text-ink",
        )}
      >
        {site.wordmark.top}
      </span>
      <span
        className={cn(
          "mt-1.5 text-[0.6875rem] font-medium tracking-[0.42em]",
          inverse ? "text-paper/60" : "text-ink-soft",
        )}
      >
        {site.wordmark.bottom}
      </span>
    </span>
  );

  if (!asLink) {
    return content;
  }

  return (
    <Link
      href="#top"
      aria-label={`${site.name} — back to top`}
      className="inline-flex rounded-sm"
    >
      {content}
    </Link>
  );
}
