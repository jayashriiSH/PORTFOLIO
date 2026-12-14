import { motion, useInView, useMotionValue, useSpring, useTransform, useScroll } from "motion/react";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

/* ─────────────────────────────────────────────
   Reveal — fades + lifts content into view
   ───────────────────────────────────────────── */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   SplitText — word-by-word entrance
   ───────────────────────────────────────────── */
export function SplitText({
  text,
  className = "",
  delay = 0,
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  // The trigger must live on this unclipped wrapper. `whileInView` on the words
  // themselves never fires: each word starts translated outside its own
  // `overflow: hidden` parent, so IntersectionObserver reports it as offscreen.
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });

  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            aria-hidden
            className="inline-block"
            initial={{ y: "105%" }}
            animate={inView ? { y: 0 } : { y: "105%" }}
            transition={{
              duration: 0.95,
              delay: delay + i * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ─────────────────────────────────────────────
   ScrollText — words brighten as you scroll past
   ───────────────────────────────────────────── */
export function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <ScrollWord key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </ScrollWord>
        );
      })}
    </p>
  );
}

function ScrollWord({
  children,
  progress,
  range,
}: {
  children: ReactNode;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {children}
      {" "}
    </motion.span>
  );
}

/* ─────────────────────────────────────────────
   Magnetic — element leans toward the cursor
   ───────────────────────────────────────────── */
export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.5 });

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const rect = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
        y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Tilt — 3D card tilt following the pointer
   ───────────────────────────────────────────── */
export function Tilt({
  children,
  className = "",
  max = 9,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 180, damping: 20 });
  const sy = useSpring(py, { stiffness: 180, damping: 20 });
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   SectionHeading — shared section chrome
   ───────────────────────────────────────────── */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "text-center max-w-2xl mx-auto" : "max-w-3xl"}>
      <Reveal>
        <div
          className={`mono text-muted flex items-center gap-2.5 ${centered ? "justify-center" : ""}`}
        >
          <span className="inline-block size-1.5 rotate-45 bg-sky" />
          {eyebrow}
        </div>
      </Reveal>
      <h2 className="display mt-5 text-[clamp(2.2rem,5.6vw,4.25rem)] text-ink">
        <SplitText text={title} />
      </h2>
      {lead && (
        <Reveal delay={0.12}>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-muted max-w-xl">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Counter — animated numeric stat
   ───────────────────────────────────────────── */
export function Counter({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // Vertical-only margin: a horizontal inset would exclude short numbers that
  // sit near the left edge on narrow screens, leaving them stuck at 0.
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const match = value.match(/^(\D*)([\d.]+)(.*)$/);

  if (!match) return <span className={className}>{value}</span>;
  const [, prefix, num, suffix] = match;
  const decimals = num.includes(".") ? num.split(".")[1].length : 0;

  return (
    <span ref={ref} className={className}>
      {prefix}
      {inView ? <Tween to={parseFloat(num)} decimals={decimals} /> : (0).toFixed(decimals)}
      {suffix}
    </span>
  );
}

function Tween({ to, decimals }: { to: number; decimals: number }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 18 });
  const text = useTransform(spring, (v) => v.toFixed(decimals));
  // Set after mount: the spring subscribes in an effect, so a set during
  // render lands before it's listening and the number never moves.
  useEffect(() => {
    mv.set(to);
  }, [mv, to]);
  return <motion.span>{text}</motion.span>;
}
