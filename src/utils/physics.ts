export const G_STD = 9.8; // Standard g = 9.8 m/s^2 (used in notes.md e.g. sqrt(2*9.8*5) = 9.9 m/s)

export function roundTo(val: number, decimals = 3): number {
  const factor = 10 ** decimals;
  return Math.round((val + Number.EPSILON) * factor) / factor;
}

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function radToDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

// L1: Significant Figures & Order of Magnitude
export interface SigFigAnalysis {
  valid: boolean;
  count: number;
  isExact?: boolean;
  ruleSummary: string;
  digits: { char: string; counts: boolean; reason: string }[];
}

export function analyzeSignificantFigures(input: string): SigFigAnalysis {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, count: 0, ruleSummary: 'Enter a number to analyze.', digits: [] };
  }

  // Handle scientific notation like 1.496e11 or 1.496 x 10^11
  const sciMatch = trimmed.match(/^([+-]?\d*\.?\d+)\s*(?:[eE]|x\s*10\^|\*\s*10\^)\s*([+-]?\d+)$/i);
  const coeffStr = sciMatch ? sciMatch[1] : trimmed;

  const clean = coeffStr.replace(/^[+-]/, '');
  if (!/^\d*\.?\d+$/.test(clean) || clean === '.') {
    return {
      valid: false,
      count: 0,
      ruleSummary: 'Invalid number format. Try e.g. 0.00560, 700.0, 205, or 1.496e11.',
      digits: [],
    };
  }

  const hasDecimal = clean.includes('.');
  const chars = clean.split('');
  const firstNonZeroIdx = chars.findIndex((c) => c >= '1' && c <= '9');

  if (firstNonZeroIdx === -1) {
    // All zeros like 0 or 0.00
    const digits = chars.map((c) => ({
      char: c,
      counts: false,
      reason: c === '.' ? 'Decimal point' : 'Leading zero (no non-zero digit present)',
    }));
    return {
      valid: true,
      count: 0,
      ruleSummary: 'No non-zero digits found; trailing/leading zeros alone represent 0.',
      digits,
    };
  }

  let lastNonZeroIdx = -1;
  for (let i = chars.length - 1; i >= 0; i--) {
    if (chars[i] >= '1' && chars[i] <= '9') {
      lastNonZeroIdx = i;
      break;
    }
  }

  let count = 0;
  const digits = chars.map((c, idx) => {
    if (c === '.') {
      return { char: c, counts: false, reason: 'Decimal point (determines trailing-zero rule)' };
    }
    if (c >= '1' && c <= '9') {
      count++;
      return { char: c, counts: true, reason: 'Rule 1: Non-zero digit always counts' };
    }
    // c === '0'
    if (idx < firstNonZeroIdx) {
      return { char: c, counts: false, reason: 'Rule 3: Leading zero never counts' };
    }
    if (idx > firstNonZeroIdx && idx < lastNonZeroIdx) {
      count++;
      return { char: c, counts: true, reason: 'Rule 2: Zero between non-zero digits counts' };
    }
    // Trailing zero
    if (hasDecimal) {
      count++;
      return { char: c, counts: true, reason: 'Rule 4: Trailing zero after a decimal point counts' };
    }
    return {
      char: c,
      counts: false,
      reason: 'Rule 5: Trailing zero with no decimal point usually does not count',
    };
  });

  const ruleSummary = sciMatch
    ? `Rule 7: In scientific notation, only the coefficient (${coeffStr}) digits count → ${count} sig figs.`
    : `${count} significant figure${count === 1 ? '' : 's'}.`;

  return { valid: true, count, ruleSummary, digits };
}

export function orderOfMagnitude(n: number): {
  valid: boolean;
  a: number;
  exponent: number;
  orderExponent: number;
  formatted: string;
} {
  if (!Number.isFinite(n) || n === 0) {
    return { valid: false, a: 0, exponent: 0, orderExponent: 0, formatted: 'Undefined for 0' };
  }
  const absN = Math.abs(n);
  const exponent = Math.floor(Math.log10(absN));
  const a = absN / 10 ** exponent;
  const orderExponent = a >= 5 ? exponent + 1 : exponent;
  return {
    valid: true,
    a,
    exponent,
    orderExponent,
    formatted: `10^${orderExponent}`,
  };
}

export const kmhToMs = (kmh: number) => (kmh * 5) / 18;
export const msToKmh = (ms: number) => ms * 3.6;

