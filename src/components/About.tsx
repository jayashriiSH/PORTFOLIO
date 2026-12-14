import { useState } from "react";
import { motion } from "motion/react";
import { education, manifesto, skills, stats } from "../data/content";
import { Counter, Reveal, ScrollText, SectionHeading, Tilt } from "./ui/Primitives";

export default function About() {
  return (
    <section id="about" className="shell scroll-mt-24 py-24 md:py-32">
      {/* manifesto */}
      <div className="mono flex items-center gap-2.5 text-muted">
        <span className="inline-block size-1.5 rotate-45 bg-sky" />
        What I do
      </div>

      <ScrollText
        text={manifesto}
        className="display mt-7 max-w-5xl text-[clamp(1.7rem,4.6vw,3.4rem)] leading-[1.16] text-ink"
      />

      {/* stats */}
      <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.07}>
            <div className="card h-full p-7 transition-transform duration-500 hover:-translate-y-1.5">
              <div className="display text-[clamp(2.6rem,5vw,3.6rem)] leading-none text-sky-deep">
                <Counter value={s.value} />
              </div>
              <div className="mt-3 text-[1rem] font-semibold text-ink">{s.label}</div>
              <div className="mono mt-1.5 text-muted">{s.note}</div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* bio + polaroid */}
      <div className="mt-24 grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <Tilt max={6}>
            <Polaroid />
          </Tilt>
        </Reveal>

        <div>
          <SectionHeading eyebrow="About me" title="a little about myself" />
          <Reveal delay={0.12}>
            
<div className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-muted">
  <p>
    My journey into Artificial Intelligence began with a curiosity about how machines can interpret and understand the world around us — from recognizing faces and analysing physiological signals to detecting real-world hazards. That curiosity led me to pursue a B.Tech in Computer Science and Engineering (AI &amp; ML) at SRM Institute of Science and Technology, where I currently hold a CGPA of 9.48.
  </p>

  <p>
    I enjoy turning ideas into working solutions, building projects across healthcare, smart cities, agriculture, and fintech. My experience spans computer vision, machine learning, predictive analytics, and IoT-based systems, with projects ranging from YOLO-based fire detection and sensor-driven cognitive monitoring to data-driven urban forecasting.
  </p>

  <p>
    Beyond academics, I contribute to the technical direction of the CINTEL Student Association, conduct AI workshops through the ACM Student Chapter, and actively participate in hackathons. I am always looking to learn, experiment, collaborate, and build technology that solves meaningful real-world problems.
  </p>
</div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="hand mt-8 text-[2.6rem] text-sky-deep">Jayashrii.</div>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="card mt-10 p-6">
              <div className="mono text-muted">Education</div>
              <div className="display mt-3 text-[1.3rem] leading-snug text-ink">
                {education.degree}
              </div>
              <div className="mt-2 text-[0.95rem] text-muted">
                {education.school} · {education.place}
              </div>
              <div className="mt-5 flex items-center gap-6">
                <div>
                  <div className="mono text-muted">Period</div>
                  <div className="mt-1 font-mono text-[0.95rem]">{education.period}</div>
                </div>
                <div className="h-8 w-px bg-line" />
                <div>
                  <div className="mono text-muted">CGPA</div>
                  <div className="mt-1 font-mono text-[0.95rem] font-semibold text-sky-deep">
                    {education.cgpa}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* toolkit */}
      <div className="mt-28">
        <SectionHeading eyebrow="Toolkit" title="What I reach for." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.05}>
              <div className="card h-full p-6 transition-shadow duration-500 hover:shadow-[0_20px_50px_-24px_rgba(12,60,120,0.35)]">
                <div className="flex items-baseline justify-between">
                  <h3 className="display text-[1.15rem] text-ink">{group.group}</h3>
                  <span className="mono text-muted">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-faint px-3 py-1.5 text-[0.78rem] font-medium text-muted transition-colors hover:bg-sky-pale hover:text-sky-deep"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Polaroid-style photo frame with a graceful placeholder. */
function Polaroid() {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      initial={{ rotate: -4 }}
      whileHover={{ rotate: 0, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="mx-auto w-full max-w-[400px] rounded-[6px] bg-white p-4 pb-16 shadow-[0_30px_60px_-30px_rgba(12,50,100,0.45)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-gradient-to-br from-sky-pale to-faint">
        {!failed ? (
          <img
            src="/about-photo.jpg"
            alt="Jayashrii SH"
            // Falls back to the hero photo, cropped from the top so the face survives
            // the 4:3 → 4:5 reframe.
            onError={(e) => {
              const img = e.currentTarget;
              if (img.dataset.fallback) {
                setFailed(true);
                return;
              }
              img.dataset.fallback = "1";
              img.src = "/jayashrii.jpg";
            }}
            className="size-full object-cover object-top"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-3 p-6 text-center">
            <span className="text-[2rem]">🖼️</span>
            <p className="text-[0.82rem] leading-relaxed text-muted">
              Drop a photo at
              <code className="mx-1 rounded bg-white px-1.5 py-0.5 font-mono text-[0.72rem]">
                public/about-photo.jpg
              </code>
            </p>
          </div>
        )}
      </div>
      <div className="hand mt-4 text-center text-[1.6rem] text-ink/75">Chennai, 2026</div>
    </motion.div>
  );
}
