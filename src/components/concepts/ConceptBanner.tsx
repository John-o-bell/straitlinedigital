import Link from "next/link";

import { conceptNotice } from "@/content/concepts";
import { site } from "@/content/site";

export function ConceptBanner() {
  return (
    <div className="relative z-[60] bg-ink text-paper">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-[0.6875rem] font-medium tracking-[0.16em] uppercase">
          {conceptNotice}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-paper/70">
          <p>Fictional name for demonstration only.</p>
          <Link
            href="/#work"
            className="font-medium text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-paper"
          >
            Back to {site.name}
          </Link>
        </div>
      </div>
    </div>
  );
}
