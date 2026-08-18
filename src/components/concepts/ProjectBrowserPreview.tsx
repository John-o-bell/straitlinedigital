import type { ReactNode } from "react";

import type { ProjectPreview } from "@/content/site";
import { cn } from "@/lib/cn";

type BrowserFrameProps = {
  url: string;
  children: ReactNode;
  chrome?: "dark" | "light";
};

function BrowserFrame({ url, children, chrome = "light" }: BrowserFrameProps) {
  const dark = chrome === "dark";

  return (
    <div
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-xl border",
        dark ? "border-harbour-line bg-harbour-void" : "border-line bg-mist",
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 border-b px-3 py-2",
          dark
            ? "border-harbour-line bg-harbour-ink"
            : "border-line bg-surface",
        )}
      >
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
        </span>
        <span
          className={cn(
            "min-w-0 flex-1 truncate rounded-md px-2 py-0.5 text-[0.625rem]",
            dark
              ? "bg-harbour-void text-harbour-muted"
              : "bg-mist text-ink-soft",
          )}
        >
          {url}
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

function HarbourPreview() {
  return (
    <BrowserFrame url="straitlinedigital.ca/work/harbour-roofing" chrome="dark">
      <div className="relative h-full min-h-[11.5rem] bg-harbour-void text-harbour-paper">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-80"
          style={{
            background:
              "linear-gradient(180deg, #1a2433 0%, #c4843c 58%, #0c0b0a 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-harbour-void" />
        <svg
          viewBox="0 0 200 80"
          className="absolute inset-x-[12%] bottom-10 w-[76%]"
          aria-hidden="true"
        >
          <polygon points="10,70 70,18 130,70" fill="#0c0b0a" />
          <polygon points="70,18 70,80 130,80 130,70" fill="#161412" />
          <polygon points="120,48 190,28 190,80 120,80" fill="#0c0b0a" />
        </svg>
        <div className="relative p-4">
          <p className="text-[0.55rem] tracking-[0.22em] text-harbour-copper uppercase">
            Harbour Roofing
          </p>
          <p className="mt-2 max-w-[12ch] font-harbour-display text-lg leading-none tracking-wide uppercase">
            Built to protect
          </p>
          <span className="mt-3 inline-block bg-harbour-copper px-2 py-1 text-[0.55rem] font-semibold tracking-wide text-harbour-void uppercase">
            Free Estimate
          </span>
        </div>
      </div>
    </BrowserFrame>
  );
}

function HighlandPreview() {
  return (
    <BrowserFrame url="straitlinedigital.ca/work/highland-earthworks">
      <div className="flex h-full min-h-[11.5rem] flex-col bg-highland-paper">
        <div className="px-4 pt-3">
          <p className="font-highland-display text-base leading-none font-semibold text-highland-ink">
            Shape the land.
          </p>
          <p className="mt-1 text-[0.6rem] text-highland-soft">
            Excavation · landscaping · site work
          </p>
        </div>
        <svg viewBox="0 0 320 140" className="mt-auto w-full" aria-hidden="true">
          <rect width="320" height="140" fill="#d7e0d4" />
          <path
            d="M0 70 C 60 40, 110 90, 170 55 C 230 24, 280 70, 320 50 L 320 140 L 0 140 Z"
            fill="#5f6f5c"
          />
          <path
            d="M0 100 C 80 80, 140 120, 220 90 C 270 74, 300 110, 320 96 L 320 140 L 0 140 Z"
            fill="#b16a45"
          />
        </svg>
      </div>
    </BrowserFrame>
  );
}

function NorthshorePreview() {
  return (
    <BrowserFrame url="straitlinedigital.ca/work/northshore-home-services">
      <div className="flex h-full min-h-[11.5rem] flex-col bg-northshore-paper">
        <div className="flex items-center justify-between bg-northshore-navy px-3 py-1.5">
          <span className="text-[0.5rem] text-northshore-paper/80">Sample</span>
          <span className="rounded-sm bg-northshore-action px-1.5 py-0.5 text-[0.5rem] font-semibold text-northshore-paper">
            Request Service
          </span>
        </div>
        <div className="px-3 py-3">
          <p className="text-[0.6rem] font-semibold text-northshore-navy">
            Northshore Home Services
          </p>
          <p className="mt-2 text-sm leading-tight font-semibold text-northshore-ink">
            Home service without the hassle.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            <span className="rounded bg-northshore-action py-1.5 text-center text-[0.55rem] font-semibold text-northshore-paper">
              Request
            </span>
            <span className="rounded border border-northshore-navy py-1.5 text-center text-[0.55rem] font-semibold text-northshore-navy">
              Call Now
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1">
            {["Plumbing", "Heating", "Electrical"].map((item) => (
              <span
                key={item}
                className="rounded border border-northshore-line bg-northshore-surface px-1 py-2 text-center text-[0.5rem] text-northshore-soft"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

export function ProjectBrowserPreview({ preview }: { preview: ProjectPreview }) {
  if (preview === "harbour") return <HarbourPreview />;
  if (preview === "highland") return <HighlandPreview />;
  return <NorthshorePreview />;
}
