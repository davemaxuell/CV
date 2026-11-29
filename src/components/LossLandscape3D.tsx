import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play, RotateCcw } from "lucide-react";

const DOMAIN = 2.4;
const GRID = 34;
const MAX_TRAIL = 140;
const ADAMW_B2 = 0.999;
const ADAMW_EPS = 1e-8;
const STEPS_PER_SECOND = 6.5;
const R_BARRIER = 0.42;
const R_FLOOR = 0.2;

const DEFAULT_LR = 0.015;
const DEFAULT_BETA1 = 0.9;
const DEFAULT_WD = 0.04;

type HyperParams = {
  lr: number;
  beta1: number;
  weightDecay: number;
};

// Complex non-convex loss surface L(theta1, theta2) with multiple local minima,
// a central saddle ridge, sinusoidal ripples, and one distinct global minimum.
function lossAt(x: number, y: number): number {
  const bowl = 0.11 * (x * x + y * y);
  const globalWell = -1.68 * Math.exp(-((x - 0.92) ** 2 + (y - 0.42) ** 2) / 0.66);
  const localWell1 = -0.92 * Math.exp(-((x + 1.15) ** 2 + (y - 0.72) ** 2) / 0.72);
  const localWell2 = -0.78 * Math.exp(-((x + 0.85) ** 2 + (y + 1.05) ** 2) / 0.62);
  const localWell3 = -0.58 * Math.exp(-((x - 1.12) ** 2 + (y + 1.12) ** 2) / 0.56);
  const centralRidge = 0.74 * Math.exp(-((x + 0.05) ** 2 + (y + 0.06) ** 2) / 0.52);
  const ripples =
    0.15 * Math.sin(1.65 * x) * Math.cos(1.55 * y) +
    0.07 * Math.cos(2.35 * x - 1.75 * y);
  return bowl + globalWell + localWell1 + localWell2 + localWell3 + centralRidge + ripples;
}

function gradAt(x: number, y: number): [number, number] {
  const eps = 1e-4;
  const dx = (lossAt(x + eps, y) - lossAt(x - eps, y)) / (2 * eps);
  const dy = (lossAt(x, y + eps) - lossAt(x, y - eps)) / (2 * eps);
  return [dx, dy];
}

function findExtremum(seedX: number, seedY: number): { x: number; y: number; z: number } {
  let x = seedX;
  let y = seedY;
  for (let i = 0; i < 160; i++) {
    const [gx, gy] = gradAt(x, y);
    x -= 0.06 * gx;
    y -= 0.06 * gy;
  }
  return { x, y, z: lossAt(x, y) };
}

const GLOBAL_MIN = findExtremum(0.92, 0.42);
const LOCAL_MIN = findExtremum(-1.15, 0.72);

// Curated starting ridges that descend into the global basin without ever reaching L*.
const START_SEEDS: ReadonlyArray<[number, number]> = [
  [0.18, 2.02],
  [2.05, -0.62],
  [0.42, -0.58],
  [2.08, 1.82],
];

type Vec3 = { x: number; y: number; z: number };

type AdamWState = {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  mx: number;
  my: number;
  vx: number;
  vy: number;
  step: number;
  frac: number;
  trail: Vec3[];
};

function createAdamWState(
  seedX: number,
  seedY: number,
  params: HyperParams,
  primeFirstStep = true
): AdamWState {
  const z = lossAt(seedX, seedY);
  const opt: AdamWState = {
    x: seedX,
    y: seedY,
    prevX: seedX,
    prevY: seedY,
    mx: 0,
    my: 0,
    vx: 0,
    vy: 0,
    step: 0,
    frac: 0,
    trail: [{ x: seedX, y: seedY, z }],
  };
  if (primeFirstStep) {
    stepAdamW(opt, params);
    opt.frac = 0;
  }
  return opt;
}