// L2: Vectors
export function vectorResultant(A: number, B: number, angleDeg: number) {
  const rad = degToRad(angleDeg);
  const R = Math.sqrt(A * A + B * B + 2 * A * B * Math.cos(rad));
  const alphaRad = Math.atan2(B * Math.sin(rad), A + B * Math.cos(rad));
  return {
    R,
    alphaDeg: radToDeg(alphaRad),
    dot: A * B * Math.cos(rad),
    crossMag: Math.abs(A * B * Math.sin(rad)),
  };
}

export function vectorComponents(mag: number, angleDeg: number) {
  const rad = degToRad(angleDeg);
  return {
    x: mag * Math.cos(rad),
    y: mag * Math.sin(rad),
  };
}

export function dotWork(F: number, d: number, angleDeg: number) {
  return F * d * Math.cos(degToRad(angleDeg));
}

export function crossTorque(r: number, F: number, angleDeg: number) {
  return r * F * Math.sin(degToRad(angleDeg));
}

// L3: Kinematics 1D
export function kinematics1D(u: number, a: number, t: number) {
  const v = u + a * t;
  const s = u * t + 0.5 * a * t * t;
  return { v, s, vSquared: u * u + 2 * a * s };
}

export function nthSecondDisplacement(u: number, a: number, n: number) {
  return u + (a / 2) * (2 * n - 1);
}

// L4: Projectile & Relative Velocity
export function projectileMetrics(u: number, thetaDeg: number, g = G_STD) {
  const rad = degToRad(thetaDeg);
  const ux = u * Math.cos(rad);
  const uy = u * Math.sin(rad);
  const H = (u * u * Math.sin(rad) ** 2) / (2 * g);
  const T = (2 * u * Math.sin(rad)) / g;
  const R = (u * u * Math.sin(2 * rad)) / g;
  return { ux, uy, H, T, R };
}

export function boatRiverVelocity(vBoat: number, vRiver: number) {
  const vGround = Math.sqrt(vBoat * vBoat + vRiver * vRiver);
  const driftAngleDeg = radToDeg(Math.atan2(vRiver, vBoat));
  return { vGround, driftAngleDeg };
}

// L5 & L6: Forces & Friction
export function liftNormal(m: number, a: number, direction: 'up' | 'down', g = G_STD) {
  return direction === 'up' ? m * (g + a) : m * (g - a);
}

export function atwoodMachine(m1: number, m2: number, g = G_STD) {
  const a = ((m1 - m2) * g) / (m1 + m2);
  const T = (2 * m1 * m2 * g) / (m1 + m2);
  return { a, T };
}

export function inclineFriction(m: number, thetaDeg: number, muS: number, muK: number, g = G_STD) {
  const rad = degToRad(thetaDeg);
  const N = m * g * Math.cos(rad);
  const mgSin = m * g * Math.sin(rad);
  const fMax = muS * N;
  const slips = mgSin > fMax + 1e-9;
  const frictionForce = slips ? muK * N : mgSin;
  const netForce = slips ? mgSin - frictionForce : 0;
  const accel = netForce / m;
  const reposeAngleDeg = radToDeg(Math.atan(muS));
  return { N, mgSin, fMax, slips, frictionForce, netForce, accel, reposeAngleDeg };
}

export function flatTurnMaxSpeed(mu: number, r: number, g = G_STD) {
  return Math.sqrt(mu * g * r);
}

// L7: Circular Motion
export function circularKinematics(r: number, omega: number, alpha = 0) {
  const v = r * omega;
  const ar = v * v / r;
  const at = r * alpha;
  const aTotal = Math.sqrt(ar * ar + at * at);
  return { v, ar, at, aTotal };
}

export function verticalCircleSpeeds(r: number, g = G_STD) {
  return {
    vTopMin: Math.sqrt(g * r),
    vBottomMin: Math.sqrt(5 * g * r),
  };
}

export function verticalCircleTension(m: number, v: number, r: number, angleFromBottomDeg: number, g = G_STD) {
  // angleFromBottom = 0 at bottom (T = mv^2/r + mg), 180 at top (T = mv^2/r - mg)
  const rad = degToRad(angleFromBottomDeg);
  return (m * v * v) / r + m * g * Math.cos(rad);
}

