type RoofSceneId =
  | "hero"
  | "asphalt"
  | "metal"
  | "siding"
  | "repair"
  | "gallery-a"
  | "gallery-b"
  | "gallery-c"
  | "gallery-d";

const skies: Record<RoofSceneId, [string, string]> = {
  hero: ["#1a2433", "#c4843c"],
  asphalt: ["#2a3340", "#8a6a4a"],
  metal: ["#3d4a55", "#9aa7b0"],
  siding: ["#4a3f36", "#d2b48c"],
  repair: ["#1c242c", "#5c6a76"],
  "gallery-a": ["#243044", "#b87333"],
  "gallery-b": ["#2c3a42", "#7d8c96"],
  "gallery-c": ["#3a322c", "#c4a574"],
  "gallery-d": ["#1e2834", "#6e5840"],
};

type RoofSceneProps = {
  scene: RoofSceneId;
  className?: string;
  label: string;
};

export function RoofScene({ scene, className, label }: RoofSceneProps) {
  const [from, to] = skies[scene];
  const id = `harbour-${scene}`;

  return (
    <svg
      viewBox="0 0 800 520"
      className={className}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="72%" stopColor={to} />
          <stop offset="100%" stopColor="#1a1612" />
        </linearGradient>
      </defs>
      <rect width="800" height="520" fill={`url(#${id}-sky)`} />
      <ellipse cx="640" cy="118" rx="70" ry="70" fill="#efe6d6" opacity="0.12" />

      {scene === "metal" || scene === "gallery-b" ? (
        <g fill="#0c0b0a">
          <polygon points="80,320 400,90 720,320 720,470 80,470" />
          <g stroke="#9aa7b0" strokeWidth="3" opacity="0.55">
            {Array.from({ length: 14 }, (_, i) => (
              <line
                key={i}
                x1={140 + i * 38}
                y1={310 - i * 8}
                x2={140 + i * 38}
                y2="470"
              />
            ))}
          </g>
        </g>
      ) : scene === "siding" || scene === "gallery-c" ? (
        <g>
          <rect x="90" y="80" width="620" height="400" fill="#2a221c" />
          {Array.from({ length: 16 }, (_, i) => (
            <rect
              key={i}
              x="90"
              y={90 + i * 24}
              width="620"
              height="10"
              fill={i % 2 === 0 ? "#c4a574" : "#a8885c"}
              opacity="0.85"
            />
          ))}
          <rect x="330" y="250" width="140" height="180" fill="#1a1612" />
          <rect x="350" y="270" width="100" height="70" fill="#c4843c" opacity="0.35" />
        </g>
      ) : scene === "repair" ? (
        <g fill="#0c0b0a">
          <polygon points="60,340 400,120 740,340 740,500 60,500" />
          <polygon points="400,120 400,500 740,500 740,340" fill="#161412" />
          <polygon points="280,250 520,250 500,330 260,330" fill="#c4843c" opacity="0.4" />
          <g stroke="#efe6d6" strokeWidth="1" opacity="0.18">
            {Array.from({ length: 12 }, (_, i) => (
              <line key={i} x1={120 + i * 50} y1="40" x2={90 + i * 50} y2="500" />
            ))}
          </g>
        </g>
      ) : (
        <g fill="#0c0b0a">
          <polygon points="70,350 290,160 510,350" />
          <polygon points="290,160 290,470 510,470 510,350" fill="#141210" />
          <rect x="360" y="300" width="70" height="90" fill="#c4843c" opacity="0.45" />
          <rect x="250" y="300" width="54" height="70" fill="#efe6d6" opacity="0.12" />
          <polygon points="430,300 720,180 720,470 430,470" />
          <polygon points="430,300 575,210 720,300" fill="#1a1612" />
          <rect x="560" y="330" width="80" height="60" fill="#c4843c" opacity="0.28" />
          <rect x="268" y="118" width="24" height="52" fill="#0c0b0a" />
        </g>
      )}

      <rect y="430" width="800" height="90" fill="#0c0b0a" opacity="0.55" />
    </svg>
  );
}
