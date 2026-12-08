import { ChapterData, PracticeQuestion, QuestionDifficulty } from '../types/course';
import {
  G_STD,
  analyzeSignificantFigures,
  atwoodMachine,
  axialStressStrain,
  bankedRoadAngleDeg,
  beltPulleyOutputRpm,
  boatRiverVelocity,
  bulkCompression,
  classifyFourBar,
  collision1D,
  com1D,
  compoundGearTrain,
  computeMOI,
  crossTorque,
  dotWork,
  elongationPercent,
  flatTurnMaxSpeed,
  freeFallSpeed,
  inclineFriction,
  kinematics1D,
  kmhToMs,
  kutzbachDOF,
  liftNormal,
  materialBeamCheck,
  motorDeceleration,
  nthSecondDisplacement,
  orderOfMagnitude,
  projectileMetrics,
  roundTo,
  rpmToRadPerSec,
  shearDeformation,
  simpleGearTrain,
  sliderCrankStroke,
  springEnergy,
  vectorResultant,
  verticalCircleSpeeds,
  verticalCircleTension,
} from './physics';

export interface TopicKeywordEntry {
  chapterId: string;
  label: string;
  keywords: string[];
}

export const TOPIC_CATALOG: TopicKeywordEntry[] = [
  { chapterId: 'L1', label: 'Units, Dimensions & Sig Figs', keywords: ['l1', 'unit', 'dimension', 'sig fig', 'significant', 'order of magnitude', 'homogeneity', 'error', 'km/h'] },
  { chapterId: 'L2', label: 'Vectors, Dot/Cross & Calculus', keywords: ['l2', 'vector', 'triangle', 'parallelogram', 'dot', 'cross', 'torque', 'component', 'calculus', 'derivative', 'integral'] },
  { chapterId: 'L3', label: '1D Kinematics & Motion Graphs', keywords: ['l3', 'kinematic', 'suvat', 'velocity', 'acceleration', 'jerk', 'graph', 'nth', 'straight line'] },
  { chapterId: 'L4', label: 'Projectiles & Relative Velocity', keywords: ['l4', 'projectile', 'range', 'height', 'flight', 'parabola', 'relative', 'boat', 'river', '2d'] },
  { chapterId: 'L5', label: "Newton's Laws & FBDs", keywords: ['l5', 'newton', 'force', 'fbd', 'free body', 'lift', 'elevator', 'atwood', 'inertia', 'pseudo', 'impulse'] },
  { chapterId: 'L6', label: 'Friction & Angle of Repose', keywords: ['l6', 'friction', 'repose', 'static', 'kinetic', 'incline', 'slip', 'skid', 'turn'] },
  { chapterId: 'L7', label: 'Circular Motion & Vertical Loop', keywords: ['l7', 'circular', 'centripetal', 'centrifugal', 'vertical circle', 'loop', 'banked', 'angular', 'ucm'] },
  { chapterId: 'L8', label: 'Work, Energy & Power', keywords: ['l8', 'work', 'energy', 'power', 'kinetic', 'potential', 'spring', 'hooke', 'conservative', 'free fall'] },
  { chapterId: 'L9', label: 'Centre of Mass & Momentum', keywords: ['l9', 'com', 'centre of mass', 'center of mass', 'momentum', 'boat', 'semicircular', 'cone', 'hemisphere'] },
  { chapterId: 'L10', label: 'Collisions & Restitution', keywords: ['l10', 'collision', 'elastic', 'inelastic', 'restitution', 'impact', 'stick'] },
  { chapterId: 'L11-12', label: 'Rotation & Moment of Inertia', keywords: ['l11', 'l12', 'rotation', 'moi', 'moment of inertia', 'parallel axis', 'perpendicular axis', 'disc', 'ring', 'cylinder', 'rod', 'rpm', 'flywheel'] },
  { chapterId: 'L15', label: 'Links, Joints & Kinematic Pairs', keywords: ['l15', 'link', 'joint', 'pair', 'lower pair', 'higher pair', 'screw', 'cylindrical', 'spherical', 'revolute', 'prismatic'] },
  { chapterId: 'L15-16', label: 'DOF & Kutzbach Mobility', keywords: ['l16', 'dof', 'degree of freedom', 'degrees of freedom', 'kutzbach', 'mobility', 'grubler', 'diagonal', 'redundant'] },
  { chapterId: 'L17', label: 'Four-Bar & Grashof Criterion', keywords: ['l17', 'four-bar', 'four bar', '4-bar', 'grashof', 'inversion', 'crank', 'rocker', 'change point', 'freudenstein'] },
  { chapterId: 'L18', label: 'Belt, Chain & R2R/R2T Drives', keywords: ['l18', 'belt', 'pulley', 'chain', 'sprocket', 'r2r', 'r2t'] },
  { chapterId: 'L19', label: 'Gears & Cams', keywords: ['l19', 'gear', 'idler', 'compound', 'reverted', 'epicyclic', 'cam', 'follower', 'herringbone', 'worm', 'bevel', 'spur'] },
  { chapterId: 'L20', label: 'Mechanism Synthesis & Stroke', keywords: ['l20', 'synthesis', 'slider-crank', 'slider crank', 'stroke', 'phase', 'number synthesis'] },
  { chapterId: 'L21', label: 'Path, Motion & Function Generation', keywords: ['l21', 'path generation', 'motion generation', 'function generation', 'pose', 'coupler'] },
  { chapterId: 'L22', label: 'Stress, Strain & Elastic Moduli', keywords: ['l22', 'stress', 'strain', 'young', 'elastic', 'shear', 'bulk', 'modulus', 'moduli', 'stiffness', 'extension'] },
  { chapterId: 'L23', label: 'Material Properties & Selection', keywords: ['l23', 'material', 'ductility', 'malleability', 'fatigue', 'density', 'melting', 'selection', 'nylon', 'aluminium', 'steel'] },
  { chapterId: 'L27', label: 'Mechanisms Recap & Manipulators', keywords: ['l27', 'recap', 'manipulator', 'peaucellier', 'trammel', 'archimedes'] },
];

const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

/**
 * Matches a user's free-form topic list (comma, newline, or phrase separated) to syllabus chapter IDs.
 */
