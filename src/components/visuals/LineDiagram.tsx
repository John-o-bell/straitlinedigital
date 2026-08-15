import { cn } from "@/lib/cn";

/** Fan of inbound lines converging into one straight route — the "straitline" idea. */
const INBOUND = [42, 100, 158, 216, 274];
const CONVERGENCE = { x: 296, y: 158 };
const TICKS = [340, 372, 404, 436];

type LineDiagramProps = {
  className?: string;
};

export function LineDiagram({ className }: LineDiagramProps) {
  return (
    <svg
      viewBox="0 0 520 316"
      role="img"
      aria-label="Diagram of several scattered lines converging into a single straight line moving forward"
      className={cn("h-auto w-full", className)}
    >
      <g stroke="currentColor" className="text-line" strokeWidth="1">
        {[26, 84, 158, 232, 290].map((y) => (
          <line key={y} x1="0" y1={y} x2="520" y2={y} strokeDasharray="2 6" />
        ))}
      </g>

      <g
        stroke="currentColor"
        className="text-line-strong"
        strokeWidth="1"
        fill="none"
      >
        {INBOUND.map((y, index) => (
          <line
            key={y}
            x1="8"
            y1={y}
            x2={CONVERGENCE.x}
            y2={CONVERGENCE.y}
            className="animate-fade"
            style={{ animationDelay: `${180 + index * 90}ms` }}
          />
        ))}
      </g>

      <g stroke="currentColor" className="text-accent">
        <line
          x1={CONVERGENCE.x}
          y1={CONVERGENCE.y}
          x2="494"
          y2={CONVERGENCE.y}
          strokeWidth="2"
          strokeDasharray="200"
          className="animate-draw"
          style={{ "--draw-length": "200" } as React.CSSProperties}
        />
        <path
          d="M486 149 L497 158 L486 167"
          fill="none"
          strokeWidth="2"
          strokeLinecap="square"
          className="animate-fade"
          style={{ animationDelay: "900ms" }}
        />
        {TICKS.map((x) => (
          <line
            key={x}
            x1={x}
            y1={CONVERGENCE.y - 7}
            x2={x}
            y2={CONVERGENCE.y + 7}
            strokeWidth="1"
            className="animate-fade text-line-strong"
            style={{ animationDelay: "1s" }}
          />
        ))}
      </g>

      <circle
        cx={CONVERGENCE.x}
        cy={CONVERGENCE.y}
        r="5"
        className="fill-paper stroke-accent"
        strokeWidth="2"
      />
      <circle
        cx={CONVERGENCE.x}
        cy={CONVERGENCE.y}
        r="13"
        fill="none"
        className="stroke-accent/30 animate-fade"
        strokeWidth="1"
        style={{ animationDelay: "700ms" }}
      />
    </svg>
  );
}
