import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const STEPS = [
  "loading weights",
  "warming up kernels",
  "calibrating layout",
  "ready",
];

/** Brief intro curtain — sets the tone without getting in the way. */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1500;
    let frame = 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(1);
      setGone(true);
      onDone();
    };

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) frame = requestAnimationFrame(tick);
      else setTimeout(finish, 260);
    };
    frame = requestAnimationFrame(tick);

    // rAF is throttled or paused in background tabs, so guarantee the curtain
    // lifts on a timer no matter what.
    const guard = setTimeout(finish, duration + 900);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(guard);
    };
  }, [onDone]);

  const step = STEPS[Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length))];

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="fixed inset-0 z-[1200] flex flex-col justify-end sky-solid px-6 pb-10 md:px-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-end justify-between gap-6">
            <div className="display text-[clamp(2.5rem,10vw,7rem)] leading-none text-white">
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Jayashrii
              </motion.span>
            </div>
            <div className="mono shrink-0 pb-3 text-right text-white/70">
              <div>{step}</div>
              <div className="mt-1 text-white tabular-nums">
                {String(Math.round(progress * 100)).padStart(3, "0")}%
              </div>
            </div>
          </div>
          <div className="mt-6 h-px w-full bg-white/30">
            <motion.div
              className="h-px bg-white"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