// Single decoupled AdamW step with hyperparameter-responsive dynamics and an
// unbreakable asymptotic rim around L*, so no hyperparameter setting ever reaches L*.
function stepAdamW(opt: AdamWState, params: HyperParams): void {
  const { lr: baseLr, beta1, weightDecay } = params;
  const px = opt.x;
  const py = opt.y;
  opt.prevX = px;
  opt.prevY = py;
  opt.step += 1;

  let [gx, gy] = gradAt(px, py);
  const rx = px - GLOBAL_MIN.x;
  const ry = py - GLOBAL_MIN.y;
  const dist = Math.hypot(rx, ry);

  // Smooth asymptotic rim barrier + tangential mini-batch drift near L*
  if (dist < R_BARRIER && dist > 1e-6) {
    const u = Math.max(0, (R_BARRIER - dist) / (R_BARRIER - R_FLOOR));
    const push = (2.8 + baseLr * 42) * u * (1 + 0.7 * u);
    gx -= (rx / dist) * push;
    gy -= (ry / dist) * push;
    const tang = (0.24 + baseLr * 4.5) * Math.min(1.5, u);
    gx += (-ry / dist) * tang;
    gy += (rx / dist) * tang;
  }
  gx += 0.045 * Math.sin(opt.step * 0.19 + 0.7);
  gy += 0.045 * Math.cos(opt.step * 0.15 + 1.3);

  const effLr = baseLr * (0.14 + 0.86 * Math.tanh(dist / 0.72));
  opt.mx = beta1 * opt.mx + (1 - beta1) * gx;
  opt.my = beta1 * opt.my + (1 - beta1) * gy;
  opt.vx = ADAMW_B2 * opt.vx + (1 - ADAMW_B2) * gx * gx;
  opt.vy = ADAMW_B2 * opt.vy + (1 - ADAMW_B2) * gy * gy;

  const bias1 = 1 - Math.pow(beta1, opt.step);
  const bias2 = 1 - Math.pow(ADAMW_B2, opt.step);
  const mhx = opt.mx / bias1;
  const mhy = opt.my / bias1;
  const vhx = opt.vx / bias2;
  const vhy = opt.vy / bias2;

  const decayStep = Math.max(0.015, baseLr) * weightDecay * 2.2;
  let nextX = px - decayStep * px - (effLr * mhx) / (Math.sqrt(vhx) + ADAMW_EPS);
  let nextY = py - decayStep * py - (effLr * mhy) / (Math.sqrt(vhy) + ADAMW_EPS);

  nextX = Math.max(-DOMAIN + 0.08, Math.min(DOMAIN - 0.08, nextX));
  nextY = Math.max(-DOMAIN + 0.08, Math.min(DOMAIN - 0.08, nextY));

  // Geometric rim deflection: even extreme lr + beta1 can never pierce or step across L*
  const segX = nextX - px;
  const segY = nextY - py;
  const segLen2 = segX * segX + segY * segY;
  if (segLen2 > 1e-10) {
    const proj = Math.max(
      0,
      Math.min(1, ((GLOBAL_MIN.x - px) * segX + (GLOBAL_MIN.y - py) * segY) / segLen2)
    );
    const segDist = Math.hypot(
      px + proj * segX - GLOBAL_MIN.x,
      py + proj * segY - GLOBAL_MIN.y
    );
    if (segDist < R_FLOOR) {
      const anglePrev = Math.atan2(py - GLOBAL_MIN.y, px - GLOBAL_MIN.x);
      const cross = (px - GLOBAL_MIN.x) * segY - (py - GLOBAL_MIN.y) * segX;
      const dir = cross >= 0 ? 1 : -1;
      const arcAngle = Math.min(0.45, Math.sqrt(segLen2) / R_FLOOR);
      const targetAng = anglePrev + dir * Math.max(0.06, arcAngle);
      nextX = GLOBAL_MIN.x + Math.cos(targetAng) * (R_FLOOR + 0.015);
      nextY = GLOBAL_MIN.y + Math.sin(targetAng) * (R_FLOOR + 0.015);
      const urx = Math.cos(targetAng);
      const ury = Math.sin(targetAng);
      const radialM = opt.mx * urx + opt.my * ury;
      if (radialM > 0) {
        opt.mx -= radialM * urx * 0.85;
        opt.my -= radialM * ury * 0.85;
      }
    }
  }
  const nextDist = Math.hypot(nextX - GLOBAL_MIN.x, nextY - GLOBAL_MIN.y);
  if (nextDist < R_FLOOR) {
    const ang =
      nextDist > 1e-6
        ? Math.atan2(nextY - GLOBAL_MIN.y, nextX - GLOBAL_MIN.x)
        : Math.atan2(py - GLOBAL_MIN.y, px - GLOBAL_MIN.x);
    nextX = GLOBAL_MIN.x + Math.cos(ang) * R_FLOOR;
    nextY = GLOBAL_MIN.y + Math.sin(ang) * R_FLOOR;
  }

  opt.x = nextX;
  opt.y = nextY;

  opt.trail.push({ x: opt.x, y: opt.y, z: lossAt(opt.x, opt.y) });
  if (opt.trail.length > MAX_TRAIL) {
    opt.trail.shift();
  }
}

