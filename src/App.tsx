import { motion, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Loader from "./components/Loader";
import Marquee from "./components/Marquee";
import Nav from "./components/Nav";
import Work from "./components/Work";
import { useSmoothScroll } from "./lib/hooks";

export default function App() {
  const [ready, setReady] = useState(false);
  useSmoothScroll();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <div className="relative">
      <Loader onDone={() => setReady(true)} />
      <Cursor />
      <Nav />

      <motion.div
        className="fixed top-0 left-0 z-[950] h-[3px] w-full origin-left bg-sky-deep"
        style={{ scaleX: progress }}
      />

      {/* The loader is an opaque overlay, so content underneath only needs a
          gentle settle-in — never a hard gate that could strand the page blank. */}
      <main style={{ opacity: ready ? 1 : 0.001, transition: "opacity 0.6s ease" }}>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