export function bankedRoadAngleDeg(v: number, r: number, g = G_STD) {
  return radToDeg(Math.atan((v * v) / (r * g)));
}

// L8: Work, Energy, Power
export function kineticEnergy(m: number, v: number) {
  return 0.5 * m * v * v;
}

export function springEnergy(k: number, x: number) {
  return 0.5 * k * x * x;
}

export function freeFallSpeed(h: number, g = G_STD) {
  return Math.sqrt(2 * g * h);
}

// L9: Centre of Mass
export function com1D(masses: { m: number; x: number }[]) {
  const totalM = masses.reduce((s, item) => s + item.m, 0);
  if (totalM === 0) return 0;
  return masses.reduce((s, item) => s + item.m * item.x, 0) / totalM;
}

export function com2D(masses: { m: number; x: number; y: number }[]) {
  const totalM = masses.reduce((s, item) => s + item.m, 0);
  if (totalM === 0) return { x: 0, y: 0, totalM: 0 };
  const x = masses.reduce((s, item) => s + item.m * item.x, 0) / totalM;
  const y = masses.reduce((s, item) => s + item.m * item.y, 0) / totalM;
  return { x, y, totalM };
}

// L10: Collisions
export function collision1D(m1: number, m2: number, u1: number, u2: number, e: number) {
  // Momentum: m1*u1 + m2*u2 = m1*v1 + m2*v2
  // Restitution: v2 - v1 = e*(u1 - u2)
  const totalM = m1 + m2;
  const v1 = (m1 * u1 + m2 * u2 - m2 * e * (u1 - u2)) / totalM;
  const v2 = (m1 * u1 + m2 * u2 + m1 * e * (u1 - u2)) / totalM;
  const pBefore = m1 * u1 + m2 * u2;
  const pAfter = m1 * v1 + m2 * v2;
  const keBefore = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;
  const keAfter = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  const keLoss = keBefore - keAfter;
  return { v1, v2, pBefore, pAfter, keBefore, keAfter, keLoss };
}

// L11-12: Rotation & MOI
export function rpmToRadPerSec(rpm: number) {
  return (2 * Math.PI * rpm) / 60;
}

export function motorDeceleration(rpm: number, stopTimeSec: number) {
  const omega0 = rpmToRadPerSec(rpm);
  const alpha = -omega0 / stopTimeSec;
  const thetaRad = 0.5 * omega0 * stopTimeSec;
  const revolutions = thetaRad / (2 * Math.PI);
  return { omega0, alpha, thetaRad, revolutions };
}

export type MoiShape = 'ring' | 'disc' | 'cylinder' | 'rod';

export function computeMOI(
  shape: MoiShape,
  M: number,
  R: number,
  L: number,
  axisType: 'central' | 'diameter' | 'transverse',
  parallelOffsetD = 0,
) {
  let Icm = 0;
  if (shape === 'ring') {
    Icm = axisType === 'diameter' ? 0.5 * M * R * R : M * R * R;
  } else if (shape === 'disc') {
    Icm = axisType === 'diameter' ? 0.25 * M * R * R : 0.5 * M * R * R;
  } else if (shape === 'cylinder') {
    Icm =
      axisType === 'transverse'
        ? (M * (3 * R * R + L * L)) / 12
        : 0.5 * M * R * R;
  } else if (shape === 'rod') {
    Icm = (M * L * L) / 12;
  }
  const IParallel = Icm + M * parallelOffsetD * parallelOffsetD;
  return { Icm, IParallel, addedMd2: M * parallelOffsetD * parallelOffsetD };
}

// L15-16: Kutzbach Mobility
export function kutzbachDOF(n: number, j1: number, j2: number) {
  const M = 3 * (n - 1) - 2 * j1 - j2;
  const realDOF = Math.max(0, M);
  let classification: 'mechanism' | 'rigid' | 'indeterminate' = 'mechanism';
  if (M === 0) classification = 'rigid';
  if (M < 0) classification = 'indeterminate';
  return { M, realDOF, classification };
}

// L17: Grashof Classification & Inversion
export type InversionResult =
  | 'Double crank'
  | 'Crank-rocker'
  | 'Double rocker'
  | 'Change point (Double crank / collinear)'
  | 'Change point (Crank-rocker / collinear)'
  | 'Change point (Double rocker / collinear)'
  | 'Impossible linkage (longest >= sum of other 3)';

