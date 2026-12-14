/**
 * A tiny dependency-free MLP (2 → h → h → 1) with tanh hidden units,
 * sigmoid output and binary cross-entropy loss. Trained by full-batch
 * gradient descent so the decision boundary can be redrawn every frame.
 */

export type Point = { x: number; y: number; label: 0 | 1 };

const randn = () => {
  // Box–Muller
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

const zeros = (n: number) => new Float64Array(n);

const matrix = (rows: number, cols: number, scale: number) => {
  const m: Float64Array[] = [];
  for (let r = 0; r < rows; r++) {
    const row = new Float64Array(cols);
    for (let c = 0; c < cols; c++) row[c] = randn() * scale;
    m.push(row);
  }
  return m;
};

const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));

export class MLP {
  h1: number;
  h2: number;
  W1: Float64Array[];
  b1: Float64Array;
  W2: Float64Array[];
  b2: Float64Array;
  W3: Float64Array;
  b3: number;
  lr: number;

  constructor(h1 = 10, h2 = 8, lr = 0.35) {
    this.h1 = h1;
    this.h2 = h2;
    this.lr = lr;
    // He/Xavier-ish init keeps tanh units out of saturation at step 0.
    this.W1 = matrix(h1, 2, Math.sqrt(1 / 2));
    this.b1 = zeros(h1);
    this.W2 = matrix(h2, h1, Math.sqrt(1 / h1));
    this.b2 = zeros(h2);
    this.W3 = new Float64Array(h2);
    for (let i = 0; i < h2; i++) this.W3[i] = randn() * Math.sqrt(1 / h2);
    this.b3 = 0;
  }

  /** Forward pass; returns probability plus cached activations for backprop. */
  forward(x: number, y: number) {
    const a1 = new Float64Array(this.h1);
    for (let i = 0; i < this.h1; i++) {
      a1[i] = Math.tanh(this.W1[i][0] * x + this.W1[i][1] * y + this.b1[i]);
    }
    const a2 = new Float64Array(this.h2);
    for (let j = 0; j < this.h2; j++) {
      let s = this.b2[j];
      const row = this.W2[j];
      for (let i = 0; i < this.h1; i++) s += row[i] * a1[i];
      a2[j] = Math.tanh(s);
    }
    let z = this.b3;
    for (let j = 0; j < this.h2; j++) z += this.W3[j] * a2[j];
    return { p: sigmoid(z), a1, a2 };
  }

  predict(x: number, y: number) {
    return this.forward(x, y).p;
  }

  /** One full-batch gradient-descent step. Returns loss and accuracy. */
  step(data: Point[]) {
    const n = data.length;
    if (n === 0) return { loss: 0, acc: 0 };

    const gW1 = this.W1.map(() => zeros(2));
    const gb1 = zeros(this.h1);
    const gW2 = this.W2.map(() => zeros(this.h1));
    const gb2 = zeros(this.h2);
    const gW3 = zeros(this.h2);
    let gb3 = 0;
    let loss = 0;
    let correct = 0;

    for (const pt of data) {
      const { p, a1, a2 } = this.forward(pt.x, pt.y);
      const t = pt.label;
      const clamped = Math.min(1 - 1e-9, Math.max(1e-9, p));
      loss += -(t * Math.log(clamped) + (1 - t) * Math.log(1 - clamped));
      if ((p >= 0.5 ? 1 : 0) === t) correct++;

      // output layer
      const dz = p - t;
      gb3 += dz;
      for (let j = 0; j < this.h2; j++) gW3[j] += dz * a2[j];

      // hidden layer 2
      const d2 = new Float64Array(this.h2);
      for (let j = 0; j < this.h2; j++) {
        d2[j] = dz * this.W3[j] * (1 - a2[j] * a2[j]);
        gb2[j] += d2[j];
        const row = gW2[j];
        for (let i = 0; i < this.h1; i++) row[i] += d2[j] * a1[i];
      }

      // hidden layer 1
      for (let i = 0; i < this.h1; i++) {
        let acc = 0;
        for (let j = 0; j < this.h2; j++) acc += d2[j] * this.W2[j][i];
        const d1 = acc * (1 - a1[i] * a1[i]);
        gb1[i] += d1;
        gW1[i][0] += d1 * pt.x;
        gW1[i][1] += d1 * pt.y;
      }
    }

    const scale = this.lr / n;
    for (let i = 0; i < this.h1; i++) {
      this.W1[i][0] -= scale * gW1[i][0];
      this.W1[i][1] -= scale * gW1[i][1];
      this.b1[i] -= scale * gb1[i];
    }
    for (let j = 0; j < this.h2; j++) {
      const row = this.W2[j];
      const g = gW2[j];
      for (let i = 0; i < this.h1; i++) row[i] -= scale * g[i];
      this.b2[j] -= scale * gb2[j];
      this.W3[j] -= scale * gW3[j];
    }
    this.b3 -= scale * gb3;

    return { loss: loss / n, acc: correct / n };
  }
}

