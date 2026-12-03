import type { LatticeShape } from "@/types";

/**
 * Seven forms, one cloud of 216 points.
 * Each point is [x, y, z, accent] in roughly [-1, 1]; negative y is up.
 * `accent` blends the point from ivory (0) to amber (1).
 */
export type Point = [number, number, number, number];

export const POINT_COUNT = 216;

type Vec3 = [number, number, number];

function lerp3(a: Vec3, b: Vec3, t: number): Vec3 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

/** Deterministic PRNG so server and client agree on every form. */
function mulberry32(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Guarantee exactly POINT_COUNT points so every form can morph into every other. */
function fit(points: Point[]): Point[] {
  const out = points.slice(0, POINT_COUNT);
  for (let i = 0; out.length < POINT_COUNT; i++) out.push([...points[i % points.length]] as Point);
  return out;
}

/* FIG. 0 · ORGANIZATION — the signature 6×6×6 lattice, amber along its diagonal. */
function organization(): Point[] {
  const p: Point[] = [];
  const f = (v: number) => (v / 2.5 - 1) * 0.62;
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 6; j++)
      for (let k = 0; k < 6; k++) p.push([f(i), f(j), f(k), i === j && j === k ? 1 : 0]);
  return p;
}

/* FIG. 1 · TRAJECTORY — rising strata with an amber path ascending across the tiers. */
function trajectory(): Point[] {
  const p: Point[] = [];
  const tiers = 5;
  const width = 0.4;
  const top = (t: number) => 0.78 - t * 0.31;
  const depth = (t: number) => 0.62 - t * 0.07;

  for (let t = 0; t < tiers; t++) {
    const x0 = -1 + t * width;
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 8; j++)
        p.push([x0 + 0.02 + (i / 3) * (width - 0.06), top(t), -depth(t) + (j / 7) * depth(t) * 2, 0]);
  }
  // risers — the vertical faces between strata
  for (let t = 1; t < tiers; t++) {
    const x = -1 + t * width + 0.02;
    for (const side of [-1, 1])
      for (let k = 1; k <= 3; k++) p.push([x, top(t) + (k / 4) * (top(t - 1) - top(t)), side * depth(t), 0]);
  }
  // the ascending path
  for (let k = 0; k < 32; k++) {
    const s = k / 31;
    p.push([-0.9 + 1.8 * s, 0.56 - 1.24 * s, 0.3 * Math.sin(s * Math.PI) - 0.15 * s, 1]);
  }
  return p;
}

/* FIG. 2 · BOUNDARY — a deterministic cube bridged in amber to an adaptive inner constellation. */
function boundary(): Point[] {
  const p: Point[] = [];
  const h = 0.74;
  const corners: Vec3[] = [];
  for (const x of [-h, h]) for (const y of [-h, h]) for (const z of [-h, h]) corners.push([x, y, z]);
  for (const c of corners) p.push([c[0], c[1], c[2], 0]);
  for (let a = 0; a < 8; a++)
    for (let b = a + 1; b < 8; b++) {
      const A = corners[a];
      const B = corners[b];
      const diff = Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]) + Math.abs(A[2] - B[2]);
      if (Math.abs(diff - 2 * h) > 1e-6) continue; // edges only
      for (let k = 1; k <= 7; k++) {
        const v = lerp3(A, B, k / 8);
        p.push([v[0], v[1], v[2], 0]);
      }
    }
  // amber bridge: from the near-top corner inward to the core
  const from: Vec3 = [h, -h, h];
  const to: Vec3 = [0.2, -0.2, 0.2];
  for (let k = 0; k < 20; k++) {
    const v = lerp3(from, to, (k + 1) / 21);
    p.push([v[0], v[1], v[2], 1]);
  }
  // adaptive constellation — jittered clusters inside the boundary
  const rand = mulberry32(216);
  const centers: Vec3[] = [
    [0.12, -0.1, 0.1],
    [-0.16, 0.12, -0.08],
    [0.06, 0.16, -0.16],
  ];
  for (let i = 0; p.length < POINT_COUNT; i++) {
    const c = centers[i % centers.length];
    const u = rand() * 2 - 1;
    const th = rand() * Math.PI * 2;
    const r = 0.36 * Math.cbrt(rand());
    const s = Math.sqrt(1 - u * u);
    p.push([c[0] + r * s * Math.cos(th), c[1] + r * u, c[2] + r * s * Math.sin(th), i % 37 === 0 ? 1 : 0]);
  }
  return p;
}