export function matchTopicsToChapters(topicText: string): {
  matchedChapterIds: string[];
  matchedLabels: string[];
  unmatchedTokens: string[];
} {
  const raw = topicText.trim();
  if (!raw) return { matchedChapterIds: [], matchedLabels: [], unmatchedTokens: [] };

  const tokens = raw
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chapterSet = new Set<string>();
  const labelSet = new Set<string>();
  const unmatchedTokens: string[] = [];

  for (const token of tokens) {
    const lower = token.toLowerCase();
    let hit = false;
    for (const entry of TOPIC_CATALOG) {
      if (
        entry.keywords.some((kw) => lower.includes(kw)) ||
        entry.label.toLowerCase().includes(lower)
      ) {
        chapterSet.add(entry.chapterId);
        labelSet.add(`${entry.chapterId}: ${entry.label}`);
        hit = true;
      }
    }
    if (!hit) {
      unmatchedTokens.push(token);
    }
  }

  // Fallback: check whole text as a single phrase if comma-splitting missed combined phrases
  if (chapterSet.size === 0) {
    const lowerAll = raw.toLowerCase();
    for (const entry of TOPIC_CATALOG) {
      if (entry.keywords.some((kw) => lowerAll.includes(kw))) {
        chapterSet.add(entry.chapterId);
        labelSet.add(`${entry.chapterId}: ${entry.label}`);
      }
    }
  }

  return {
    matchedChapterIds: Array.from(chapterSet),
    matchedLabels: Array.from(labelSet),
    unmatchedTokens,
  };
}

type TemplateFn = (uid: string) => PracticeQuestion;