/* ─────────────────────────────────────────────
   Datasets — coordinates live in [-1, 1]
   ───────────────────────────────────────────── */

const jitter = (amount: number) => (Math.random() - 0.5) * amount;

export function makeSpiral(n = 160): Point[] {
  const pts: Point[] = [];
  const per = Math.floor(n / 2);
  for (let c = 0; c < 2; c++) {
    for (let i = 0; i < per; i++) {
      const r = (i / per) * 0.92;
      const t = ((i / per) * 3.4 + c * Math.PI) * 1.15;
      pts.push({
        x: r * Math.sin(t) + jitter(0.09),
        y: r * Math.cos(t) + jitter(0.09),
        label: c as 0 | 1,
      });
    }
  }
  return pts;
}

export function makeCircles(n = 160): Point[] {
  const pts: Point[] = [];
  const per = Math.floor(n / 2);
  for (let i = 0; i < per; i++) {
    const t = Math.random() * Math.PI * 2;
    const r = 0.18 + Math.random() * 0.22;
    pts.push({ x: r * Math.cos(t), y: r * Math.sin(t), label: 0 });
  }
  for (let i = 0; i < per; i++) {
    const t = Math.random() * Math.PI * 2;
    const r = 0.66 + Math.random() * 0.24;
    pts.push({ x: r * Math.cos(t), y: r * Math.sin(t), label: 1 });
  }
  return pts;
}

export function makeXor(n = 160): Point[] {
  return Array.from({ length: n }, () => {
    const x = (Math.random() * 2 - 1) * 0.92;
    const y = (Math.random() * 2 - 1) * 0.92;
    return { x, y, label: (x * y > 0 ? 1 : 0) as 0 | 1 };
  });
}

export function makeMoons(n = 160): Point[] {
  const pts: Point[] = [];
  const per = Math.floor(n / 2);
  for (let i = 0; i < per; i++) {
    const t = (i / per) * Math.PI;
    pts.push({
      x: Math.cos(t) * 0.78 + jitter(0.12),
      y: Math.sin(t) * 0.62 - 0.26 + jitter(0.12),
      label: 0,
    });
  }
  for (let i = 0; i < per; i++) {
    const t = (i / per) * Math.PI;
    pts.push({
      x: 1 - Math.cos(t) * 0.78 - 0.98 + jitter(0.12),
      y: 1 - Math.sin(t) * 0.62 - 0.72 + jitter(0.12),
      label: 1,
    });
  }
  return pts;
}

export const DATASETS = {
  spiral: { label: "Spiral", make: makeSpiral },
  circles: { label: "Circles", make: makeCircles },
  xor: { label: "XOR", make: makeXor },
  moons: { label: "Moons", make: makeMoons },
} as const;

export type DatasetKey = keyof typeof DATASETS;
