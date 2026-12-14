import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { projects, type Project } from "../data/content";
import { SectionHeading } from "./ui/Primitives";
import ProjectArt from "./ProjectArt";

export default function Work() {
  return (
    <section id="work" className="scroll-mt-24 py-20 md:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Selected work"
          title="Seven systems, one real question each."
          lead="Every project here started as a problem someone actually has — a city running dry, a fire nobody saw, a diagnosis arriving too late."
        />
      </div>

      <div className="shell mt-14">
        {projects.map((project, i) => (
          <Card key={project.id} project={project} index={i} total={projects.length} />
        ))}
      </div>
    </section>
  );
}

function Card({ project, index, total }: { project: Project; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.1", "end 0.1"] });
  const shrink = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const dim = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <div
      ref={ref}
      className="sticky"
      style={{
        top: `calc(5.5rem + ${index * 12}px)`,
        marginBottom: index === total - 1 ? 0 : "2rem",
      }}
    >
      <motion.article
        style={{ scale: shrink, opacity: dim, transformOrigin: "top center" }}
        className="group relative overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-40px_rgba(10,60,120,0.55)]"
      >
        {/* blue field */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${project.accent} 0%, ${project.accentDeep} 100%)`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 opacity-45">
          <svg className="size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <filter id={`cb-${project.id}`}>
                <feGaussianBlur stdDeviation="3" />
              </filter>
            </defs>
            <ellipse cx="78" cy="18" rx="26" ry="9" fill="#fff" opacity="0.4" filter={`url(#cb-${project.id})`} />
            <ellipse cx="16" cy="76" rx="22" ry="8" fill="#fff" opacity="0.26" filter={`url(#cb-${project.id})`} />
          </svg>
        </div>

        <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:items-center lg:gap-10 lg:p-12">
          {/* copy */}
          <div className="text-white">
            <div className="flex items-center gap-4">
              <span className="grid size-11 place-items-center rounded-full bg-white/22 font-mono text-[0.8rem] font-medium backdrop-blur-sm">
                {project.index}
              </span>
              {project.status && (
                <span className="mono rounded-full bg-white/22 px-3 py-1.5 text-white backdrop-blur-sm">
                  {project.status}
                </span>
              )}
              <span className="mono ml-auto text-white/70">{project.year}</span>
            </div>

            <h3 className="display mt-6 text-[clamp(1.75rem,3.4vw,2.9rem)] leading-[1.02]">
              {project.title}
            </h3>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/45 px-3.5 py-1.5 text-[0.78rem] font-medium">
                {project.domain}
              </span>
              {project.stack.slice(0, 3).map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/45 px-3.5 py-1.5 text-[0.78rem] font-medium"
                >
                  {s}
                </span>
              ))}
            </div>

            <p className="mt-6 max-w-lg text-[0.98rem] leading-relaxed text-white/88">
              {project.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {project.bullets.map((b, i) => (
                <li key={i} className="flex gap-3 text-[0.9rem] leading-relaxed text-white/85">
                  <span className="mt-[0.62em] size-1.5 shrink-0 rounded-full bg-white/80" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-8 inline-flex items-baseline gap-3 rounded-2xl bg-white/18 px-5 py-3.5 backdrop-blur-sm">
              <span className="display text-[clamp(1.9rem,3.6vw,2.6rem)] leading-none">
                {project.metric.value}
              </span>
              <span className="text-[0.85rem] text-white/85">{project.metric.label}</span>
            </div>
          </div>

          {/* device visual */}
          <div className="relative">
            <Device project={project} />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/** Phone-style frame holding a generated, project-specific visual. */
function Device({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-[320px] lg:max-w-[360px]"
    >
      <div className="relative rounded-[2.2rem] border-[7px] border-[#1b1f27] bg-[#0d1017] p-0 shadow-[0_28px_60px_-24px_rgba(5,25,50,0.7)]">
        <div className="absolute top-2 left-1/2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-[#1b1f27]" />
        <div className="overflow-hidden rounded-[1.7rem] bg-white">
          {/* status bar */}
          <div className="flex items-center justify-between bg-white px-5 pt-3.5 pb-1 font-mono text-[0.6rem] text-ink/70">
            <span>9:41</span>
            <span className="flex gap-1">
              <span className="inline-block h-2 w-3.5 rounded-[2px] bg-ink/25" />
              <span className="inline-block h-2 w-2 rounded-[2px] bg-ink/25" />
            </span>
          </div>
          <div className="px-4 pb-5">
            <div className="mono mt-2 text-[0.55rem] text-muted">{project.domain}</div>
            <div className="display mt-1 text-[0.95rem] text-ink">{project.kicker}</div>
            <div className="mt-3 overflow-hidden rounded-xl border border-line">
              <ProjectArt project={project} />
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-faint px-3 py-2.5">
              <span className="text-[0.7rem] font-medium text-muted">{project.metric.label}</span>
              <span
                className="font-mono text-[0.85rem] font-semibold"
                style={{ color: project.accentDeep }}
              >
                {project.metric.value}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