const PARAMETRIC_TEMPLATES: Record<string, TemplateFn[]> = {
  L1: [
    (uid) => {
      const kmh = pick([18, 36, 54, 72, 90, 108, 126]);
      return {
        id: uid,
        chapterId: 'L1',
        type: 'numerical',
        difficulty: 'Easy',
        question: `Convert a robot rover speed of $${kmh}\\text{ km/h}$ into SI units ($\\text{m/s}$).`,
        correctValue: kmhToMs(kmh),
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: `Multiply by $5/18$: $${kmh} \\times \\frac{5}{18} = ${roundTo(kmhToMs(kmh), 2)}\\text{ m/s}$.`,
      };
    },
    (uid) => {
      const samples = ['0.00420', '0.0705', '305.0', '4020', '0.000890', '9.040'];
      const chosen = pick(samples);
      const ans = analyzeSignificantFigures(chosen).count;
      return {
        id: uid,
        chapterId: 'L1',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `How many significant figures are in the measurement $${chosen}$?`,
        correctValue: ans,
        unit: 'sig figs',
        tolerancePct: 0.1,
        solutionExplanation: analyzeSignificantFigures(chosen).ruleSummary,
      };
    },
    (uid) => {
      const coeff = pick([2.4, 3.8, 6.2, 7.9, 4.9, 5.1]);
      const exp = randInt(4, 11);
      const val = coeff * 10 ** exp;
      const oom = orderOfMagnitude(val);
      return {
        id: uid,
        chapterId: 'L1',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `What is the order-of-magnitude exponent $k$ (written as $10^k$) for $${coeff} \\times 10^{${exp}}$?`,
        correctValue: oom.orderExponent,
        unit: '(exponent k)',
        tolerancePct: 0.1,
        solutionExplanation: `Since $a = ${coeff}$ is ${coeff < 5 ? '< 5, keep' : '\\ge 5, add 1 to'} the exponent ${exp} \\implies 10^{${oom.orderExponent}}$.`,
      };
    },
  ],
  L2: [
    (uid) => {
      const F = randInt(4, 15) * 10;
      const d = randInt(2, 10);
      const ang = pick([0, 30, 45, 60]);
      const w = dotWork(F, d, ang);
      return {
        id: uid,
        chapterId: 'L2',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A force of $${F}\\text{ N}$ pulls a crate $${d}\\text{ m}$ at $${ang}^\\circ$ to the displacement. Compute the work done.`,
        correctValue: w,
        unit: 'J',
        tolerancePct: 2,
        solutionExplanation: `$W = Fd\\cos\\theta = ${F} \\times ${d} \\times \\cos ${ang}^\\circ = ${roundTo(w, 2)}\\text{ J}$.`,
      };
    },
    (uid) => {
      const r = pick([0.2, 0.3, 0.4, 0.5, 0.8]);
      const F = randInt(2, 10) * 10;
      const ang = pick([30, 45, 60, 90]);
      const tau = crossTorque(r, F, ang);
      return {
        id: uid,
        chapterId: 'L2',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A $${F}\\text{ N}$ force acts on a robot link at distance $r = ${r}\\text{ m}$ from the joint at angle $${ang}^\\circ$. Find the torque magnitude.`,
        correctValue: tau,
        unit: 'N·m',
        tolerancePct: 2,
        solutionExplanation: `$\\tau = rF\\sin\\theta = ${r} \\times ${F} \\times \\sin ${ang}^\\circ = ${roundTo(tau, 2)}\\text{ N}\\cdot\\text{m}$.`,
      };
    },
    (uid) => {
      const A = randInt(3, 12);
      const B = randInt(3, 12);
      const res = vectorResultant(A, B, 90);
      return {
        id: uid,
        chapterId: 'L2',
        type: 'numerical',
        difficulty: 'Easy',
        question: `Two perpendicular forces of $${A}\\text{ N}$ and $${B}\\text{ N}$ act at a point. What is the resultant force magnitude?`,
        correctValue: res.R,
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: `$R = \\sqrt{${A}^2 + ${B}^2} = ${roundTo(res.R, 2)}\\text{ N}$.`,
      };
    },
  ],
  L3: [
    (uid) => {
      const u = randInt(0, 8);
      const a = randInt(1, 5);
      const t = randInt(2, 7);
      const res = kinematics1D(u, a, t);
      return {
        id: uid,
        chapterId: 'L3',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A linear actuator starts at $u = ${u}\\text{ m/s}$ and accelerates constantly at $a = ${a}\\text{ m/s}^2$ for $t = ${t}\\text{ s}$. Find its displacement $s$.`,
        correctValue: res.s,
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: `$s = ut + \\frac{1}{2}at^2 = ${u}(${t}) + 0.5(${a})(${t}^2) = ${roundTo(res.s, 2)}\\text{ m}$.`,
      };
    },
    (uid) => {
      const u = randInt(0, 6);
      const a = pick([2, 4, 6]);
      const n = randInt(2, 6);
      const sn = nthSecondDisplacement(u, a, n);
      return {
        id: uid,
        chapterId: 'L3',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `With initial speed $u = ${u}\\text{ m/s}$ and constant $a = ${a}\\text{ m/s}^2$, find the displacement during the $${n}$-th second alone.`,
        correctValue: sn,
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: `$s_n = u + \\frac{a}{2}(2n - 1) = ${u} + \\frac{${a}}{2}(${2 * n - 1}) = ${sn}\\text{ m}$.`,
      };
    },
  ],
  L4: [
    (uid) => {
      const u = pick([15, 20, 25, 30, 35]);
      const theta = pick([30, 45, 60]);
      const proj = projectileMetrics(u, theta);
      return {
        id: uid,
        chapterId: 'L4',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A projectile is launched at $u = ${u}\\text{ m/s}$ at $\\theta = ${theta}^\\circ$ ($g = 9.8\\text{ m/s}^2$). Find its horizontal range $R$.`,
        correctValue: proj.R,
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: `$R = \\frac{u^2\\sin(2\\theta)}{g} = \\frac{${u}^2 \\sin ${2 * theta}^\\circ}{9.8} \\approx ${roundTo(proj.R, 2)}\\text{ m}$.`,
      };
    },
    (uid) => {
      const u = pick([14, 19.6, 28, 39.2]);
      const theta = pick([30, 60]);
      const proj = projectileMetrics(u, theta);
      return {
        id: uid,
        chapterId: 'L4',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A projectile launches at $u = ${u}\\text{ m/s}$ and $\\theta = ${theta}^\\circ$ ($g = 9.8\\text{ m/s}^2$). Find its maximum height $H$.`,
        correctValue: proj.H,
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: `$H = \\frac{u^2\\sin^2\\theta}{2g} \\approx ${roundTo(proj.H, 2)}\\text{ m}$.`,
      };
    },
    (uid) => {
      const vb = randInt(3, 8);
      const vr = randInt(2, 7);
      const boat = boatRiverVelocity(vb, vr);
      return {
        id: uid,
        chapterId: 'L4',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A boat heads straight north across a river at $${vb}\\text{ m/s}$ while the river flows east at $${vr}\\text{ m/s}$. Find its ground speed.`,
        correctValue: boat.vGround,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: `$v_{\\text{ground}} = \\sqrt{${vb}^2 + ${vr}^2} \\approx ${roundTo(boat.vGround, 2)}\\text{ m/s}$.`,
      };
    },
  ],
  L5: [
    (uid) => {
      const m = randInt(30, 80);
      const a = pick([1.2, 2.0, 2.5, 3.2]);
      const dir = pick(['up', 'down'] as const);
      const N = liftNormal(m, a, dir);
      return {
        id: uid,
        chapterId: 'L5',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A $${m}\\text{ kg}$ crate sits on a lift floor accelerating **${dir}ward** at $${a}\\text{ m/s}^2$ ($g = 9.8\\text{ m/s}^2$). Find the normal force $N$.`,
        correctValue: N,
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: `$N = m(g ${dir === 'up' ? '+' : '-'} a) = ${m}(9.8 ${dir === 'up' ? '+' : '-'} ${a}) = ${roundTo(N, 2)}\\text{ N}$.`,
      };
    },
    (uid) => {
      const m1 = randInt(5, 10);
      const m2 = randInt(2, m1 - 1);
      const atw = atwoodMachine(m1, m2);
      return {
        id: uid,
        chapterId: 'L5',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `In an ideal Atwood machine, $m_1 = ${m1}\\text{ kg}$ and $m_2 = ${m2}\\text{ kg}$ ($g = 9.8\\text{ m/s}^2$). Find the acceleration magnitude $a$.`,
        correctValue: atw.a,
        unit: 'm/s²',
        tolerancePct: 2,
        solutionExplanation: `$a = \\frac{(m_1 - m_2)g}{m_1 + m_2} = \\frac{(${m1} - ${m2})\\times 9.8}{${m1 + m2}} \\approx ${roundTo(atw.a, 2)}\\text{ m/s}^2$.`,
      };
    },
  ],
  L6: [
    (uid) => {
      const mu = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]);
      const r = randInt(15, 50);
      const vMax = flatTurnMaxSpeed(mu, r);
      return {
        id: uid,
        chapterId: 'L6',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A mobile robot turns on a flat circular curve of radius $r = ${r}\\text{ m}$ with $\\mu_s = ${mu}$ ($g = 9.8\\text{ m/s}^2$). Find its maximum safe speed without skidding.`,
        correctValue: vMax,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: `$v_{\\max} = \\sqrt{\\mu_s g r} = \\sqrt{${mu} \\times 9.8 \\times ${r}} \\approx ${roundTo(vMax, 2)}\\text{ m/s}$.`,
      };
    },
    (uid) => {
      const theta = pick([35, 40, 45]);
      const muK = pick([0.2, 0.3]);
      const inc = inclineFriction(5, theta, muK + 0.1, muK);
      return {
        id: uid,
        chapterId: 'L6',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A block slides down a $${theta}^\\circ$ incline with $\\mu_k = ${muK}$ ($g = 9.8\\text{ m/s}^2$). Find its downward acceleration.`,
        correctValue: inc.accel,
        unit: 'm/s²',
        tolerancePct: 2,
        solutionExplanation: `$a = g(\\sin ${theta}^\\circ - ${muK}\\cos ${theta}^\\circ) \\approx ${roundTo(inc.accel, 2)}\\text{ m/s}^2$.`,
      };
    },
  ],
  L7: [
    (uid) => {
      const r = pick([0.5, 0.8, 1.0, 1.5, 2.0]);
      const speeds = verticalCircleSpeeds(r);
      const askBottom = pick([true, false]);
      return {
        id: uid,
        chapterId: 'L7',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A ball swings in a vertical loop of radius $r = ${r}\\text{ m}$ on a string ($g = 9.8\\text{ m/s}^2$). What is the minimum speed at the **${askBottom ? 'bottom' : 'top'}** to complete the circle?`,
        correctValue: askBottom ? speeds.vBottomMin : speeds.vTopMin,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: askBottom
          ? `$v_{\\text{bottom,min}} = \\sqrt{5gr} = \\sqrt{5 \\times 9.8 \\times ${r}} \\approx ${roundTo(speeds.vBottomMin, 2)}\\text{ m/s}$.`
          : `$v_{\\text{top,min}} = \\sqrt{gr} = \\sqrt{9.8 \\times ${r}} \\approx ${roundTo(speeds.vTopMin, 2)}\\text{ m/s}$.`,
      };
    },
    (uid) => {
      const m = randInt(1, 4);
      const r = pick([0.5, 1.0, 1.5]);
      const v = randInt(4, 8);
      const T = verticalCircleTension(m, v, r, 0);
      return {
        id: uid,
        chapterId: 'L7',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A $${m}\\text{ kg}$ mass on a $${r}\\text{ m}$ string passes the bottom of a vertical circle at $v = ${v}\\text{ m/s}$ ($g = 9.8\\text{ m/s}^2$). Find the tension $T$.`,
        correctValue: T,
        unit: 'N',
        tolerancePct: 2,
        solutionExplanation: `$T_{\\text{bottom}} = mg + mv^2/r = ${roundTo(m * G_STD, 2)} + ${roundTo((m * v * v) / r, 2)} = ${roundTo(T, 2)}\\text{ N}$.`,
      };
    },
    (uid) => {
      const v = pick([10, 14, 20]);
      const r = pick([25, 40, 50]);
      const ang = bankedRoadAngleDeg(v, r);
      return {
        id: uid,
        chapterId: 'L7',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `Find the frictionless banking angle $\\theta$ for a turn of radius $r = ${r}\\text{ m}$ at $v = ${v}\\text{ m/s}$ ($g = 9.8\\text{ m/s}^2$).`,
        correctValue: ang,
        unit: 'deg',
        tolerancePct: 2,
        solutionExplanation: `$\\tan\\theta = v^2/(rg) = ${v * v}/${r * 9.8} \\implies \\theta \\approx ${roundTo(ang, 2)}^\\circ$.`,
      };
    },
  ],
  L8: [
    (uid) => {
      const k = pick([100, 200, 400, 500]);
      const x = pick([0.1, 0.15, 0.2, 0.25]);
      const u = springEnergy(k, x);
      return {
        id: uid,
        chapterId: 'L8',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A spring with $k = ${k}\\text{ N/m}$ is compressed by $x = ${x}\\text{ m}$. How much elastic potential energy is stored?`,
        correctValue: u,
        unit: 'J',
        tolerancePct: 2,
        solutionExplanation: `$U = \\frac{1}{2}kx^2 = 0.5(${k})(${x}^2) = ${roundTo(u, 3)}\\text{ J}$.`,
      };
    },
    (uid) => {
      const h = pick([2, 5, 8, 10, 12]);
      const v = freeFallSpeed(h);
      return {
        id: uid,
        chapterId: 'L8',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A ball drops from rest from height $h = ${h}\\text{ m}$ with no air resistance ($g = 9.8\\text{ m/s}^2$). What is its speed just before hitting the ground?`,
        correctValue: v,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: `$v = \\sqrt{2gh} = \\sqrt{2 \\times 9.8 \\times ${h}} \\approx ${roundTo(v, 2)}\\text{ m/s}$.`,
      };
    },
  ],
  L9: [
    (uid) => {
      const m1 = randInt(2, 6);
      const m2 = randInt(2, 8);
      const x1 = randInt(0, 2);
      const x2 = randInt(4, 10);
      const xcm = com1D([{ m: m1, x: x1 }, { m: m2, x: x2 }]);
      return {
        id: uid,
        chapterId: 'L9',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A $${m1}\\text{ kg}$ mass sits at $x = ${x1}\\text{ m}$ and a $${m2}\\text{ kg}$ mass sits at $x = ${x2}\\text{ m}$. Find their centre of mass $x_{cm}$.`,
        correctValue: xcm,
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: `$x_{cm} = \\frac{${m1}(${x1}) + ${m2}(${x2})}{${m1 + m2}} \\approx ${roundTo(xcm, 2)}\\text{ m}$.`,
      };
    },
    (uid) => {
      const mp = pick([50, 60, 75]);
      const mb = pick([100, 150, 200]);
      const dx = randInt(2, 6);
      const boatShift = (mp * dx) / mb;
      return {
        id: uid,
        chapterId: 'L9',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A $${mp}\\text{ kg}$ person walks $${dx}\\text{ m}$ right relative to the ground on a stationary $${mb}\\text{ kg}$ boat (zero water friction). How far does the boat shift left?`,
        correctValue: boatShift,
        unit: 'm',
        tolerancePct: 2,
        solutionExplanation: `$m_1\\Delta x_1 + m_2\\Delta x_2 = 0 \\implies |\\Delta x_{\\text{boat}}| = (${mp} \\times ${dx})/${mb} = ${roundTo(boatShift, 2)}\\text{ m}$.`,
      };
    },
  ],
  L10: [
    (uid) => {
      const m1 = randInt(2, 6);
      const m2 = randInt(1, 5);
      const u1 = randInt(4, 10);
      const res = collision1D(m1, m2, u1, 0, 1);
      return {
        id: uid,
        chapterId: 'L10',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A $${m1}\\text{ kg}$ cart moving at $${u1}\\text{ m/s}$ collides elastically ($e = 1$) with a stationary $${m2}\\text{ kg}$ cart. Find the post-impact velocity $v_2$ of the second cart.`,
        correctValue: res.v2,
        unit: 'm/s',
        tolerancePct: 2,
        solutionExplanation: `$v_2 = \\frac{2m_1}{m_1 + m_2}u_1 = \\frac{2(${m1})}{${m1 + m2}}(${u1}) \\approx ${roundTo(res.v2, 2)}\\text{ m/s}$.`,
      };
    },
    (uid) => {
      const m1 = randInt(2, 6);
      const m2 = randInt(2, 6);
      const u1 = randInt(4, 9);
      const res = collision1D(m1, m2, u1, 0, 0);
      return {
        id: uid,
        chapterId: 'L10',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A $${m1}\\text{ kg}$ module at $${u1}\\text{ m/s}$ hits and locks onto a stationary $${m2}\\text{ kg}$ module ($e = 0$). How much kinetic energy is lost?`,
        correctValue: res.keLoss,
        unit: 'J',
        tolerancePct: 2,
        solutionExplanation: `$K_i = ${roundTo(res.keBefore, 2)}\\text{ J}$, common $v = ${roundTo(res.v1, 2)}\\text{ m/s}$, $K_f = ${roundTo(res.keAfter, 2)}\\text{ J}$, loss $= ${roundTo(res.keLoss, 2)}\\text{ J}$.`,
      };
    },
  ],
  'L11-12': [
    (uid) => {
      const rpm = pick([120, 180, 240, 300, 600]);
      const w = rpmToRadPerSec(rpm);
      return {
        id: uid,
        chapterId: 'L11-12',
        type: 'numerical',
        difficulty: 'Easy',
        question: `Convert a motor shaft speed of $${rpm}\\text{ rpm}$ into $\\text{rad/s}$.`,
        correctValue: w,
        unit: 'rad/s',
        tolerancePct: 2,
        solutionExplanation: `$\\omega = \\frac{2\\pi N}{60} = \\frac{2\\pi(${rpm})}{60} \\approx ${roundTo(w, 2)}\\text{ rad/s}$.`,
      };
    },
    (uid) => {
      const rpm = pick([100, 120, 150, 200]);
      const t = pick([10, 12, 15, 20]);
      const dec = motorDeceleration(rpm, t);
      return {
        id: uid,
        chapterId: 'L11-12',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A flywheel spinning at $${rpm}\\text{ rpm}$ decelerates uniformly to rest in $${t}\\text{ s}$. How many revolutions does it turn before stopping?`,
        correctValue: dec.revolutions,
        unit: 'rev',
        tolerancePct: 2,
        solutionExplanation: `Average speed is $${rpm}/2\\text{ rpm} = ${rpm / 120}\\text{ rev/s}$; over $${t}\\text{ s}$ that is $${roundTo(dec.revolutions, 2)}$ revolutions.`,
      };
    },
    (uid) => {
      const M = randInt(2, 6);
      const R = pick([0.2, 0.4, 0.5, 0.6]);
      const res = computeMOI('disc', M, R, 0, 'central', R);
      return {
        id: uid,
        chapterId: 'L11-12',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A uniform disc ($M = ${M}\\text{ kg}, R = ${R}\\text{ m}$) rotates about a tangent axis perpendicular to its plane. Using the parallel-axis theorem, find $I$.`,
        correctValue: res.IParallel,
        unit: 'kg·m²',
        tolerancePct: 2,
        solutionExplanation: `$I = I_{cm} + MR^2 = \\frac{1}{2}MR^2 + MR^2 = \\frac{3}{2}(${M})(${R}^2) = ${roundTo(res.IParallel, 3)}\\text{ kg}\\cdot\\text{m}^2$.`,
      };
    },
  ],
  L15: [
    (uid) => {
      const p = pick([4, 5, 6, 8, 10]);
      const turns = pick([2, 2.5, 3, 4]);
      const ds = p * turns;
      return {
        id: uid,
        chapterId: 'L15',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A screw pair (H) has lead $p = ${p}\\text{ mm}$. How many mm does it advance when rotated by $\\Delta\\theta = ${2 * turns}\\pi\\text{ rad}$ ($${turns}$ turns)?`,
        correctValue: ds,
        unit: 'mm',
        tolerancePct: 2,
        solutionExplanation: `$\\Delta s = (p/2\\pi)\\Delta\\theta = ${p} \\times ${turns} = ${ds}\\text{ mm}$.`,
      };
    },
  ],
  'L15-16': [
    (uid) => {
      const n = randInt(4, 8);
      const j1 = randInt(4, 10);
      const j2 = pick([0, 1]);
      const res = kutzbachDOF(n, j1, j2);
      return {
        id: uid,
        chapterId: 'L15-16',
        type: 'numerical',
        difficulty: 'Easy',
        question: `Compute the Kutzbach mobility $M$ for a planar system with $n = ${n}$ links (including frame), $J_1 = ${j1}$ lower pairs, and $J_2 = ${j2}$ higher pairs.`,
        correctValue: res.M,
        unit: 'DOF',
        tolerancePct: 0.1,
        solutionExplanation: `$M = 3(${n} - 1) - 2(${j1}) - ${j2} = ${3 * (n - 1)} - ${2 * j1} - ${j2} = ${res.M}$.${res.M < 0 ? ' (Statically indeterminate; real physical DOF is 0.)' : ''}`,
      };
    },
    (uid) => {
      const k = randInt(3, 6);
      return {
        id: uid,
        chapterId: 'L15-16',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `If $k = ${k}$ links meet at a single shared hinge pin, how many binary lower pairs $J_1$ does that pin count as?`,
        correctValue: k - 1,
        unit: 'pairs',
        tolerancePct: 0.1,
        solutionExplanation: `By the counting rule, $J_1 = k - 1 = ${k} - 1 = ${k - 1}$.`,
      };
    },
  ],
  L17: [
    (uid) => {
      const s = pick([15, 20, 25]);
      const p = pick([35, 40, 45]);
      const q = pick([45, 50, 55]);
      const grashof = pick([true, false]);
      const l = grashof ? p + q - s - 10 : p + q - s + 10;
      const fixedChoice = pick(['shortest', 'adjacent', 'opposite'] as const);
      const fixedIdx = fixedChoice === 'shortest' ? 0 : fixedChoice === 'adjacent' ? 1 : 2;
      const cls = classifyFourBar([s, p, l, q], fixedIdx);
      const expectedText = cls.inversion;
      return {
        id: uid,
        chapterId: 'L17',
        type: 'mcq',
        difficulty: 'Moderate',
        question: `A four-bar chain has link lengths $s = ${s}, p = ${p}, q = ${q}, l = ${l}\\text{ mm}$. If you fix the link **${fixedChoice === 'shortest' ? 'shortest (s)' : fixedChoice === 'adjacent' ? 'next to s' : 'opposite to s'}**, what mechanism results?`,
        options: [
          {
            text: 'Double crank',
            isCorrect: expectedText === 'Double crank',
            explanation: expectedText === 'Double crank' ? `Grashof ($${s}+${l} < ${p}+${q}$) and fixing shortest $s$ gives double crank.` : 'Double crank occurs only when Grashof AND shortest link is fixed.',
          },
          {
            text: 'Crank-rocker',
            isCorrect: expectedText === 'Crank-rocker',
            explanation: expectedText === 'Crank-rocker' ? `Grashof ($${s}+${l} < ${p}+${q}$) and fixing a link adjacent to $s$ gives crank-rocker.` : 'Crank-rocker occurs only when Grashof AND a link adjacent to $s$ is fixed.',
          },
          {
            text: 'Double rocker',
            isCorrect: expectedText === 'Double rocker',
            explanation: expectedText === 'Double rocker' ? (grashof ? 'Fixing the link opposite to $s$ in a Grashof chain gives a double rocker.' : `Non-Grashof ($${s}+${l} > ${p}+${q}$) is always a double rocker.`) : 'Not double rocker in this configuration.',
          },
          {
            text: 'Change-point mechanism',
            isCorrect: false,
            explanation: `$s+l = ${s + l} \\ne p+q = ${p + q}$.`,
          },
        ],
      };
    },
    (uid) => {
      const r1 = pick([40, 50, 60]);
      const r2 = pick([20, 25]);
      return {
        id: uid,
        chapterId: 'L17',
        type: 'numerical',
        difficulty: 'Easy',
        question: `In Freudenstein's equation for a four-bar with frame $r_1 = ${r1}\\text{ mm}$ and input crank $r_2 = ${r2}\\text{ mm}$, compute $K_1 = r_1 / r_2$.`,
        correctValue: r1 / r2,
        unit: '',
        tolerancePct: 2,
        solutionExplanation: `$K_1 = r_1 / r_2 = ${r1}/${r2} = ${roundTo(r1 / r2, 2)}$.`,
      };
    },
  ],
  L18: [
    (uid) => {
      const n1 = pick([400, 600, 800, 1000, 1200]);
      const d1 = pick([60, 80, 100, 120]);
      const d2 = pick([150, 200, 240, 300]);
      const n2 = beltPulleyOutputRpm(n1, d1, d2);
      return {
        id: uid,
        chapterId: 'L18',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A $${d1}\\text{ mm}$ driver pulley at $${n1}\\text{ rpm}$ drives a $${d2}\\text{ mm}$ driven pulley with no slip. Find the output speed $N_2$.`,
        correctValue: n2,
        unit: 'rpm',
        tolerancePct: 2,
        solutionExplanation: `$N_2 = N_1 (D_1/D_2) = ${n1} \\times (${d1}/${d2}) = ${roundTo(n2, 2)}\\text{ rpm}$.`,
      };
    },
  ],
  L19: [
    (uid) => {
      const t1 = pick([15, 20, 24]);
      const tIdler = pick([25, 30, 35]);
      const tOut = pick([45, 60, 80]);
      const inRpm = pick([600, 900, 1200]);
      const res = simpleGearTrain([t1, tIdler, tOut], inRpm, 1);
      return {
        id: uid,
        chapterId: 'L19',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A simple external gear train has teeth $${t1} \\to ${tIdler} \\to ${tOut}$. If the $${t1}$-tooth input spins at $${inRpm}\\text{ rpm}$, find the output speed.`,
        correctValue: res.outputRpm,
        unit: 'rpm',
        tolerancePct: 2,
        solutionExplanation: `The $${tIdler}$-tooth idler cancels out! $N_{\\text{out}} = ${inRpm} \\times (${t1}/${tOut}) = ${roundTo(res.outputRpm, 2)}\\text{ rpm}$.`,
      };
    },
    (uid) => {
      const t1 = pick([15, 20]);
      const t2 = pick([45, 60]);
      const t3 = pick([15, 20]);
      const t4 = pick([45, 60, 75]);
      const inRpm = pick([900, 1200, 1800]);
      const res = compoundGearTrain(t1, t2, t3, t4, inRpm, 1);
      return {
        id: uid,
        chapterId: 'L19',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A compound gear train has $T_1=${t1}, T_2=${t2}, T_3=${t3}, T_4=${t4}$ with input speed $${inRpm}\\text{ rpm}$. Find the output speed $N_4$.`,
        correctValue: res.outputRpm,
        unit: 'rpm',
        tolerancePct: 2,
        solutionExplanation: `$G = (${t2}/${t1})(${t4}/${t3}) = ${roundTo(res.ratioG, 2)}$, so $N_4 = ${inRpm}/${roundTo(res.ratioG, 2)} = ${roundTo(res.outputRpm, 2)}\\text{ rpm}$.`,
      };
    },
  ],
  L20: [
    (uid) => {
      const stroke = pick([60, 80, 100, 120, 150]);
      const r = stroke / 2;
      return {
        id: uid,
        chapterId: 'L20',
        type: 'numerical',
        difficulty: 'Easy',
        question: `You need a slider-crank mechanism with a total linear stroke of $${stroke}\\text{ mm}$. What crank radius $r$ is required?`,
        correctValue: r,
        unit: 'mm',
        tolerancePct: 2,
        solutionExplanation: `$\\text{Stroke} = 2r \\implies r = ${stroke}/2 = ${r}\\text{ mm}$ (and choose $L > r$).`,
      };
    },
    (uid) => {
      const r = pick([25, 30, 40, 45]);
      return {
        id: uid,
        chapterId: 'L20',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A slider-crank has crank radius $r = ${r}\\text{ mm}$ and connecting rod $L = ${r * 3}\\text{ mm}$. What is its stroke?`,
        correctValue: sliderCrankStroke(r),
        unit: 'mm',
        tolerancePct: 2,
        solutionExplanation: `Stroke $= 2r = 2 \\times ${r} = ${sliderCrankStroke(r)}\\text{ mm}$ (independent of $L$ as long as $L > r$).`,
      };
    },
  ],
  L21: [
    (uid) => {
      const target = pick([15, 22.5, 30, 45]);
      const delta = pick([-2.5, -1.5, 1.2, 2.0]);
      const actual = target + delta;
      return {
        id: uid,
        chapterId: 'L21',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A function generator targets $\\phi_{\\text{target}} = ${target}^\\circ$, and the physical linkage outputs $\\phi_{\\text{actual}} = ${actual}^\\circ$. Find the function-generation error.`,
        correctValue: actual - target,
        unit: 'deg',
        tolerancePct: 2,
        solutionExplanation: `$\\text{Error} = \\text{actual} - \\text{target} = ${actual}^\\circ - ${target}^\\circ = ${delta}^\\circ$.`,
      };
    },
  ],
  L22: [
    (uid) => {
      const F = pick([200, 400, 500, 1000, 2000]);
      const L0 = pick([0.4, 0.5, 0.8, 1.0]);
      const A_mm2 = pick([20, 40, 50, 100]);
      const E_GPa = pick([70, 200]);
      const res = axialStressStrain(F, L0, A_mm2 * 1e-6, E_GPa * 1e9);
      return {
        id: uid,
        chapterId: 'L22',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A rod ($E = ${E_GPa}\\text{ GPa}$, $L_0 = ${L0}\\text{ m}$, $A = ${A_mm2}\\text{ mm}^2$) carries tensile force $F = ${F}\\text{ N}$. Find the axial extension $\\Delta L$ in mm.`,
        correctValue: res.deltaL * 1000,
        unit: 'mm',
        tolerancePct: 2,
        solutionExplanation: `$\\Delta L = \\frac{FL_0}{AE} = \\frac{${F}\\times ${L0}}{(${A_mm2}\\times 10^{-6})(${E_GPa}\\times 10^9)} \\approx ${roundTo(res.deltaL * 1000, 4)}\\text{ mm}$.`,
      };
    },
    (uid) => {
      const dp = pick([2, 4, 5, 6]);
      const K = pick([2, 2.5]);
      const epsV = bulkCompression(dp * 1e6, K * 1e9);
      return {
        id: uid,
        chapterId: 'L22',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `Hydraulic fluid ($K = ${K}\\text{ GPa}$) experiences a pressure rise of $\\Delta p = ${dp}\\text{ MPa}$. Find the percentage decrease in volume (positive number, %).`,
        correctValue: Math.abs(epsV) * 100,
        unit: '%',
        tolerancePct: 2,
        solutionExplanation: `$|\\Delta V/V_0| = \\Delta p/K = ${dp}\\times 10^6 / (${K}\\times 10^9) = ${Math.abs(epsV)} = ${roundTo(Math.abs(epsV) * 100, 3)}\\%$.`,
      };
    },
    (uid) => {
      const tau = pick([0.02, 0.04, 0.05]);
      const G = pick([0.5, 1.0]);
      const h = pick([10, 20]);
      const sh = shearDeformation(tau * 1e6, G * 1e6, h / 1000);
      return {
        id: uid,
        chapterId: 'L22',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `A rubber pad of thickness $h = ${h}\\text{ mm}$ ($G = ${G}\\text{ MPa}$) has shear stress $\\tau = ${tau}\\text{ MPa}$. Find the sideways deflection $\\Delta x$ in mm.`,
        correctValue: sh.deltaX * 1000,
        unit: 'mm',
        tolerancePct: 2,
        solutionExplanation: `$\\gamma = \\tau/G = ${roundTo(sh.gamma, 4)}$; $\\Delta x = \\gamma h = ${roundTo(sh.deltaX * 1000, 3)}\\text{ mm}$.`,
      };
    },
  ],
  L23: [
    (uid) => {
      const L0 = pick([40, 50, 80, 100]);
      const dL = pick([8, 10, 12, 15]);
      const Lf = L0 + dL;
      const pct = elongationPercent(L0, Lf);
      return {
        id: uid,
        chapterId: 'L23',
        type: 'numerical',
        difficulty: 'Easy',
        question: `A tensile specimen starts at $L_0 = ${L0}\\text{ mm}$ and fractures at $L_f = ${Lf}\\text{ mm}$. Calculate its percentage elongation.`,
        correctValue: pct,
        unit: '%',
        tolerancePct: 2,
        solutionExplanation: `$\\text{Elongation (\\%)} = 100 \\times \\frac{${Lf} - ${L0}}{${L0}} = ${roundTo(pct, 2)}\\%$.`,
      };
    },
    (uid) => {
      const mat = pick([
        { name: '6061-T6 Aluminium', rho: 2700, E: 70e9 },
        { name: 'S235 Steel', rho: 7850, E: 210e9 },
        { name: 'PA6 Nylon', rho: 1140, E: 3.3e9 },
      ]);
      const L_mm = pick([200, 300, 400]);
      const A_mm2 = pick([150, 200, 250]);
      const res = materialBeamCheck(mat.rho, mat.E, 500, L_mm / 1000, A_mm2 * 1e-6);
      return {
        id: uid,
        chapterId: 'L23',
        type: 'numerical',
        difficulty: 'Moderate',
        question: `Compute the mass (in kg) of a $${mat.name}$ ($\\rho = ${mat.rho}\\text{ kg/m}^3$) link of length $${L_mm}\\text{ mm}$ and area $${A_mm2}\\text{ mm}^2$.`,
        correctValue: res.mass,
        unit: 'kg',
        tolerancePct: 2,
        solutionExplanation: `$m = \\rho A L = ${mat.rho} \\times (${A_mm2}\\times 10^{-6}) \\times ${L_mm / 1000} = ${roundTo(res.mass, 4)}\\text{ kg}$.`,
      };
    },
  ],
  L27: [
    (uid) => {
      const n = pick([4, 5]);
      const j1 = pick([3, 4]);
      const j2 = 1;
      const res = kutzbachDOF(n, j1, j2);
      return {
        id: uid,
        chapterId: 'L27',
        type: 'numerical',
        difficulty: 'Easy',
        question: `Recap check: find planar mobility $M$ when $n = ${n}$ links, $J_1 = ${j1}$ lower pairs, and $J_2 = ${j2}$ higher pair.`,
        correctValue: res.M,
        unit: 'DOF',
        tolerancePct: 0.1,
        solutionExplanation: `$M = 3(${n} - 1) - 2(${j1}) - ${j2} = ${res.M}$.`,
      };
    },
  ],
};

