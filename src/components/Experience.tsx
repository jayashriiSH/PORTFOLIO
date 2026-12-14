import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { achievements, certifications, experience, leadership } from "../data/content";
import { Reveal, SectionHeading } from "./ui/Primitives";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.65"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="shell scroll-mt-24 py-24 md:py-32">
      <div className="text-center">
        <SectionHeading
          eyebrow="The journey"
          title="the journey so far"
          lead="From AWS infrastructure and financial datasets to applied deep learning on an engineering team — four internships across two years, and counting."
          align="center"
        />
      </div>

      {/* timeline */}
      <div ref={ref} className="relative mt-20 pl-8 md:pl-0">
        <div className="absolute top-0 bottom-0 left-[3px] w-px bg-line md:left-1/2 md:-translate-x-1/2" />
        <motion.div
          className="absolute top-0 bottom-0 left-[3px] w-px origin-top bg-gradient-to-b from-sky to-sky-deep md:left-1/2 md:-translate-x-1/2"
          style={{ scaleY: lineScale }}
        />

        {experience.map((role, i) => (
          <div
            key={role.company}
            className="relative mb-10 md:mb-14 md:grid md:grid-cols-2 md:gap-12"
          >
            {/* The dot lives outside Reveal: Reveal animates `y`, and a transformed
                ancestor becomes the containing block, which would make `left-1/2`
                resolve against the column rather than the full row. */}
            <span className="absolute top-6 left-[-1.8rem] z-[2] size-3 rounded-full border-[3px] border-white bg-sky shadow-[0_0_0_3px_rgba(46,155,255,0.25)] md:left-1/2 md:-translate-x-1/2" />
            <Reveal y={36} className={i % 2 === 0 ? "md:col-start-1" : "md:col-start-2"}>
              <div className={i % 2 === 0 ? "md:pr-2" : "md:pl-2"}>
                <div className="card p-6 transition-transform duration-500 hover:-translate-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-sky-pale px-3.5 py-1.5 text-[0.78rem] font-semibold text-sky-deep">
                      {role.period}
                    </span>
                    <span className="mono text-muted">{role.meta}</span>
                  </div>
                  <h3 className="display mt-5 text-[1.35rem] leading-tight text-ink">{role.title}</h3>
                  <div className="mt-1.5 text-[0.95rem] font-medium text-sky-deep">{role.company}</div>
                  <ul className="mt-4 space-y-2.5">
                    {role.points.map((p, j) => (
                      <li key={j} className="flex gap-2.5 text-[0.88rem] leading-relaxed text-muted">
                        <span className="mt-[0.62em] size-1.5 shrink-0 rounded-full bg-sky/60" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        ))}
      </div>

      {/* achievements */}
      <div className="mt-24">
        <SectionHeading eyebrow="Achievements" title="On the podium, three times." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <div className="card group relative h-full overflow-hidden p-7 transition-transform duration-500 hover:-translate-y-1.5">
                <div
                  className="absolute -top-10 -right-8 size-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "var(--color-sky)" }}
                />
                <div className="relative">
                  <div className="display text-[3rem] leading-none text-sky-deep">{a.place}</div>
                  <h3 className="mt-5 text-[1.02rem] leading-snug font-semibold text-ink">{a.title}</h3>
                  <p className="mt-3 text-[0.87rem] leading-relaxed text-muted">{a.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* certifications + leadership */}
      <div className="mt-20 grid gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <div className="mono flex items-center gap-2.5 text-muted">
              <span className="inline-block size-1.5 rotate-45 bg-sky" /> Certifications
            </div>
          </Reveal>
          <ul className="mt-7">
            {certifications.map((c, i) => (
              <Accordion key={c.name} item={c} index={i} />
            ))}
          </ul>
        </div>

        <div>
          <Reveal>
            <div className="mono flex items-center gap-2.5 text-muted">
              <span className="inline-block size-1.5 rotate-45 bg-sky-deep" /> Leadership
            </div>
          </Reveal>
          <div className="mt-7">
            {leadership.map((l, i) => (
              <Reveal key={l.org} delay={i * 0.06}>
                <div className="group border-t border-line py-5 transition-colors hover:border-sky">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-[1rem] font-semibold text-ink">{l.org}</h4>
                    <span className="mono text-sky-deep">{l.role}</span>
                  </div>
                  <p className="mt-2.5 max-w-lg text-[0.87rem] leading-relaxed text-muted">
                    {l.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Accordion({
  item,
  index,
}: {
  item: { name: string; issuer: string; year: string; note: string };
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);

  return (
    <Reveal delay={index * 0.06}>
      <li className="border-t border-line">
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between gap-4 py-5 text-left"
          aria-expanded={open}
        >
          <span className="flex-1 text-[1rem] leading-snug font-medium text-ink">{item.name}</span>
          <span className="mono shrink-0 text-muted">{item.year}</span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            className="grid size-6 shrink-0 place-items-center text-sky-deep"
          >
            +
          </motion.span>
        </button>
        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <div className="pb-5 text-[0.87rem] leading-relaxed text-muted">
            <span className="font-medium text-ink">{item.issuer}</span> · {item.note}
          </div>
        </motion.div>
      </li>
    </Reveal>
  );
}
