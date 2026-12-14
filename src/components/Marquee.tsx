import { marqueeSkills } from "../data/content";

export default function Marquee() {
  const row = [...marqueeSkills, ...marqueeSkills];

  return (
    <div className="relative overflow-hidden border-y border-line bg-white py-5">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent"
      />
      <div className="marquee-track flex w-max items-center gap-10" style={{ "--dur": "46s" } as React.CSSProperties}>
        {row.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10">
            <span className="mono text-muted transition-colors hover:text-sky-deep">{item}</span>
            <span className="size-1 rotate-45 bg-sky/50" />
          </span>
        ))}
      </div>
    </div>
  );
}