/* FIG. 3 · ARTIFACTS — interlocking tetrahedra on a blueprint centerline, amber anchor vertices. */
function artifacts(): Point[] {
  const p: Point[] = [];
  const s = 0.6;
  const tetA: Vec3[] = [
    [s, s, s],
    [s, -s, -s],
    [-s, s, -s],
    [-s, -s, s],
  ];
  const tetB = tetA.map((v) => [-v[0], -v[1], -v[2]] as Vec3);
  for (const v of [...tetA, ...tetB]) p.push([v[0], v[1], v[2], 1]);
  for (const tet of [tetA, tetB])
    for (let a = 0; a < 4; a++)
      for (let b = a + 1; b < 4; b++)
        for (let k = 1; k <= 16; k++) {
          const v = lerp3(tet[a], tet[b], k / 17);
          p.push([v[0], v[1], v[2], 0]);
        }
  // dashed centerline, as on a drawing
  for (let k = 0; k < 16; k++) {
    if (k % 4 === 3) continue;
    p.push([0, -1.02 + (k / 15) * 2.04, 0, 0]);
  }
  // section ticks at the octahedral core
  for (const v of [
    [s, 0, 0],
    [-s, 0, 0],
    [0, 0, s],
    [0, 0, -s],
  ] as Vec3[])
    p.push([v[0], v[1], v[2], 0]);
  return p;
}

/* PhyloDIVas — a double helix with base-pair rungs. */
function phylodivas(): Point[] {
  const p: Point[] = [];
  const r = 0.44;
  const turns = 2.3 * Math.PI;
  for (let s = 0; s < 2; s++)
    for (let i = 0; i < 72; i++) {
      const y = -1 + (i / 71) * 2;
      const t = y * turns + s * Math.PI;
      p.push([Math.cos(t) * r, y, Math.sin(t) * r, 0]);
    }
  for (let g = 0; g < 12; g++) {
    const yr = -0.9 + g * (1.8 / 11);
    const tr = yr * turns;
    const hot = g === 4 || g === 8 ? 1 : 0;
    for (let q = 0; q < 6; q++) {
      const a = -1 + 2 * ((q + 0.5) / 6);
      p.push([Math.cos(tr) * r * a, yr, Math.sin(tr) * r * a, hot]);
    }
  }
  return p;
}

/* Degree & Direction — a branching decision tree with one amber path. */
function degreeAndDirection(): Point[] {
  const segs: [Vec3, Vec3, number][] = [[[0, -1.05, 0], [0, -0.72, 0], 1]];
  const grow = (x: number, y: number, z: number, l: number, onPath: boolean) => {
    if (l > 4) return;
    const sp = 0.6 * Math.pow(0.64, l - 1);
    const axisX = l % 2 === 1;
    for (const s of [-1, 1]) {
      const c: Vec3 = [x + (axisX ? s * sp : 0), y + 0.36, z + (axisX ? 0 : s * sp)];
      const hot = onPath && s === 1 ? 1 : 0;
      segs.push([[x, y, z], c, hot]);
      grow(c[0], c[1], c[2], l + 1, hot === 1);
    }
  };
  grow(0, -0.72, 0, 1, true);
  const p: Point[] = [];
  for (const [a, b, hot] of segs)
    for (let k = 0; k < 7; k++) {
      const v = lerp3(a, b, (k + 1) / 7);
      p.push([v[0], v[1], v[2], hot]);
    }
  return p;
}

/* NextStopPhilly — a street grid ringed by a 24-hour dial, with amber event pins. */
function nextstopphilly(): Point[] {
  const p: Point[] = [];
  const g = 0.45;
  for (let h = 0; h < 24; h++) {
    const a = (h / 24) * Math.PI * 2;
    p.push([Math.cos(a), g, Math.sin(a), 1]);
  }
  for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) p.push([-0.66 + i * 0.12, g, -0.66 + j * 0.12, 0]);
  const pins = [
    [2, 3],
    [5, 8],
    [8, 2],
    [9, 9],
    [3, 10],
    [6, 5],
    [10, 6],
    [1, 7],
  ];
  pins.forEach(([cx, cz], n) => {
    const h = 0.28 + (n % 4) * 0.1;
    for (let k = 0; k < 6; k++) p.push([-0.66 + cx * 0.12, g - 0.06 - (k / 5) * h, -0.66 + cz * 0.12, 1]);
  });
  return p;
}

const builders: Record<LatticeShape, () => Point[]> = {
  organization,
  trajectory,
  boundary,
  artifacts,
  phylodivas,
  "degree-and-direction": degreeAndDirection,
  nextstopphilly,
};

const cache = new Map<LatticeShape, Point[]>();

export function getForm(shape: LatticeShape): Point[] {
  let form = cache.get(shape);
  if (!form) {
    form = fit(builders[shape]());
    cache.set(shape, form);
  }
  return form;
}

/** Plain-language descriptions for assistive technology. */
export const FORM_DESCRIPTIONS: Record<LatticeShape, string> = {
  organization: "A slowly turning six-by-six-by-six lattice of points.",
  trajectory: "Stepped strata rising left to right, with an amber path ascending across them.",
  boundary: "A crisp wireframe cube joined by an amber bridge to a loose inner constellation.",
  artifacts: "Two interlocking tetrahedra on a dashed centerline, anchored by amber vertices.",
  phylodivas: "A double helix with base-pair rungs.",
  "degree-and-direction": "A branching decision tree with one path highlighted in amber.",
  nextstopphilly: "A city street grid inside a 24-hour ring, with amber event pins rising from it.",
};
