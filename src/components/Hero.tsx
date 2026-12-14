import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile } from "../data/content";
import { CloudShader } from "@/components/ui/cloud-shader";
import TextCursorProximity from "@/components/ui/text-cursor-proximity";
import Portrait from "./Portrait";
import { Magnetic } from "./ui/Primitives";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const lift = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } };

  return (
    <section
      id="top"
      ref={ref}
      className="sky-bg relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28 pb-7"
    >
      {/* WebGL clouds, rendered at half size and upscaled 2x — they're soft, so
          nothing visible is lost and the GPU does a quarter of the work */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      >
        <div className="absolute h-1/2 w-1/2 origin-top-left scale-200">
          <CloudShader
            className="absolute inset-0 min-h-0"
            skyTopColor="#1f8ffb"
            skyBottomColor="#c3e3ff"
            cloudColor="#ffffff"
          />
        </div>
        {/* soft shade behind the text column so white copy stays legible over clouds */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_75%_at_18%_50%,rgba(6,52,120,0.30),transparent_72%)]" />
        {/* on narrower screens the text spans the full width, so shade the top too */}
        <div className="absolute inset-x-0 top-0 h-3/4 bg-linear-to-b from-[rgba(6,52,120,0.22)] to-transparent lg:hidden" />
        {/* melt into the page colour so the next section still joins seamlessly */}
        <div className="absolute inset-x-0 bottom-0 h-[18%] bg-linear-to-b from-transparent to-paper" />
      </motion.div>

      {/* portrait */}
      <motion.div
        style={{ y: photoY }}
        className="absolute right-0 bottom-[10%] z-[1] hidden h-[62%] w-[52%] max-w-[700px] lg:block"
      >
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full"
        >
          <Portrait />
        </motion.div>
      </motion.div>

      {/* headline */}
      <motion.div style={{ y: textY, opacity: fade }} className="shell relative z-[2] flex-1">
        <motion.div
          {...lift}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          className="flex flex-wrap items-center gap-x-4 gap-y-3"
        >
          <span className="flex items-center gap-2.5 text-[clamp(1rem,2vw,1.35rem)] text-white [text-shadow:0_2px_16px_rgba(6,40,90,0.35)]">
            <motion.span
              animate={{ rotate: [0, 16, -8, 16, 0] }}
              transition={{ duration: 1.6, delay: 1, repeat: Infinity, repeatDelay: 4 }}
              style={{ display: "inline-block", transformOrigin: "70% 70%" }}
            >
              👋
            </motion.span>
            <span className="font-medium">
              Hey, I&apos;m <strong className="font-bold">{profile.first}</strong>
            </span>
          </span>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 py-1.5 pr-3.5 pl-2.5 text-[0.78rem] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-2 animate-ping rounded-full bg-emerald-300 opacity-80" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Open to AI/ML internships
          </a>
        </motion.div>

        <h1 className="mt-4 text-white [text-shadow:0_6px_40px_rgba(6,40,90,0.28)]">
          <Line delay={0.25}>
            <span className="display block text-[clamp(3rem,10.5vw,8.5rem)] leading-[0.9] whitespace-nowrap">
              <TextCursorProximity
                label="AI/ML"
                className=""
                styles={proximityStyles}
                falloff="gaussian"
                radius={140}
                containerRef={ref}
              />
            </span>
          </Line>
          <Line delay={0.38} extraPad>
            <span className="hand block text-[clamp(3.6rem,12.5vw,10rem)] leading-[0.82] whitespace-nowrap text-white">
              <TextCursorProximity
                label="engineer"
                className=""
                styles={proximityStyles}
                falloff="gaussian"
                radius={140}
                containerRef={ref}
              />
            </span>
          </Line>
        </h1>

        {/* tagline with a rotating specialty */}
        <motion.p
          {...lift}
          transition={{ duration: 0.7, delay: 0.62, ease: EASE }}
          className="mt-6 max-w-[34rem] text-[clamp(1.05rem,1.9vw,1.35rem)] leading-relaxed font-medium text-white [text-shadow:0_2px_18px_rgba(6,40,90,0.45)]"
        >
          I build <RotatingRole /> systems that leave the notebook — and hold up in the real
          world.
        </motion.p>

        {/* actions */}
        <motion.div
          {...lift}
          transition={{ duration: 0.7, delay: 0.74, ease: EASE }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Magnetic strength={0.28}>
            <a
              href="#work"
              data-cursor-label="Explore"
              className="group flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[0.92rem] font-semibold text-ink shadow-[0_12px_30px_-12px_rgba(8,45,90,0.5)]"
            >
              See the work
              <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </a>
          </Magnetic>
          <Magnetic strength={0.22}>
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-full border border-white/60 bg-sky-deep/25 px-6 py-3.5 text-[0.92rem] font-semibold text-white backdrop-blur-md transition-colors hover:bg-sky-deep/40"
            >
              Let&apos;s talk
            </a>
          </Magnetic>
          <span className="mx-1 hidden h-6 w-px bg-white/40 sm:block" />
          <SocialLink href={profile.github} label="GitHub">
            <GitHubIcon />
          </SocialLink>
          <SocialLink href={profile.linkedin} label="LinkedIn">
            <LinkedInIcon />
          </SocialLink>
        </motion.div>

        {/* credentials */}
        <motion.div
          {...lift}
          transition={{ duration: 0.7, delay: 0.86, ease: EASE }}
          className="glass mt-8 inline-flex max-w-full flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl py-2.5 pr-5 pl-2.5 text-ink"
        >
          <span className="flex items-center gap-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-sky to-sky-deep text-[0.7rem] font-bold text-white">
              S
            </span>
            <span className="text-[0.88rem] font-semibold">SRM IST</span>
          </span>
          <span className="hidden h-5 w-px bg-line sm:block" />
          <span className="text-[0.85rem] text-muted">B.Tech CSE · AI &amp; ML</span>
          <span className="hidden h-5 w-px bg-line sm:block" />
          <span className="text-[0.85rem] text-muted">
            <strong className="font-semibold text-sky-deep">9.48</strong> CGPA
          </span>
        </motion.div>

        {/* below desktop width the photo sits in flow under the actions instead of
            floating right — at tablet widths there isn't room beside the headline */}
        <div className="mt-10 mb-10 h-[230px] w-full sm:h-[440px] lg:hidden">
          <Portrait />
        </div>
      </motion.div>

      {/* baseline row */}
      <motion.div
        style={{ opacity: fade }}
        className="shell relative z-[2] flex items-end justify-between gap-6"
      >
        <motion.div
          {...lift}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mono flex items-center gap-2 text-ink/70"
        >
          <span className="hidden sm:inline">Based in</span>
          <PinIcon /> {profile.location}
        </motion.div>

        <motion.div
          {...lift}
          transition={{ duration: 0.7, delay: 0.95 }}
          className="mono text-right text-ink/70"
        >
          Research &gt; Routine
        </motion.div>
      </motion.div>
    </section>
  );
}

