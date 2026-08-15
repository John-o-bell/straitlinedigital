/** Neutral stand-in until a real screenshot is dropped into the project card. */
export function ProjectPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center bg-mist"
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, var(--color-line) 0 1px, transparent 1px 40px), repeating-linear-gradient(0deg, var(--color-line) 0 1px, transparent 1px 40px)",
        }}
      />
      <svg
        viewBox="0 0 120 60"
        className="relative w-2/5 max-w-[7rem] text-line-strong"
        fill="none"
      >
        <line
          x1="4"
          y1="30"
          x2="116"
          y2="30"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="30"
          r="4"
          className="fill-paper stroke-accent"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