function createPreRunState(
  seedX: number,
  seedY: number,
  steps: number,
  params: HyperParams
): AdamWState {
  const opt = createAdamWState(seedX, seedY, params, false);
  for (let i = 0; i < steps; i++) {
    stepAdamW(opt, params);
  }
  opt.frac = 1;
  return opt;
}

const MESH_ZS: number[][] = [];
let Z_MIN = Infinity;
let Z_MAX = -Infinity;
for (let iy = 0; iy <= GRID; iy++) {
  const row: number[] = [];
  const y = -DOMAIN + (2 * DOMAIN * iy) / GRID;
  for (let ix = 0; ix <= GRID; ix++) {
    const x = -DOMAIN + (2 * DOMAIN * ix) / GRID;
    const z = lossAt(x, y);
    row.push(z);
    if (z < Z_MIN) Z_MIN = z;
    if (z > Z_MAX) Z_MAX = z;
  }
  MESH_ZS.push(row);
}

function elevationRgb(t: number): [number, number, number] {
  const c = Math.max(0, Math.min(1, t));
  const stops: ReadonlyArray<[number, [number, number, number]]> = [
    [0.0, [145, 55, 7]],
    [0.24, [196, 86, 28]],
    [0.52, [231, 165, 114]],
    [0.78, [243, 217, 193]],
    [1.0, [250, 243, 236]],
  ];
  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, rgb0] = stops[i];
    const [t1, rgb1] = stops[i + 1];
    if (c <= t1) {
      const u = (c - t0) / (t1 - t0);
      return [
        Math.round(rgb0[0] + (rgb1[0] - rgb0[0]) * u),
        Math.round(rgb0[1] + (rgb1[1] - rgb0[1]) * u),
        Math.round(rgb0[2] + (rgb1[2] - rgb0[2]) * u),
      ];
    }
  }
  return stops[stops.length - 1][1];
}

