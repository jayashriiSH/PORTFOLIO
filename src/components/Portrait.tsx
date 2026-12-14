import { useState } from "react";
import { motion } from "motion/react";

type Stage = "cutout" | "framed" | "placeholder";

/**
 * Hero portrait, with a graceful ladder of options:
 *  1. `public/portrait.png`  — background-removed cutout, floats free in the sky
 *  2. `public/jayashrii.jpg` — normal photo, presented as a framed card
 *  3. a styled placeholder
 */
export default function Portrait() {
  const [stage, setStage] = useState<Stage>("cutout");

  if (stage === "cutout") {
    return (
      <img
        src="/portrait.png"
        alt="Jayashrii SH"
        onError={() => setStage("framed")}
        className="h-full w-full object-contain object-bottom drop-shadow-[0_30px_60px_rgba(10,50,100,0.35)]"
      />
    );
  }

  if (stage === "framed") {
    return (
      <div className="flex h-full w-full items-center justify-center p-2 sm:p-4">
        <motion.div
          initial={{ rotate: 3 }}
          whileHover={{ rotate: 0, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="relative w-full max-w-[520px]"
        >
          {/* soft halo so the card sits in the sky rather than on top of it */}
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[2.8rem] bg-white/25 blur-2xl"
          />
          <div className="relative overflow-hidden rounded-[2rem] border-[6px] border-white/85 shadow-[0_34px_70px_-24px_rgba(6,40,90,0.55)]">
            <img
              src="/jayashrii.jpg"
              alt="Jayashrii SH"
              onError={() => setStage("placeholder")}
              className="block aspect-[4/3] w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  // Placeholder is desktop-only — on a phone the hero is tight enough already.
  return (
    <div className="relative hidden h-full w-full items-end justify-center lg:flex">
      <div className="w-full max-w-[380px] pb-10">
        <div className="glass rounded-[2rem] px-6 py-9 text-center">
          <div className="mx-auto grid size-20 place-items-center rounded-full bg-white/70 text-[1.8rem]">
            📸
          </div>
          <p className="display mt-5 text-[1.25rem] text-ink">Your photo goes here</p>
          <p className="mt-2.5 text-[0.82rem] leading-relaxed break-words text-muted">
            Save a portrait as{" "}
            <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-[0.72rem] break-all">
              public/portrait.png
            </code>{" "}
            and it drops straight into the hero.
          </p>
        </div>
      </div>
    </div>
  );
}
