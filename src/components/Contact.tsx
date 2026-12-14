import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { profile } from "../data/content";
import Clouds from "./Clouds";
import { Magnetic, Reveal, SplitText } from "./ui/Primitives";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const nameY = useTransform(scrollYProgress, [0, 1], [60, -6]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="sky-solid relative scroll-mt-24 overflow-hidden pt-24 md:pt-32"
    >
      <Clouds variant="footer" />

      <div className="shell relative z-[2]">
        <div className="mono flex items-center gap-2.5 text-white/75">
          <span className="inline-block size-1.5 rotate-45 bg-white" />
          Contact
        </div>

        <h2 className="mt-6 max-w-[16ch] text-white">
          <span className="display block text-[clamp(2.4rem,8vw,6.2rem)] leading-[0.95]">
            <SplitText text="lets build" />
          </span>
          <span className="hand block text-[clamp(3rem,10vw,7.6rem)] leading-[0.9]">
            <SplitText text="something exciting" delay={0.15} />
          </span>
          <span className="display block text-[clamp(2.4rem,8vw,6.2rem)] leading-[0.95]">
            <SplitText text="together." delay={0.3} />
          </span>
        </h2>

        <Reveal delay={0.3}>
          <p className="mt-8 max-w-xl text-[1.05rem] leading-relaxed text-white/90">
            Open to AI/ML internships, research collaborations and teams working on something
            genuinely difficult. Email is the fastest way to reach me.
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.28}>
              <a
                href={`mailto:${profile.email}`}
                data-cursor-label="Email"
                className="group flex items-center gap-2.5 rounded-full bg-white px-7 py-4 text-[0.95rem] font-semibold text-ink shadow-[0_16px_40px_-16px_rgba(4,30,70,0.6)]"
              >
                Start a conversation
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </a>
            </Magnetic>

            <button
              onClick={copy}
              className="flex items-center gap-2.5 rounded-full border border-white/55 bg-white/12 px-7 py-4 text-[0.95rem] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/22"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "yes" : "no"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="flex items-center gap-2.5"
                >
                  {copied ? <>✓ Copied</> : <><CopyIcon /> {profile.email}</>}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </Reveal>

        {/* links */}
        <div className="mt-20">
          {[
            { label: "LinkedIn", value: "linkedin.com/in/jayashrii", href: profile.linkedin },
            { label: "GitHub", value: "github.com/jayashriiSH", href: profile.github },
            { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
            { label: "Résumé", value: "Download PDF", href: profile.resumeHref },
          ].map((row, i) => (
            <Reveal key={row.label} delay={i * 0.06}>
              <a
                href={row.href}
                target={row.href.startsWith("http") || row.href.endsWith(".pdf") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between gap-6 border-t border-white/25 py-6 text-white transition-colors hover:border-white/70"
              >
                <span className="mono w-24 shrink-0 text-white/70">{row.label}</span>
                <span className="flex-1 text-[clamp(1rem,2.4vw,1.5rem)] font-medium transition-transform duration-500 group-hover:translate-x-2">
                  {row.value}
                </span>
                <span className="text-white/70 transition-all duration-500 group-hover:translate-x-1 group-hover:text-white">
                  ↗
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 py-7 text-white/75">
          <span className="mono">© {new Date().getFullYear()} {profile.name}</span>
          <span className="mono hidden md:block">
            React · Motion · Lenis · one hand-written neural net
          </span>
          <a href="#top" className="mono transition-colors hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>

      {/* giant name */}
      <motion.div
        style={{ y: nameY }}
        className="relative z-[1] flex justify-center overflow-hidden select-none"
      >
        <span
          className="display pointer-events-none text-[clamp(4rem,19vw,17rem)] leading-[0.8] text-white/22"
          aria-hidden
        >
          JAYASHRII
        </span>
      </motion.div>
    </section>
  );
}

function CopyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="9" y="9" width="12" height="12" rx="2.5" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}