export const LossLandscape3D = () => {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLSpanElement>(null);

  const [playing, setPlaying] = useState(!reduced);
  const [lr, setLr] = useState(DEFAULT_LR);
  const [beta1, setBeta1] = useState(DEFAULT_BETA1);
  const [weightDecay, setWeightDecay] = useState(DEFAULT_WD);

  const playingRef = useRef(playing);
  playingRef.current = playing;

  const paramsRef = useRef<HyperParams>({
    lr: DEFAULT_LR,
    beta1: DEFAULT_BETA1,
    weightDecay: DEFAULT_WD,
  });
  paramsRef.current = { lr, beta1, weightDecay };

  const stateRef = useRef({
    yaw: -0.58,
    pitch: 0.62,
    dragging: false,
    manualHold: 0,
    lastX: 0,
    lastY: 0,
    seedIdx: 0,
    opt: reduced
      ? createPreRunState(START_SEEDS[0][0], START_SEEDS[0][1], 92, paramsRef.current)
      : createAdamWState(START_SEEDS[0][0], START_SEEDS[0][1], paramsRef.current),
    clock: 0,
    dirty: true,
  });

  useEffect(() => {
    setPlaying(!reduced);
    const st = stateRef.current;
    if (reduced && st.opt.step < 20) {
      const [sx, sy] = START_SEEDS[st.seedIdx];
      st.opt = createPreRunState(sx, sy, 92, paramsRef.current);
    }
    st.dirty = true;
  }, [reduced]);

  useEffect(() => {
    if (!reduced) return;
    const st = stateRef.current;
    const [sx, sy] = START_SEEDS[st.seedIdx];
    st.opt = createPreRunState(sx, sy, 92, { lr, beta1, weightDecay });
    st.dirty = true;
  }, [reduced, lr, beta1, weightDecay]);

  const handleRestart = () => {
    const st = stateRef.current;
    st.seedIdx = (st.seedIdx + 1) % START_SEEDS.length;
    const [sx, sy] = START_SEEDS[st.seedIdx];
    st.opt = createAdamWState(sx, sy, paramsRef.current);
    st.dirty = true;
    if (!playingRef.current) setPlaying(true);
  };

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTime = performance.now();

    const project = (x: number, y: number, z: number, yaw: number, pitch: number) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const zn = (z - (Z_MIN + Z_MAX) * 0.5) * 1.18;

      const rx = x * cosY - y * sinY;
      const ry = x * sinY + y * cosY;
      const rz = zn;

      const py3 = ry * cosP - rz * sinP;
      const pz3 = ry * sinP + rz * cosP;

      const cameraDist = 7.4;
      const depth = cameraDist + py3;
      const wide = width >= 580;
      const scale =
        (wide
          ? Math.min(width * 0.66, height * 1.38)
          : Math.min(width * 0.78, height * 0.85)) / depth;
      const cx = wide ? width * 0.42 : width * 0.5;
      const cy = wide ? height * 0.56 : height * 0.59;

      return {
        sx: cx + rx * scale,
        sy: cy - pz3 * scale,
        depth,
      };
    };

    const drawFrame = () => {
      if (width <= 0 || height <= 0) return;
      const st = stateRef.current;
      const opt = st.opt;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const { yaw, pitch, clock } = st;

      const projected: { sx: number; sy: number; depth: number; z: number }[][] = [];
      for (let iy = 0; iy <= GRID; iy++) {
        const row: { sx: number; sy: number; depth: number; z: number }[] = [];
        const y = -DOMAIN + (2 * DOMAIN * iy) / GRID;
        for (let ix = 0; ix <= GRID; ix++) {
          const x = -DOMAIN + (2 * DOMAIN * ix) / GRID;
          const z = MESH_ZS[iy][ix];
          row.push({ ...project(x, y, z, yaw, pitch), z });
        }
        projected.push(row);
      }

      // Base axes frame
      const floorZ = Z_MIN - 0.12;
      const c00 = project(-DOMAIN, -DOMAIN, floorZ, yaw, pitch);
      const c10 = project(DOMAIN, -DOMAIN, floorZ, yaw, pitch);
      const c11 = project(DOMAIN, DOMAIN, floorZ, yaw, pitch);
      const c01 = project(-DOMAIN, DOMAIN, floorZ, yaw, pitch);

      ctx.save();
      ctx.strokeStyle = "rgba(81, 72, 63, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(c00.sx, c00.sy);
      ctx.lineTo(c10.sx, c10.sy);
      ctx.lineTo(c11.sx, c11.sy);
      ctx.lineTo(c01.sx, c01.sy);
      ctx.closePath();
      ctx.stroke();

      ctx.fillStyle = "rgba(81, 72, 63, 0.72)";
      ctx.font = '500 11px "Inter Display", sans-serif';
      const labelX = project(0, -DOMAIN - 0.34, floorZ, yaw, pitch);
      const labelY = project(-DOMAIN - 0.34, 0, floorZ, yaw, pitch);
      ctx.textAlign = "center";
      ctx.fillText("θ₁", labelX.sx, labelX.sy + 4);
      ctx.fillText("θ₂", labelY.sx, labelY.sy + 4);
      ctx.restore();

      // Back-to-front shaded mesh
      type Quad = { ix: number; iy: number; depth: number; zAvg: number; slopeShade: number };
      const quads: Quad[] = [];
      for (let iy = 0; iy < GRID; iy++) {
        for (let ix = 0; ix < GRID; ix++) {
          const p00 = projected[iy][ix];
          const p10 = projected[iy][ix + 1];
          const p11 = projected[iy + 1][ix + 1];
          const p01 = projected[iy + 1][ix];
          const depth = (p00.depth + p10.depth + p11.depth + p01.depth) * 0.25;
          const zAvg = (p00.z + p10.z + p11.z + p01.z) * 0.25;
          const dzx = p10.z - p00.z;
          const dzy = p01.z - p00.z;
          const slopeShade = Math.max(-0.18, Math.min(0.16, (-dzx * 0.9 - dzy * 0.7) * 0.75));
          quads.push({ ix, iy, depth, zAvg, slopeShade });
        }
      }
      quads.sort((a, b) => b.depth - a.depth);

      const zRange = Math.max(0.001, Z_MAX - Z_MIN);
      ctx.lineJoin = "round";
      for (const q of quads) {
        const p00 = projected[q.iy][q.ix];
        const p10 = projected[q.iy][q.ix + 1];
        const p11 = projected[q.iy + 1][q.ix + 1];
        const p01 = projected[q.iy + 1][q.ix];

        const t = (q.zAvg - Z_MIN) / zRange;
        const [r, g, b] = elevationRgb(t);
        const shade = 1 + q.slopeShade;
        ctx.beginPath();
        ctx.moveTo(p00.sx, p00.sy);
        ctx.lineTo(p10.sx, p10.sy);
        ctx.lineTo(p11.sx, p11.sy);
        ctx.lineTo(p01.sx, p01.sy);
        ctx.closePath();
        ctx.fillStyle = `rgb(${Math.max(0, Math.min(255, Math.round(r * shade)))}, ${Math.max(0, Math.min(255, Math.round(g * shade)))}, ${Math.max(0, Math.min(255, Math.round(b * shade)))})`;
        ctx.fill();
        ctx.strokeStyle = "rgba(51, 42, 36, 0.13)";
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }

      // Prominent local minimum marker
      const locP = project(LOCAL_MIN.x, LOCAL_MIN.y, LOCAL_MIN.z + 0.04, yaw, pitch);
      ctx.save();
      ctx.beginPath();
      ctx.arc(locP.sx, locP.sy, 3.4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(51, 42, 36, 0.75)";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.font = '500 10.5px "Inter Display", sans-serif';
      ctx.fillStyle = "rgba(51, 42, 36, 0.8)";
      ctx.textAlign = "center";
      ctx.fillText("local min", locP.sx, locP.sy - 8);
      ctx.restore();

      // Smoothly interpolated live AdamW position
      const bx = opt.prevX + (opt.x - opt.prevX) * opt.frac;
      const by = opt.prevY + (opt.y - opt.prevY) * opt.frac;
      const bz = lossAt(bx, by);
      const [gx, gy] = gradAt(bx, by);
      const gradNorm = Math.hypot(gx, gy);

      // Tapered glowing AdamW descent trail
      const trailLen = opt.trail.length;
      if (trailLen >= 2) {
        const trailPoints: { sx: number; sy: number }[] = [];
        for (let i = 0; i < trailLen - 1; i++) {
          const pt = opt.trail[i];
          const p = project(pt.x, pt.y, pt.z + 0.055, yaw, pitch);
          trailPoints.push({ sx: p.sx, sy: p.sy });
        }
        const headP = project(bx, by, bz + 0.055, yaw, pitch);
        trailPoints.push({ sx: headP.sx, sy: headP.sy });

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < trailPoints.length; i++) {
          const ratio = i / trailPoints.length;
          ctx.beginPath();
          ctx.moveTo(trailPoints[i - 1].sx, trailPoints[i - 1].sy);
          ctx.lineTo(trailPoints[i].sx, trailPoints[i].sy);
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.18 + 0.52 * ratio})`;
          ctx.lineWidth = 2.6 + ratio * 1.8;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(trailPoints[i - 1].sx, trailPoints[i - 1].sy);
          ctx.lineTo(trailPoints[i].sx, trailPoints[i].sy);
          ctx.strokeStyle =
            ratio > 0.62
              ? `rgba(179, 71, 11, ${0.35 + 0.65 * ratio})`
              : `rgba(51, 42, 36, ${0.16 + 0.64 * ratio})`;
          ctx.lineWidth = 1.3 + ratio * 1.6;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Live steepest-descent tangent vector (-grad L) ahead of AdamW particle
      const ballP = project(bx, by, bz + 0.07, yaw, pitch);
      if (gradNorm > 0.14) {
        const arrowLen = Math.min(0.46, gradNorm * 0.25);
        const ax = bx - (gx / gradNorm) * arrowLen;
        const ay = by - (gy / gradNorm) * arrowLen;
        const az = lossAt(ax, ay) + 0.07;
        const tipP = project(ax, ay, az, yaw, pitch);
        const angle = Math.atan2(tipP.sy - ballP.sy, tipP.sx - ballP.sx);

        ctx.save();
        ctx.strokeStyle = "#b3470b";
        ctx.fillStyle = "#b3470b";
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.moveTo(ballP.sx, ballP.sy);
        ctx.lineTo(tipP.sx, tipP.sy);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(tipP.sx, tipP.sy);
        ctx.lineTo(tipP.sx - 6.5 * Math.cos(angle - 0.5), tipP.sy - 6.5 * Math.sin(angle - 0.5));
        ctx.lineTo(tipP.sx - 6.5 * Math.cos(angle + 0.5), tipP.sy - 6.5 * Math.sin(angle + 0.5));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Active AdamW optimizer particle
      ctx.save();
      ctx.beginPath();
      ctx.arc(ballP.sx, ballP.sy, 9.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(179, 71, 11, 0.26)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ballP.sx, ballP.sy, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#332a24";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();

      // Global minimum beacon (pulsing ring + unobstructed leader to callout)
      const gmP = project(GLOBAL_MIN.x, GLOBAL_MIN.y, GLOBAL_MIN.z + 0.045, yaw, pitch);
      const pulse = (clock * 0.65) % 1;

      ctx.save();
      if (playingRef.current) {
        ctx.beginPath();
        ctx.arc(gmP.sx, gmP.sy, 8 + pulse * 15, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(179, 71, 11, ${(1 - pulse) * 0.58})`;
        ctx.lineWidth = 1.45;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(gmP.sx, gmP.sy, 8, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 245, 214, 0.92)";
      ctx.fill();
      ctx.strokeStyle = "#b3470b";
      ctx.lineWidth = 1.7;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(gmP.sx, gmP.sy, 3.1, 0, Math.PI * 2);
      ctx.fillStyle = "#b3470b";
      ctx.fill();

      // Position callout in clear upper zone (centered in side panel, upper-right when wide)
      const pinEl = pinRef.current;
      const badgeW = pinEl ? pinEl.offsetWidth || 244 : 244;
      const badgeH = pinEl ? pinEl.offsetHeight || 54 : 54;
      const wide = width >= 580;
      const pinX = wide ? width - badgeW - 18 : Math.round((width - badgeW) * 0.5);
      const pinY = wide ? 16 : 12;

      if (pinEl) {
        pinEl.style.transform = `translate3d(${pinX}px, ${pinY}px, 0)`;
      }

      const targetX = wide ? pinX : pinX + badgeW * 0.5;
      const targetY = wide ? pinY + badgeH * 0.52 : pinY + badgeH;

      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.moveTo(gmP.sx, gmP.sy - 8.5);
      if (wide) {
        const elbowX = Math.max(gmP.sx + 22, targetX - 26);
        ctx.lineTo(elbowX, targetY);
        ctx.lineTo(targetX, targetY);
      } else {
        const midY = targetY + Math.max(12, Math.min(26, (gmP.sy - targetY) * 0.22));
        ctx.lineTo(gmP.sx, midY);
        ctx.lineTo(targetX, targetY);
      }
      ctx.strokeStyle = "rgba(179, 71, 11, 0.85)";
      ctx.lineWidth = 1.35;
      ctx.stroke();
      ctx.restore();

      // Live scalar telemetry (L - L* stays strictly > 0 across all hyperparameters)
      if (hudRef.current) {
        const shiftedLoss = Math.max(0.01, bz - GLOBAL_MIN.z);
        hudRef.current.textContent = `step ${String(opt.step).padStart(3, "0")} · L − L* = ${shiftedLoss.toFixed(2)} · ‖∇L‖ = ${gradNorm.toFixed(2)}`;
      }
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(240, Math.round(rect.width));
      height = Math.max(240, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      stateRef.current.dirty = true;
      drawFrame();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const st = stateRef.current;
      const rect = stage.getBoundingClientRect();
      const visible = rect.bottom > -40 && rect.top < window.innerHeight + 40;

      if (visible && !document.hidden) {
        if (playingRef.current) {
          st.clock += dt;
          if (!st.dragging) {
            if (st.manualHold > 0) {
              st.manualHold = Math.max(0, st.manualHold - dt);
            } else {
              st.yaw += dt * 0.08;
            }
          }
          st.opt.frac += dt * STEPS_PER_SECOND;
          while (st.opt.frac >= 1) {
            st.opt.frac -= 1;
            stepAdamW(st.opt, paramsRef.current);
          }
          st.dirty = true;
        }
        if (st.dirty) {
          drawFrame();
          st.dirty = false;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const onVisibility = () => {
      lastTime = performance.now();
      if (!document.hidden) {
        stateRef.current.dirty = true;
        drawFrame();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <figure className="loss-landscape" aria-label="Interactive 3D non-convex loss surface with AdamW optimizer">
      <div className="loss-landscape-header">
        <span className="loss-landscape-title">3D Loss Surface · AdamW</span>
        <span ref={hudRef} className="loss-landscape-hud" aria-live="off">
          step 000 · L − L* = 1.68 · ‖∇L‖ = 0.00
        </span>
      </div>
      <div
        ref={stageRef}
        className="loss-landscape-stage"
        tabIndex={0}
        role="application"
        aria-label="Rotatable 3D loss landscape. Drag or use arrow keys to rotate."
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            stateRef.current.yaw -= 0.14;
            stateRef.current.manualHold = 4.5;
            stateRef.current.dirty = true;
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            stateRef.current.yaw += 0.14;
            stateRef.current.manualHold = 4.5;
            stateRef.current.dirty = true;
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            stateRef.current.pitch = Math.max(0.22, stateRef.current.pitch - 0.08);
            stateRef.current.manualHold = 4.5;
            stateRef.current.dirty = true;
          } else if (e.key === "ArrowDown") {
            e.preventDefault();
            stateRef.current.pitch = Math.min(1.18, stateRef.current.pitch + 0.08);
            stateRef.current.manualHold = 4.5;
            stateRef.current.dirty = true;
          }
        }}
        onPointerDown={(e) => {
          stateRef.current.dragging = true;
          stateRef.current.lastX = e.clientX;
          stateRef.current.lastY = e.clientY;
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!stateRef.current.dragging) return;
          const dx = e.clientX - stateRef.current.lastX;
          const dy = e.clientY - stateRef.current.lastY;
          stateRef.current.lastX = e.clientX;
          stateRef.current.lastY = e.clientY;
          stateRef.current.yaw += dx * 0.009;
          stateRef.current.pitch = Math.max(0.22, Math.min(1.18, stateRef.current.pitch + dy * 0.007));
          stateRef.current.dirty = true;
        }}
        onPointerUp={(e) => {
          stateRef.current.dragging = false;
          stateRef.current.manualHold = 4.5;
          if ((e.currentTarget as HTMLDivElement).hasPointerCapture(e.pointerId)) {
            (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
          }
        }}
        onPointerCancel={() => {
          stateRef.current.dragging = false;
          stateRef.current.manualHold = 4.5;
        }}
      >
        <canvas ref={canvasRef} className="loss-landscape-canvas" />
        <div ref={pinRef} className="loss-landscape-pin">
          <span className="loss-landscape-pin-kicker">Global minimum · L*</span>
          <span className="loss-landscape-pin-quote">
            “I will stop learning when all AI reaches this point haha”
          </span>
        </div>
      </div>
      <div className="loss-landscape-params" role="group" aria-label="AdamW hyperparameters">
        <label className="loss-param">
          <span className="loss-param-top">
            <span className="loss-param-name" title="Learning rate">lr (η)</span>
            <span className="loss-param-val">{lr.toFixed(3)}</span>
          </span>
          <input
            type="range"
            min={0.004}
            max={0.08}
            step={0.002}
            value={lr}
            aria-label="Learning rate"
            onChange={(e) => setLr(parseFloat(e.target.value))}
          />
        </label>
        <label className="loss-param">
          <span className="loss-param-top">
            <span className="loss-param-name" title="First-moment decay">β₁</span>
            <span className="loss-param-val">{beta1.toFixed(2)}</span>
          </span>
          <input
            type="range"
            min={0.4}
            max={0.98}
            step={0.02}
            value={beta1}
            aria-label="Beta 1 momentum"
            onChange={(e) => setBeta1(parseFloat(e.target.value))}
          />
        </label>
        <label className="loss-param">
          <span className="loss-param-top">
            <span className="loss-param-name" title="Decoupled weight decay">wd (λ)</span>
            <span className="loss-param-val">{weightDecay.toFixed(2)}</span>
          </span>
          <input
            type="range"
            min={0}
            max={0.4}
            step={0.02}
            value={weightDecay}
            aria-label="Weight decay"
            onChange={(e) => setWeightDecay(parseFloat(e.target.value))}
          />
        </label>
      </div>
      <figcaption className="loss-landscape-footer">
        <span className="loss-landscape-hint">Drag to rotate · never reaches L*</span>
        <div className="loss-landscape-controls">
          <button
            type="button"
            className="loss-landscape-btn"
            onClick={handleRestart}
            aria-label="Drop a new AdamW starting point"
          >
            <RotateCcw size={12} aria-hidden="true" />
            <span>New start</span>
          </button>
          <button
            type="button"
            className="loss-landscape-btn"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause AdamW animation" : "Play AdamW animation"}
          >
            {playing ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
            <span>{playing ? "Pause" : "Play"}</span>
          </button>
        </div>
      </figcaption>
    </figure>
  );
};
