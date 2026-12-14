import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useIsTouch, usePrefersReducedMotion } from "../lib/hooks";

/** Blend-mode dot + trailing ring that reacts to interactive elements. */
export default function Cursor() {
  const touch = useIsTouch();
  const reduced = usePrefersReducedMotion();
  const [label, setLabel] = useState<string | null>(null);
  const [hot, setHot] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 340, damping: 34, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 340, damping: 34, mass: 0.6 });

  useEffect(() => {
    if (touch || reduced) return;
    document.body.dataset.cursor = "on";

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const el = (e.target as HTMLElement)?.closest<HTMLElement>(
        "a, button, [data-cursor-label], input, textarea, [role='button']",
      );
      setHot(Boolean(el));
      setLabel(el?.dataset.cursorLabel ?? null);
    };
    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      delete document.body.dataset.cursor;
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [touch, reduced, x, y]);

  if (touch || reduced) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[1000] rounded-full bg-ink mix-blend-normal"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hot ? 10 : 7,
          height: hot ? 10 : 7,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[1000] grid place-items-center rounded-full border border-ink/35"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: label ? 78 : hot ? 46 : 30,
          height: label ? 78 : hot ? 46 : 30,
          opacity: visible ? (hot ? 1 : 0.45) : 0,
          backgroundColor: label ? "rgba(12,16,23,0.92)" : "rgba(12,16,23,0)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
      >
        {label && (
          <span className="mono text-[0.55rem] tracking-[0.12em] text-white">{label}</span>
        )}
      </motion.div>
    </>
  );
}