/**
 * Generates fresh randomized & syllabus-grounded practice questions for the given chapter IDs.
 * Combines parametric code-computed generators with curated chapter questions when needed.
 */
export function generateQuestionsForTopics(
  chapterIds: string[],
  chapters: ChapterData[],
  count: number,
  difficultyFilter: 'Mixed' | QuestionDifficulty,
): PracticeQuestion[] {
  const chMap = new Map(chapters.map((c) => [c.id, c]));
  const targets = chapterIds.length > 0 ? chapterIds : chapters.map((c) => c.id);
  const generated: PracticeQuestion[] = [];
  const stamp = Date.now();

  for (let i = 0; i < count; i++) {
    const chId = targets[i % targets.length];
    const templates = PARAMETRIC_TEMPLATES[chId] ?? [];
    const ch = chMap.get(chId);

    // 70% parametric fresh questions (or fallback to chapter MCQs/short questions for conceptual variety)
    let q: PracticeQuestion | null = null;
    if (templates.length > 0 && (i % 3 !== 2 || !ch)) {
      // Try up to 4 draws to match difficulty if requested
      for (let attempt = 0; attempt < 4; attempt++) {
        const candidate = pick(templates)(`ai-${stamp}-${i}-${attempt}`);
        if (difficultyFilter === 'Mixed' || candidate.difficulty === difficultyFilter) {
          q = candidate;
          break;
        }
        q = candidate;
      }
    }

    if (!q && ch) {
      const pool = ch.practiceQuestions.filter(
        (pq) => difficultyFilter === 'Mixed' || pq.difficulty === difficultyFilter,
      );
      const chosen = pick(pool.length > 0 ? pool : ch.practiceQuestions);
      q = { ...chosen, id: `ai-pool-${stamp}-${i}-${chosen.id}` };
    }

    if (q) generated.push(q);
  }

  return generated;
}

