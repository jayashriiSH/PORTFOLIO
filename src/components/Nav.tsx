import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { nav, profile } from "../data/content";
import { useActiveSection } from "../lib/hooks";
import { Magnetic } from "./ui/Primitives";

// "top" (the hero) is watched too, so no nav item lights up before you reach it
const ids = ["top", ...nav.map((n) => n.id)];

export default function Nav() {
  const active = useActiveSection(ids);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const [lastY, setLastY] = useState(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    if (open) return;
    setHidden(y > lastY && y > 360);
    setLastY(y);
  });

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[900] flex justify-center px-4 pt-4 md:pt-6"
        animate={{ y: hidden ? -120 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav className="glass flex items-center gap-1 rounded-full py-1.5 pr-1.5 pl-2">
          <a
            href="#top"
            className="flex items-center gap-2.5 rounded-full px-2.5 py-1.5 transition-colors hover:bg-white/60"
          >
            <span className="relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-sky to-sky-deep text-[0.8rem] font-bold text-white">
              J
              <span
                className="absolute inset-0 rounded-full bg-sky/50"
                style={{ animation: "pulse-ring 2.8s ease-out infinite" }}
              />
            </span>
            <span className="display text-[0.95rem] font-bold tracking-tight">
              JAYASHRII
            </span>
          </a>

          <span className="mx-1.5 hidden h-5 w-px bg-line md:block" />

          <ul className="hidden items-center md:flex">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="relative block px-3.5 py-2 text-[0.88rem] font-medium text-muted transition-colors hover:text-ink"
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-sky-pale"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span
                    className="relative"
                    style={{ color: active === item.id ? "var(--color-sky-deep)" : undefined }}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <Magnetic strength={0.25} className="hidden md:block">
            <a
              href={profile.resumeHref}
              target="_blank"
              rel="noreferrer"
              data-cursor-label="Résumé"
              className="ml-1 block rounded-full bg-ink px-4 py-2.5 text-[0.82rem] font-semibold text-white transition-transform hover:scale-[1.04]"
            >
              Résumé
            </a>
          </Magnetic>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Open menu"
            aria-expanded={open}
            className="ml-1 grid size-9 place-items-center rounded-full bg-ink text-white md:hidden"
          >
            <span className="flex flex-col gap-[3px]">
              <motion.span
                animate={{ rotate: open ? 45 : 0, y: open ? 4 : 0 }}
                className="block h-px w-3.5 bg-white"
              />
              <motion.span animate={{ opacity: open ? 0 : 1 }} className="block h-px w-3.5 bg-white" />
              <motion.span
                animate={{ rotate: open ? -45 : 0, y: open ? -4 : 0 }}
                className="block h-px w-3.5 bg-white"
              />
            </span>
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="sky-solid fixed inset-0 z-[880] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <ul className="flex h-full flex-col justify-center gap-1 px-8">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.08 }}
                >
                  <a href={`#${item.id}`} className="display block py-2 text-[2.8rem] text-white">
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-8"
              >
                <a
                  href={profile.resumeHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-full bg-white px-6 py-3.5 text-[0.9rem] font-semibold text-ink"
                >
                  Download résumé
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
