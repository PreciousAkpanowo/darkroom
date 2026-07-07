import { useId, useMemo } from "react";

type PrintRenderProps = {
  seed: string;
  grain: number;
  drift: number;
  bloom: number;
};

const baseBlobs = [
  { cx: 86, cy: 60, rx: 128, ry: 104, fill: "#33307F", opacity: 0.92 },
  { cx: 52, cy: 256, rx: 132, ry: 112, fill: "#17635C", opacity: 0.85 },
  { cx: 268, cy: 140, rx: 122, ry: 112, fill: "#C1541F", opacity: 0.82 },
  { cx: 300, cy: 300, rx: 120, ry: 108, fill: "#A6465C", opacity: 0.8 },
  { cx: 206, cy: 252, rx: 86, ry: 80, fill: "#D9762F", opacity: 0.55 },
  { cx: 150, cy: 150, rx: 70, ry: 64, fill: "#E7C39A", opacity: 0.18 },
];

function hashSeed(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// mulberry32: small, fast, deterministic PRNG seeded from the plate's seed string
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function PrintRender({ seed, grain, drift, bloom }: PrintRenderProps) {
  const uid = useId();
  const baseId = `dr-base${uid}`;
  const softId = `dr-soft${uid}`;
  const grainId = `dr-grain${uid}`;

  // Drift scatters the blobs further from their resting position and softens
  // their edges — "calm" reads crisp, "turbulent" reads blended and diffuse.
  const blobs = useMemo(() => {
    const rng = mulberry32(hashSeed(seed));
    const amplitude = 4 + (drift / 100) * 44;
    return baseBlobs.map((blob) => ({
      ...blob,
      cx: blob.cx + (rng() * 2 - 1) * amplitude,
      cy: blob.cy + (rng() * 2 - 1) * amplitude,
    }));
  }, [seed, drift]);

  const blur = 16 + (drift / 100) * 40;

  // Grain drives the film-noise filter: coarser/lower frequency + more opaque
  // as the value climbs from fine ISO 100 toward coarse ISO 3200.
  const baseFrequency = (1.3 - (grain / 100) * 0.95).toFixed(3);
  const grainOpacityPrimary = 0.2 + (grain / 100) * 0.55;
  const grainOpacitySecondary = 0.05 + (grain / 100) * 0.22;

  // Bloom biases the whole palette warm (amber-rose) or cool (blue) via hue rotation.
  const hueRotate = ((50 - bloom) / 50) * 90;
  const saturate = 0.85 + (Math.abs(bloom - 50) / 50) * 0.35;

  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 342 358"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={baseId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#242256" />
          <stop offset="0.52" stopColor="#173E48" />
          <stop offset="1" stopColor="#3A1E22" />
        </linearGradient>
        <filter id={softId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
        <filter id={grainId} x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={baseFrequency}
            numOctaves="2"
            stitchTiles="stitch"
            result="n"
          />
          <feColorMatrix
            in="n"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.85 0"
          />
        </filter>
      </defs>
      <g style={{ filter: `hue-rotate(${hueRotate}deg) saturate(${saturate})` }}>
        <rect width="342" height="358" fill={`url(#${baseId})`} />
        <g filter={`url(#${softId})`}>
          {blobs.map((blob, index) => (
            <ellipse
              key={index}
              cx={blob.cx}
              cy={blob.cy}
              rx={blob.rx}
              ry={blob.ry}
              fill={blob.fill}
              opacity={blob.opacity}
            />
          ))}
        </g>
      </g>
      <rect width="342" height="358" filter={`url(#${grainId})`} opacity={grainOpacityPrimary} />
      <rect width="342" height="358" filter={`url(#${grainId})`} opacity={grainOpacitySecondary} />
    </svg>
  );
}
