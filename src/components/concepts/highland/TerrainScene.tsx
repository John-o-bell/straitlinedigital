type TerrainId =
  | "hero"
  | "featured"
  | "excavation"
  | "driveway"
  | "clearing"
  | "drainage"
  | "walls"
  | "landscape"
  | "gallery-a"
  | "gallery-b"
  | "gallery-c";

const palettes: Record<TerrainId, { sky: [string, string]; land: string[] }> = {
  hero: { sky: ["#d7e0d4", "#f4f0e8"], land: ["#3f4c3d", "#5f6f5c", "#8a9a7a", "#c4b49a"] },
  featured: { sky: ["#c5d0c8", "#ebe4d6"], land: ["#2f3a2e", "#6a5340", "#b16a45", "#d4c4a8"] },
  excavation: { sky: ["#cfd6cc", "#f4f0e8"], land: ["#6a5340", "#8a6a4a", "#c4a882"] },
  driveway: { sky: ["#d9ddd4", "#f4f0e8"], land: ["#4a4a46", "#7a766e", "#c8c0b2"] },
  clearing: { sky: ["#dce6d8", "#f4f0e8"], land: ["#3f4c3d", "#7d8f6e", "#c5d0b0"] },
  drainage: { sky: ["#d2dce0", "#f4f0e8"], land: ["#4a5c5e", "#6f8480", "#b7c4b8"] },
  walls: { sky: ["#e0d8cc", "#f4f0e8"], land: ["#5c5348", "#8a7a68", "#cfc0a8"] },
  landscape: { sky: ["#d4e0d0", "#f4f0e8"], land: ["#3f4c3d", "#5f6f5c", "#a3b48c"] },
  "gallery-a": { sky: ["#d8e2d6", "#ebe4d6"], land: ["#3f4c3d", "#b16a45", "#dcc8a8"] },
  "gallery-b": { sky: ["#d0d8d4", "#f4f0e8"], land: ["#2f3a2e", "#5f6f5c", "#c4b49a"] },
  "gallery-c": { sky: ["#e4ddd2", "#f4f0e8"], land: ["#6a5340", "#8a9a7a", "#e0d4c0"] },
};

type TerrainSceneProps = {
  scene: TerrainId;
  label: string;
  className?: string;
};

export function TerrainScene({ scene, label, className }: TerrainSceneProps) {
  const palette = palettes[scene];
  const id = `highland-${scene}`;

  return (
    <svg
      viewBox="0 0 960 620"
      className={className}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.sky[0]} />
          <stop offset="100%" stopColor={palette.sky[1]} />
        </linearGradient>
      </defs>
      <rect width="960" height="620" fill={`url(#${id}-sky)`} />
      <circle cx="760" cy="110" r="54" fill="#f7f3ea" opacity="0.7" />

      <path
        d="M0 280 C 180 220, 320 320, 500 250 C 680 180, 820 240, 960 210 L 960 620 L 0 620 Z"
        fill={palette.land[0]}
        opacity="0.35"
      />
      <path
        d="M0 340 C 200 280, 360 380, 560 310 C 740 250, 860 330, 960 300 L 960 620 L 0 620 Z"
        fill={palette.land[1]}
      />
      <path
        d="M0 430 C 160 390, 300 470, 520 420 C 720 370, 850 450, 960 410 L 960 620 L 0 620 Z"
        fill={palette.land[2]}
      />
      {palette.land[3] ? (
        <path
          d="M0 520 C 220 490, 400 560, 640 510 C 800 480, 900 540, 960 520 L 960 620 L 0 620 Z"
          fill={palette.land[3]}
        />
      ) : null}

      {scene === "excavation" || scene === "featured" ? (
        <polygon points="220,520 420,360 640,520 580,620 260,620" fill="#6a5340" opacity="0.85" />
      ) : null}
      {scene === "driveway" ? (
        <path
          d="M80 620 C 200 500, 360 460, 960 390 L 960 620 Z"
          fill="#5c5a56"
          opacity="0.8"
        />
      ) : null}
      {scene === "walls" ? (
        <g>
          {Array.from({ length: 5 }, (_, i) => (
            <rect
              key={i}
              x={180 + i * 8}
              y={380 + i * 28}
              width="420"
              height="22"
              fill="#8a7a68"
              opacity={0.9 - i * 0.1}
            />
          ))}
        </g>
      ) : null}
      {scene === "drainage" ? (
        <path
          d="M0 500 C 240 470, 480 530, 960 470"
          fill="none"
          stroke="#8aa0a4"
          strokeWidth="18"
          opacity="0.7"
        />
      ) : null}
    </svg>
  );
}