/**
 * Optional browser-side Gemini API call (BYOK — no backend required).
 * Returns extra conceptual/exam-style MCQs and short-answer questions grounded in the matched chapters.
 */
export async function generateWithGeminiApi(
  apiKey: string,
  topicPrompt: string,
  matchedChapters: ChapterData[],
  count: number,
  difficultyFilter: 'Mixed' | QuestionDifficulty,
): Promise<PracticeQuestion[]> {
  const contextSummary = matchedChapters
    .slice(0, 6)
    .map(
      (ch) =>
        `${ch.code} (${ch.title}): Definitions: ${ch.definitions.map((d) => d.term).join(', ')}. Formulas: ${ch.formulas
          .map((f) => f.name)
          .join(', ')}.`,
    )
    .join('\n');

  const systemPrompt = `You are a first-year B.Tech "Applied Physics — Mechanics behind Robotics" exam coach.
Generate ${count} ${difficultyFilter === 'Mixed' ? 'Easy, Moderate, and Difficult' : difficultyFilter} practice questions ONLY on these user-requested topics: "${topicPrompt}".
Ground them strictly in these course chapters:
${contextSummary}

Return ONLY a valid JSON array (no markdown fences) where each item is either:
1) {"type":"mcq","chapterId":"${matchedChapters[0]?.id ?? 'L1'}","difficulty":"Easy"|"Moderate"|"Difficult","question":"...","options":[{"text":"...","isCorrect":true,"explanation":"..."},{"text":"...","isCorrect":false,"explanation":"..."},{"text":"...","isCorrect":false,"explanation":"..."},{"text":"...","isCorrect":false,"explanation":"..."}]}
2) {"type":"short","chapterId":"${matchedChapters[0]?.id ?? 'L1'}","difficulty":"Easy"|"Moderate"|"Difficult","question":"...","modelAnswer":"...","checklist":["...","..."],"explanation":"..."}

Use SI units everywhere. Use $...$ for inline LaTeX math.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
      apiKey.trim(),
    )}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: systemPrompt }] }],
        generationConfig: {
          temperature: 0.5,
          responseMimeType: 'application/json',
        },
      }),
    },
  );

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Gemini API returned ${res.status}: ${errText.slice(0, 140)}`);
  }

  const data = await res.json();
  const rawText: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '[]';
  const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  const parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed)) throw new Error('AI response was not a JSON array.');

  const stamp = Date.now();
  return parsed.slice(0, count).map((item, idx) => {
    const validCh = matchedChapters.some((c) => c.id === item.chapterId)
      ? item.chapterId
      : matchedChapters[0]?.id ?? 'L1';
    const diff: QuestionDifficulty =
      item.difficulty === 'Difficult'
        ? 'Difficult'
        : item.difficulty === 'Moderate'
        ? 'Moderate'
        : 'Easy';

    if (item.type === 'short') {
      return {
        id: `ai-gemini-${stamp}-${idx}`,
        chapterId: validCh,
        type: 'short',
        difficulty: diff,
        question: String(item.question ?? 'Explain this concept.'),
        modelAnswer: String(item.modelAnswer ?? ''),
        checklist: Array.isArray(item.checklist) ? item.checklist.map(String) : ['Key point'],
        explanation: String(item.explanation ?? 'Syllabus concept check.'),
      };
    }

    const opts = Array.isArray(item.options) ? item.options.slice(0, 4) : [];
    const hasTrue = opts.some((o: { isCorrect?: boolean }) => Boolean(o.isCorrect));
    return {
      id: `ai-gemini-${stamp}-${idx}`,
      chapterId: validCh,
      type: 'mcq',
      difficulty: diff,
      question: String(item.question ?? 'Concept question'),
      options:
        opts.length >= 2
          ? opts.map((o: { text?: string; isCorrect?: boolean; explanation?: string }, oi: number) => ({
              text: String(o.text ?? `Option ${oi + 1}`),
              isCorrect: hasTrue ? Boolean(o.isCorrect) : oi === 0,
              explanation: String(o.explanation ?? 'Review the chapter formula/definition.'),
            }))
          : [
              { text: 'Review chapter notes', isCorrect: true, explanation: 'Fallback option.' },
              { text: 'Not applicable', isCorrect: false, explanation: 'Incorrect.' },
            ],
    };
  });
}