export function classifyFourBar(lengths: [number, number, number, number], fixedIndex: 0 | 1 | 2 | 3) {
  const indexed = lengths.map((len, idx) => ({ len, idx }));
  const sorted = [...indexed].sort((a, b) => a.len - b.len);
  const s = sorted[0].len;
  const p = sorted[1].len;
  const q = sorted[2].len;
  const l = sorted[3].len;

  const canAssemble = l < s + p + q;
  const sumSL = s + l;
  const sumPQ = p + q;

  let condition: 'Grashof' | 'Change point' | 'Non-Grashof' | 'Cannot assemble' = 'Non-Grashof';
  if (!canAssemble) {
    condition = 'Cannot assemble';
  } else if (Math.abs(sumSL - sumPQ) < 1e-9) {
    condition = 'Change point';
  } else if (sumSL < sumPQ) {
    condition = 'Grashof';
  } else {
    condition = 'Non-Grashof';
  }

  const shortestIdx = sorted[0].idx;
  const oppositeIdx = (shortestIdx + 2) % 4;
  let inversion = '';
  if (!canAssemble) {
    inversion = 'Cannot close loop (l >= s + p + q)';
  } else if (condition === 'Non-Grashof') {
    inversion = 'Double rocker';
  } else {
    // Grashof or Change point
    if (fixedIndex === shortestIdx) {
      inversion = 'Double crank';
    } else if (fixedIndex === oppositeIdx) {
      inversion = 'Double rocker';
    } else {
      inversion = 'Crank-rocker';
    }
    if (condition === 'Change point') {
      inversion = `Change point (${inversion}; L27 also notes double rocker / collinear branch)`;
    }
  }

  return { s, l, p, q, sumSL, sumPQ, canAssemble, condition, inversion, shortestIdx };
}

// L18-20: Gears, Belts, Slider-Crank
export function simpleGearTrain(teeth: number[], inputRpm: number, inputTorque: number) {
  // teeth[0] = driver, teeth[n-1] = driven. Intermediate gears are idlers.
  const tIn = teeth[0];
  const tOut = teeth[teeth.length - 1];
  const ratioG = tOut / tIn; // G = N_in / N_out = T_out / T_in
  const outputRpm = inputRpm / ratioG;
  const outputTorque = inputTorque * ratioG;
  const meshes = Math.max(0, teeth.length - 1);
  const sameDirection = meshes % 2 === 0;
  return { ratioG, outputRpm, outputTorque, sameDirection, meshes };
}

export function compoundGearTrain(
  t1: number,
  t2: number,
  t3: number,
  t4: number,
  inputRpm: number,
  inputTorque: number,
) {
  // Gear 1 drives Gear 2; Gear 3 is on same shaft as Gear 2 and drives Gear 4.
  const ratioG = (t2 / t1) * (t4 / t3);
  const outputRpm = inputRpm / ratioG;
  const outputTorque = inputTorque * ratioG;
  // 2 external meshes -> same direction as input
  return { ratioG, outputRpm, outputTorque, sameDirection: true };
}

export function beltPulleyOutputRpm(N1: number, D1: number, D2: number) {
  return (N1 * D1) / D2;
}

export function sliderCrankStroke(r: number) {
  return 2 * r;
}

// L22-23: Stress, Strain, Materials
export function axialStressStrain(F: number, L0: number, Area_m2: number, E_Pa: number) {
  const sigma = F / Area_m2;
  const epsilon = sigma / E_Pa;
  const deltaL = (F * L0) / (Area_m2 * E_Pa);
  const stiffnessK = (E_Pa * Area_m2) / L0;
  return { sigma, epsilon, deltaL, stiffnessK };
}

export function shearDeformation(tau_Pa: number, G_Pa: number, h_m: number) {
  const gamma = tau_Pa / G_Pa;
  const deltaX = gamma * h_m;
  return { gamma, deltaX };
}

export function bulkCompression(deltaP_Pa: number, K_Pa: number) {
  return -deltaP_Pa / K_Pa; // volumetric strain dV/V0
}

export function materialBeamCheck(rho: number, E_Pa: number, F: number, L_m: number, A_m2: number) {
  const mass = rho * A_m2 * L_m;
  const delta = (F * L_m) / (A_m2 * E_Pa);
  return { mass, delta };
}

export function elongationPercent(L0: number, Lf: number) {
  return (100 * (Lf - L0)) / L0;
}
