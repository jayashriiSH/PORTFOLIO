/**
 * Soft, drifting cloud layers. Pure CSS/SVG so there are no image assets to load
 * and it scales cleanly to any viewport.
 */
export default function Clouds({
  variant = "hero",
  className = "",
}: {
  variant?: "hero" | "footer";
  className?: string;
}) {
  const blobs =
    variant === "hero"
      ? [
          { cx: 12, cy: 18, rx: 22, ry: 7, o: 0.5, dur: 52, delay: 0 },
          { cx: 68, cy: 12, rx: 28, ry: 8, o: 0.38, dur: 68, delay: -12 },
          { cx: 38, cy: 30, rx: 20, ry: 6, o: 0.3, dur: 60, delay: -30 },
          { cx: 88, cy: 36, rx: 24, ry: 7, o: 0.42, dur: 74, delay: -20 },
          { cx: 22, cy: 52, rx: 30, ry: 9, o: 0.28, dur: 86, delay: -44 },
        ]
      : [
          { cx: 18, cy: 74, rx: 26, ry: 8, o: 0.55, dur: 64, delay: 0 },
          { cx: 62, cy: 84, rx: 32, ry: 10, o: 0.45, dur: 78, delay: -24 },
          { cx: 92, cy: 68, rx: 22, ry: 7, o: 0.4, dur: 58, delay: -10 },
        ];

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <svg className="size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <filter id={`cloud-blur-${variant}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>
        {blobs.map((b, i) => (
          <g
            key={i}
            style={{
              animation: `float-cloud ${b.dur}s ease-in-out ${b.delay}s infinite alternate`,
            }}
          >
            <ellipse
              cx={b.cx}
              cy={b.cy}
              rx={b.rx}
              ry={b.ry}
              fill="#ffffff"
              opacity={b.o}
              filter={`url(#cloud-blur-${variant})`}
            />
            <ellipse
              cx={b.cx + b.rx * 0.35}
              cy={b.cy - b.ry * 0.5}
              rx={b.rx * 0.5}
              ry={b.ry * 0.85}
              fill="#ffffff"
              opacity={b.o * 0.8}
              filter={`url(#cloud-blur-${variant})`}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
