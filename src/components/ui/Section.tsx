import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Hairline divider above the section, used to separate sections on the same background. */
  bordered?: boolean;
  "aria-labelledby"?: string;
};

export function Section({
  id,
  children,
  className,
  bordered = false,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 sm:py-24 lg:py-32",
        bordered && "border-t border-line",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-medium tracking-[0.18em] text-ink-soft uppercase",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-accent" />
      {children}
    </p>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lede?: string;
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  lede,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="mt-6 font-display text-[clamp(1.875rem,1.2rem+2.6vw,2.875rem)] leading-[1.1] font-medium tracking-[-0.02em] text-balance"
      >
        {title}
      </h2>
      {lede ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-[1.0625rem]">
          {lede}
        </p>
      ) : null}
    </div>
  );
}