const EASE = [0.16, 1, 0.3, 1] as const;

// Headline letters swell and turn sunlit as the cursor passes over them.
const proximityStyles = {
  transform: { from: "scale(1)", to: "scale(1.3)" },
  color: { from: "#ffffff", to: "#ffd873" },
};

const ROLES = ["computer vision", "deep learning", "generative AI", "applied ML"];

/** Highlighted word in the tagline that cycles through specialties. */
function RotatingRole() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % ROLES.length), 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    // every role is laid out invisibly in the same grid cell, so the chip is
    // always as wide as the longest one and the sentence never reflows
    <span className="relative mx-0.5 inline-grid justify-items-center overflow-hidden rounded-lg bg-white px-2.5 align-baseline text-sky-deep shadow-[0_6px_20px_-8px_rgba(6,40,90,0.45)] [text-shadow:none]">
      {ROLES.map((r) => (
        <span key={r} aria-hidden className="invisible col-start-1 row-start-1 font-semibold">
          {r}
        </span>
      ))}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={ROLES[i]}
          className="col-start-1 row-start-1 font-semibold"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {ROLES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Magnetic strength={0.3}>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        data-cursor-label={label}
        className="grid size-12 place-items-center rounded-full border border-white/60 bg-sky-deep/25 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-sky-deep"
      >
        {children}
      </a>
    </Magnetic>
  );
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function Line({
  children,
  delay,
  extraPad = false,
}: {
  children: React.ReactNode;
  delay: number;
  extraPad?: boolean;
}) {
  // The clip wrapper needs room for descenders — the script face drops well
  // below its baseline, so it gets a deeper pad than the upright one. The clip
  // is lifted once the line has risen, so cursor-enlarged letters aren't cut off.
  const [revealed, setRevealed] = useState(false);
  return (
    <span
      className={`block ${revealed ? "" : "overflow-hidden"} ${extraPad ? "pb-[0.2em]" : "pb-[0.08em]"}`}
    >
      <motion.span
        className="block"
        initial={{ y: "104%" }}
        animate={{ y: 0 }}
        onAnimationComplete={() => setRevealed(true)}
        transition={{ duration: 1.15, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function PinIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}
