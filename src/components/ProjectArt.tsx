import { motion } from "motion/react";
import type { Project } from "../data/content";

/** Generated, project-specific artwork — no image assets required. */
export default function ProjectArt({ project }: { project: Project }) {
  const c = project.accentDeep;
  const light = project.accent;

  return (
    <svg viewBox="0 0 320 220" className="block w-full" role="img" aria-label={project.kicker}>
      <defs>
        <linearGradient id={`fill-${project.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} stopOpacity="0.55" />
          <stop offset="100%" stopColor={light} stopOpacity="0.04" />
        </linearGradient>
        <pattern id={`grid-${project.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0v20" fill="none" stroke={light} strokeOpacity="0.16" />
        </pattern>
      </defs>
      <rect width="320" height="220" fill="#fbfdff" />
      <rect width="320" height="220" fill={`url(#grid-${project.id})`} />
      <Art project={project} c={c} light={light} />
    </svg>
  );
}

function Art({ project, c, light }: { project: Project; c: string; light: string }) {
  const gid = `url(#fill-${project.id})`;

  switch (project.id) {
    case "yolo-fire":
      return (
        <g>
          {[
            [34, 44, 108, 74],
            [178, 96, 96, 72],
            [72, 138, 68, 56],
          ].map(([x, y, w, h], i) => (
            <g key={i}>
              <motion.rect
                x={x}
                y={y}
                width={w}
                height={h}
                fill="none"
                stroke={c}
                strokeWidth="2"
                rx="3"
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.18 * i, duration: 0.55 }}
                style={{ transformOrigin: `${x + w / 2}px ${y + h / 2}px` }}
              />
              <rect x={x} y={y - 15} width={58} height={15} rx="3" fill={c} />
              <text x={x + 5} y={y - 4} fontSize="9" fill="#fff" fontFamily="monospace">
                fire {(0.88 + i * 0.03).toFixed(2)}
              </text>
            </g>
          ))}
        </g>
      );

    case "cognicare":
      return (
        <g>
          <motion.path
            d="M0 120 L48 120 L58 82 L70 158 L82 112 L96 120 L152 120 L162 86 L174 150 L186 120 L320 120"
            fill="none"
            stroke={c}
            strokeWidth="2.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          {["HR", "GSR", "TEMP", "SpO2", "GPS"].map((t, i) => (
            <g key={t}>
              <circle cx={34 + i * 62} cy={186} r="5" fill={light} />
              <text x={34 + i * 62} y={205} fontSize="8" fill={c} fontFamily="monospace" textAnchor="middle">
                {t}
              </text>
            </g>
          ))}
        </g>
      );

    case "aquaflow":
      return (
        <g>
          <motion.path
            d="M0 178 C 46 178, 56 142, 96 138 S 160 120, 198 92 S 262 62, 320 40 L320 220 L0 220 Z"
            fill={gid}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />
          <path
            d="M0 178 C 46 178, 56 142, 96 138 S 160 120, 198 92 S 262 62, 320 40"
            fill="none"
            stroke={c}
            strokeWidth="2.4"
          />
          <path d="M0 158 L320 106" stroke={c} strokeWidth="1.2" strokeDasharray="5 6" opacity="0.55" />
          <text x="12" y="24" fontSize="9" fill={c} fontFamily="monospace">demand forecast</text>
        </g>
      );

    case "cuffless-bp":
      return (
        <g>
          <motion.path
            d="M0 66 Q 20 66 32 66 T 56 40 T 66 98 T 82 66 T 320 66"
            fill="none"
            stroke={c}
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6 }}
          />
          <motion.path
            d="M0 160 C 32 160 40 120 72 120 S 112 176 144 160 S 192 120 224 128 S 280 168 320 152"
            fill="none"
            stroke={light}
            strokeWidth="2.4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.25 }}
          />
          <text x="10" y="24" fontSize="9" fill={c} fontFamily="monospace">ECG</text>
          <text x="10" y="204" fontSize="9" fill={c} fontFamily="monospace">PPG</text>
        </g>
      );

    case "traffic":
      return (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x={26 + i * 70}
                y={62 + (i % 2) * 62}
                width={46}
                height={28}
                rx="5"
                fill="none"
                stroke={c}
                strokeWidth="1.9"
              />
              <motion.circle
                cx={49 + i * 70}
                cy={76 + (i % 2) * 62}
                r="3.5"
                fill={light}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.25 }}
              />
            </g>
          ))}
          <path d="M14 186 Q 160 158 306 196" stroke={c} strokeWidth="1.4" strokeDasharray="4 7" fill="none" opacity="0.7" />
        </g>
      );

    case "founderscope":
      return (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
            const r = 44 + (i % 3) * 18;
            const x = 160 + Math.cos(angle) * r;
            const y = 110 + Math.sin(angle) * r;
            return (
              <g key={i}>
                <line x1="160" y1="110" x2={x} y2={y} stroke={light} strokeWidth="1.3" />
                <motion.circle
                  cx={x}
                  cy={y}
                  r="6.5"
                  fill={c}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, type: "spring", stiffness: 220 }}
                  style={{ transformOrigin: `${x}px ${y}px` }}
                />
              </g>
            );
          })}
          <circle cx="160" cy="110" r="14" fill="#fff" stroke={c} strokeWidth="2" />
          <circle cx="160" cy="110" r="5" fill={c} />
        </g>
      );

    case "biosphere":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <motion.ellipse
              key={i}
              cx="160"
              cy="110"
              rx={92 - i * 4}
              ry={40 + i * 6}
              fill="none"
              stroke={c}
              strokeWidth="1.6"
              opacity={0.7 - i * 0.16}
              transform={`rotate(${i * 60} 160 110)`}
              animate={{ opacity: [0.28, 0.75, 0.28] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}
          <circle cx="160" cy="110" r="22" fill={gid} stroke={c} strokeWidth="1.6" />
        </g>
      );

    default:
      return null;
  }
}
