import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { DATASETS, MLP, type DatasetKey, type Point } from "../lib/mlp";
import { Reveal, SectionHeading } from "./ui/Primitives";

const GRID = 46; // decision-boundary resolution
const STEPS_PER_FRAME = 6;
const CLASS_A = "#2E9BFF";
const CLASS_B = "#F4A62A";

/**
 * A genuine neural network, trained in the visitor's browser.
 * Pick a dataset (or draw your own points), hit train, and watch the
 * decision boundary form in real time — no ML library involved.
 */
export default function Playground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lossCanvasRef = useRef<HTMLCanvasElement>(null);

  const netRef = useRef(new MLP());
  const dataRef = useRef<Point[]>(DATASETS.spiral.make());
  const historyRef = useRef<number[]>([]);
  const rafRef = useRef(0);
  const runningRef = useRef(false);

  const [dataset, setDataset] = useState<DatasetKey>("spiral");
  const [running, setRunning] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [loss, setLoss] = useState(0.7);
  const [acc, setAcc] = useState(0.5);
  const [brush, setBrush] = useState<0 | 1>(0);
  const [hidden, setHidden] = useState(10);
  const [lr, setLr] = useState(0.35);

  /* ── rendering ─────────────────────────────── */
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const size = rect.width;
    if (canvas.width !== Math.floor(size * dpr)) {
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    // decision surface
    const cell = size / GRID;
    const net = netRef.current;
    for (let gy = 0; gy < GRID; gy++) {
      for (let gx = 0; gx < GRID; gx++) {
        const nx = ((gx + 0.5) / GRID) * 2 - 1;
        const ny = 1 - ((gy + 0.5) / GRID) * 2;
        const p = net.predict(nx, ny);
        const conf = Math.abs(p - 0.5) * 2;
        ctx.fillStyle =
          p >= 0.5
            ? `rgba(244,166,42,${0.05 + conf * 0.34})`
            : `rgba(46,155,255,${0.05 + conf * 0.34})`;
        ctx.fillRect(gx * cell - 0.5, gy * cell - 0.5, cell + 1, cell + 1);
      }
    }

    // boundary contour
    ctx.strokeStyle = "rgba(12,16,23,0.45)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let gy = 0; gy < GRID; gy++) {
      for (let gx = 0; gx < GRID - 1; gx++) {
        const nx = ((gx + 0.5) / GRID) * 2 - 1;
        const nx2 = ((gx + 1.5) / GRID) * 2 - 1;
        const ny = 1 - ((gy + 0.5) / GRID) * 2;
        const a = net.predict(nx, ny);
        const b = net.predict(nx2, ny);
        if ((a - 0.5) * (b - 0.5) < 0) {
          ctx.moveTo((gx + 1) * cell, gy * cell);
          ctx.lineTo((gx + 1) * cell, (gy + 1) * cell);
        }
      }
    }
    ctx.stroke();

    // data points
    for (const pt of dataRef.current) {
      const cx = ((pt.x + 1) / 2) * size;
      const cy = ((1 - pt.y) / 2) * size;
      ctx.beginPath();
      ctx.arc(cx, cy, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = pt.label === 1 ? CLASS_B : CLASS_A;
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(255,255,255,0.9)";
      ctx.stroke();
    }
  }, []);

  const renderLoss = useCallback(() => {
    const canvas = lossCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const hist = historyRef.current;
    if (hist.length < 2) return;
    const max = Math.max(...hist, 0.1);
    const stepX = rect.width / (hist.length - 1);

    const grad = ctx.createLinearGradient(0, 0, rect.width, 0);
    grad.addColorStop(0, CLASS_A);
    grad.addColorStop(1, CLASS_B);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.6;
    ctx.lineJoin = "round";
    ctx.beginPath();
    hist.forEach((v, i) => {
      const x = i * stepX;
      const y = rect.height - (v / max) * (rect.height - 6) - 3;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();
  }, []);

  /* ── training loop ─────────────────────────── */
  useEffect(() => {
    const tick = () => {
      if (!runningRef.current) return;
      let last = { loss: 0, acc: 0 };
      for (let i = 0; i < STEPS_PER_FRAME; i++) {
        last = netRef.current.step(dataRef.current);
      }
      setEpoch((e) => e + STEPS_PER_FRAME);
      setLoss(last.loss);
      setAcc(last.acc);
      historyRef.current.push(last.loss);
      if (historyRef.current.length > 220) historyRef.current.shift();
      render();
      renderLoss();
      rafRef.current = requestAnimationFrame(tick);
    };

    if (running) {
      runningRef.current = true;
      rafRef.current = requestAnimationFrame(tick);
    } else {
      runningRef.current = false;
      cancelAnimationFrame(rafRef.current);
    }
    return () => {
      runningRef.current = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [running, render, renderLoss]);

  useEffect(() => {
    render();
    renderLoss();
    const onResize = () => {
      render();
      renderLoss();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [render, renderLoss]);

  /* ── controls ──────────────────────────────── */
  const reset = useCallback(
    (keepData = true, key: DatasetKey = dataset) => {
      setRunning(false);
      netRef.current = new MLP(hidden, Math.max(4, hidden - 2), lr);
      if (!keepData) dataRef.current = DATASETS[key].make();
      historyRef.current = [];
      setEpoch(0);
      setLoss(0.7);
      setAcc(0.5);
      requestAnimationFrame(() => {
        render();
        renderLoss();
      });
    },
    [dataset, hidden, lr, render, renderLoss],
  );

  const chooseDataset = (key: DatasetKey) => {
    setDataset(key);
    setRunning(false);
    netRef.current = new MLP(hidden, Math.max(4, hidden - 2), lr);
    dataRef.current = DATASETS[key].make();
    historyRef.current = [];
    setEpoch(0);
    setLoss(0.7);
    setAcc(0.5);
    requestAnimationFrame(() => {
      render();
      renderLoss();
    });
  };

  const addPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = 1 - ((e.clientY - rect.top) / rect.height) * 2;
    dataRef.current = [...dataRef.current, { x, y, label: brush }];
    if (!running) render();
  };

  return (
    <section id="playground" className="shell scroll-mt-24 py-28 md:py-40">
      <SectionHeading
        eyebrow="The special touch"
        title="Train a neural network. Right here."
        lead="Not a video, not a screenshot — a real multi-layer perceptron with hand-written backpropagation, running in your browser. Pick a dataset, click to add your own points, and watch it learn."
      />

      <Reveal delay={0.1}>
        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* canvas */}
          <div className="card relative overflow-hidden p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="mono text-muted">Decision boundary · live</div>
              <div className="flex items-center gap-3 text-[0.72rem]">
                <Legend color={CLASS_A} label="Class A" active={brush === 0} onClick={() => setBrush(0)} />
                <Legend color={CLASS_B} label="Class B" active={brush === 1} onClick={() => setBrush(1)} />
              </div>
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-[520px]">
              <canvas
                ref={canvasRef}
                onPointerDown={addPoint}
                className="size-full rounded-xl border border-line"
                style={{ touchAction: "none" }}
                data-cursor-label="Add point"
              />
              <div className="mono pointer-events-none absolute right-3 bottom-3 rounded-md bg-white/85 px-2 py-1 text-[0.6rem] text-muted backdrop-blur">
                click to add a {brush === 0 ? "purple" : "teal"} point
              </div>
            </div>
          </div>

          {/* control panel */}
          <div className="flex flex-col gap-4">
            <div className="card p-5">
              <div className="mono mb-3 text-muted">Dataset</div>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(DATASETS) as DatasetKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => chooseDataset(key)}
                    className="relative rounded-lg border px-3 py-2.5 text-[0.82rem] transition-colors"
                    style={{
                      borderColor: dataset === key ? "var(--color-sky)" : "var(--line)",
                      color: dataset === key ? "var(--fg)" : "var(--muted)",
                      background: dataset === key ? "color-mix(in oklab, #7a5cff 12%, transparent)" : "transparent",
                    }}
                  >
                    {DATASETS[key].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="card p-5">
              <div className="mono mb-4 text-muted">Hyperparameters</div>
              <Slider
                label="Hidden units"
                value={hidden}
                min={2}
                max={20}
                step={1}
                display={String(hidden)}
                onChange={(v) => {
                  setHidden(v);
                  setRunning(false);
                  netRef.current = new MLP(v, Math.max(4, v - 2), lr);
                  historyRef.current = [];
                  setEpoch(0);
                  requestAnimationFrame(render);
                }}
              />
              <Slider
                label="Learning rate"
                value={lr}
                min={0.05}
                max={1.5}
                step={0.05}
                display={lr.toFixed(2)}
                onChange={(v) => {
                  setLr(v);
                  netRef.current.lr = v;
                }}
              />
            </div>

            <div className="card p-5">
              <div className="mono mb-4 text-muted">Metrics</div>
              <div className="grid grid-cols-2 gap-4">
                <Metric label="Epoch" value={String(epoch)} />
                <Metric label="Samples" value={String(dataRef.current.length)} />
                <Metric label="BCE loss" value={loss.toFixed(4)} />
                <Metric
                  label="Accuracy"
                  value={`${(acc * 100).toFixed(1)}%`}
                  tone={acc > 0.9 ? CLASS_B : undefined}
                />
              </div>
              <div className="mt-4">
                <div className="mono mb-1.5 text-[0.58rem] text-muted">Loss curve</div>
                <canvas ref={lossCanvasRef} className="h-14 w-full rounded-md bg-faint" />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setRunning((r) => !r)}
                className="flex-1 rounded-full px-5 py-3.5 text-[0.88rem] font-medium transition-transform hover:scale-[1.02]"
                style={{ background: "var(--fg)", color: "var(--bg)" }}
              >
                {running ? "Pause" : epoch > 0 ? "Resume" : "Train"}
              </button>
              <button
                onClick={() => reset(true)}
                className="rounded-full border border-line px-5 py-3.5 text-[0.88rem] text-muted transition-colors hover:text-fg"
              >
                Reset
              </button>
            </div>
            <p className="text-[0.78rem] leading-relaxed text-muted">
              2 → {hidden} → {Math.max(4, hidden - 2)} → 1, tanh activations, sigmoid output, binary
              cross-entropy, full-batch gradient descent. Roughly 120 lines of TypeScript — the same
              maths behind every model on this page.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Legend({
  color,
  label,
  active,
  onClick,
}: {
  color: string;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition-colors"
      style={{
        borderColor: active ? color : "var(--line)",
        color: active ? "var(--fg)" : "var(--muted)",
      }}
    >
      <span className="size-2 rounded-full" style={{ background: color }} />
      {label}
    </button>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return (
    <div>
      <div className="mono text-[0.56rem] text-muted">{label}</div>
      <motion.div
        key={value}
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        className="font-mono text-[1.15rem] tabular-nums"
        style={{ color: tone ?? "var(--fg)" }}
      >
        {value}
      </motion.div>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="mb-4 block last:mb-0">
      <span className="mb-2 flex items-center justify-between text-[0.78rem] text-muted">
        {label}
        <span className="font-mono text-fg tabular-nums">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="h-1 w-full cursor-pointer appearance-none rounded-full bg-line accent-sky"
      />
    </label>
  );
}
