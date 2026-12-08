import React, { useEffect, useMemo, useState } from 'react';
import {
  beltPulleyOutputRpm,
  classifyFourBar,
  compoundGearTrain,
  degToRad,
  kutzbachDOF,
  roundTo,
  simpleGearTrain,
} from '../../utils/physics';

/* ---------------- L15: Kinematic Pair & 6 Lower Pairs Explorer ---------------- */
export const SimL15: React.FC = () => {
  const pairs = [
    { code: 'R', name: 'Revolute (Pin)', contact: 'Surface (cylindrical)', dof: 1, motion: '1 rotation about axis', example: 'Robot elbow hinge' },
    { code: 'P', name: 'Prismatic (Slider)', contact: 'Surface (flat/grooved)', dof: 1, motion: '1 translation along axis', example: 'Linear rail / piston' },
    { code: 'H', name: 'Screw (Helical)', contact: 'Surface (helical threads)', dof: 1, motion: 'Coupled rotation + translation: Δs = (p/2π)Δθ', example: 'Lead-screw Z-stage' },
    { code: 'C', name: 'Cylindrical', contact: 'Surface (shaft in sleeve)', dof: 2, motion: 'Independent rotation + sliding on same axis', example: 'Unpinned telescopic shaft' },
    { code: 'S', name: 'Spherical (Ball)', contact: 'Surface (ball in socket)', dof: 3, motion: '3 rotations, zero sliding', example: 'Passive wrist / gimbal ball' },
    { code: 'E', name: 'Planar (Flat)', contact: 'Surface (flat plate on flat)', dof: 3, motion: '2 translations + 1 normal rotation', example: 'Puck on air-hockey table' },
  ];
  const [selected, setSelected] = useState(0);
  const current = pairs[selected];

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <h3 className="font-semibold text-sm sm:text-base">The 6 Lower Pairs Explorer (3D DOF &amp; Contact)</h3>
      <div className="flex flex-wrap gap-2 text-xs">
        {pairs.map((p, idx) => (
          <button
            key={p.code}
            type="button"
            onClick={() => setSelected(idx)}
            className={`px-3 py-1.5 rounded-lg border font-semibold cursor-pointer ${
              selected === idx ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            {p.code}: {p.name.split(' ')[0]}
          </button>
        ))}
      </div>

      <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <div>
          <div className="text-xs uppercase text-slate-500">Pair Type</div>
          <div className="font-bold text-indigo-700 dark:text-indigo-300">{current.name}</div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">Contact: {current.contact}</div>
        </div>
        <div>
          <div className="text-xs uppercase text-slate-500">3D Mobility</div>
          <div className="font-bold text-emerald-600 dark:text-emerald-400">{current.dof} DOF</div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">{current.motion}</div>
          <div className="text-xs text-slate-500 mt-1">Example: {current.example}</div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- L15-16: Kutzbach DOF Calculator ---------------- */
export const SimL15_16: React.FC = () => {
  const presets = [
    { name: 'Triangle (rigid)', n: 3, j1: 3, j2: 0 },
    { name: 'Four-bar', n: 4, j1: 4, j2: 0 },
    { name: 'Slider-crank', n: 4, j1: 4, j2: 0 },
    { name: 'Five-bar', n: 5, j1: 5, j2: 0 },
    { name: 'Four-bar + 1 diagonal', n: 5, j1: 6, j2: 0 },
    { name: 'Four-bar + 2 diagonals', n: 6, j1: 8, j2: 0 },
    { name: 'Wheel (sliding allowed)', n: 2, j1: 0, j2: 1 },
  ];

  const [n, setN] = useState(4);
  const [j1, setJ1] = useState(4);
  const [j2, setJ2] = useState(0);

  const res = kutzbachDOF(n, j1, j2);
  const rawMoving = 3 * (n - 1);
  const lostJ1 = 2 * j1;
  const lostJ2 = j2;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">Planar DOF &amp; Kutzbach Mobility Calculator</h3>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {presets.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              setN(p.n);
              setJ1(p.j1);
              setJ2(p.j2);
            }}
            className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-indigo-400 bg-slate-50 dark:bg-slate-800 cursor-pointer"
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Links n (incl. frame)</span><span>{n}</span></div>
          <input type="range" min="2" max="10" value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Lower pairs J1 (R or P)</span><span>{j1}</span></div>
          <input type="range" min="0" max="14" value={j1} onChange={(e) => setJ1(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Higher pairs J2</span><span>{j2}</span></div>
          <input type="range" min="0" max="5" value={j2} onChange={(e) => setJ2(Number(e.target.value))} className="w-full" />
        </label>
      </div>

      {/* Step-by-step calculation */}
      <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2 text-xs sm:text-sm">
        <div className="font-semibold">Step-by-step Kutzbach Breakdown:</div>
        <div>1. Moving links (n − 1) = {n - 1} → initial planar DOF = 3 × {n - 1} = {rawMoving}</div>
        <div>2. Constraints from J<sub>1</sub> = {j1} lower pairs = 2 × {j1} = {lostJ1} removed</div>
        <div>3. Constraints from J<sub>2</sub> = {j2} higher pairs = 1 × {j2} = {lostJ2} removed</div>
        <div className="pt-1 font-bold text-base text-indigo-700 dark:text-indigo-300">
          M = {rawMoving} − {lostJ1} − {lostJ2} = {res.M}
        </div>
        <div
          className={`px-3 py-2 rounded-lg font-medium ${
            res.M > 0
              ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200'
              : res.M === 0
              ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
              : 'bg-rose-100 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200'
          }`}
        >
          {res.M > 0 && `Mechanism with ${res.M} independent input(s).`}
          {res.M === 0 && 'Rigid structure (truss): 0 degrees of freedom.'}
          {res.M < 0 &&
            `Statically indeterminate structure (${Math.abs(res.M)} redundant constraint${Math.abs(res.M) > 1 ? 's' : ''}). Real physical DOF is still 0 — negative DOF does not exist!`}
        </div>
      </div>
    </div>
  );
};

/* ---------------- L17: Four-Bar Linkage Simulator ---------------- */
export const SimL17: React.FC = () => {
  const [lengths, setLengths] = useState<[number, number, number, number]>([50, 20, 45, 35]); // [frame, crank, coupler, follower]
  const [fixedIdx, setFixedIdx] = useState<0 | 1 | 2 | 3>(0);
  const [playing, setPlaying] = useState(true);
  const [stepIdx, setStepIdx] = useState(0);

  // Rotate array so fixedIdx becomes index 0 (frame) for rendering
  const ordered: [number, number, number, number] = [
    lengths[fixedIdx],
    lengths[(fixedIdx + 1) % 4],
    lengths[(fixedIdx + 2) % 4],
    lengths[(fixedIdx + 3) % 4],
  ];
  const [r1, r2, r3, r4] = ordered;

  const grashof = classifyFourBar(lengths, fixedIdx);

  // Precompute valid closed-loop angles for r2 (input crank)
  const validFrames = useMemo(() => {
    const frames: { theta2: number; Bx: number; By: number; Cx: number; Cy: number }[] = [];
    for (let deg = 0; deg < 360; deg += 2) {
      const th2 = degToRad(deg);
      const Bx = r2 * Math.cos(th2);
      const By = r2 * Math.sin(th2);
      const dx = r1 - Bx;
      const dy = -By;
      const d = Math.hypot(dx, dy);
      if (d <= r3 + r4 + 1e-6 && d >= Math.abs(r3 - r4) - 1e-6 && d > 1e-6) {
        const a = (r3 * r3 - r4 * r4 + d * d) / (2 * d);
        const hSq = Math.max(0, r3 * r3 - a * a);
        const h = Math.sqrt(hSq);
        const px = Bx + (a * dx) / d;
        const py = By + (a * dy) / d;
        const Cx = px - (h * dy) / d;
        const Cy = py + (h * dx) / d;
        frames.push({ theta2: deg, Bx, By, Cx, Cy });
      }
    }
    return frames;
  }, [r1, r2, r3, r4]);

  // Build ping-pong path if link cannot rotate full 360°
  const isFullCrank = validFrames.length >= 175;
  const animSequence = useMemo(() => {
    if (validFrames.length === 0) return [];
    if (isFullCrank) return validFrames;
    // Find longest contiguous arc around the valid angles
    return [...validFrames, ...[...validFrames].reverse()];
  }, [validFrames, isFullCrank]);

  useEffect(() => {
    if (!playing || animSequence.length === 0) return;
    const id = window.setInterval(() => {
      setStepIdx((i) => (i + 1) % animSequence.length);
    }, 30);
    return () => window.clearInterval(id);
  }, [playing, animSequence.length]);

  const frame = animSequence[stepIdx % Math.max(1, animSequence.length)];
  const maxDim = Math.max(60, r1 + r2 + r3 + r4);
  const scale = 170 / (maxDim * 0.55);
  const ox = 150;
  const oy = 135;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">Four-Bar Linkage &amp; Grashof Inversion Simulator</h3>
        <div className="flex flex-wrap gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-3 py-1 rounded-lg bg-indigo-600 text-white font-semibold cursor-pointer"
          >
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => { setLengths([20, 45, 35, 50]); setFixedIdx(0); }}
            className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 cursor-pointer"
          >
            20,45,35,50
          </button>
          <button
            type="button"
            onClick={() => { setLengths([20, 30, 40, 50]); setFixedIdx(0); }}
            className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 cursor-pointer"
          >
            Change-pt 20,30,40,50
          </button>
          <button
            type="button"
            onClick={() => { setLengths([30, 60, 80, 70]); setFixedIdx(2); }}
            className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 cursor-pointer"
          >
            30,60,80,70
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        {(['Link A', 'Link B', 'Link C', 'Link D'] as const).map((lbl, idx) => (
          <div key={lbl} className="space-y-1">
            <div className="flex justify-between font-medium">
              <span>{lbl} {fixedIdx === idx ? '(FIXED)' : ''}</span>
              <span>{lengths[idx]}</span>
            </div>
            <input
              type="range"
              min="15"
              max="90"
              step="5"
              value={lengths[idx]}
              onChange={(e) => {
                const copy: [number, number, number, number] = [...lengths];
                copy[idx] = Number(e.target.value);
                setLengths(copy);
                setStepIdx(0);
              }}
              className="w-full"
            />
            <button
              type="button"
              onClick={() => { setFixedIdx(idx as 0 | 1 | 2 | 3); setStepIdx(0); }}
              className={`w-full py-1 rounded text-[11px] font-semibold cursor-pointer ${
                fixedIdx === idx
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {fixedIdx === idx ? 'Fixed Frame' : 'Fix This Link'}
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 380 220" className="w-full rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          {frame ? (
            <>
              {/* Ground frame A -> D */}
              <line x1={ox} y1={oy} x2={ox + r1 * scale} y2={oy} stroke="#64748b" strokeWidth="4" strokeDasharray="6,3" />
              {/* Input link A -> B */}
              <line x1={ox} y1={oy} x2={ox + frame.Bx * scale} y2={oy - frame.By * scale} stroke="#4f46e5" strokeWidth="4" />
              {/* Coupler B -> C */}
              <line
                x1={ox + frame.Bx * scale}
                y1={oy - frame.By * scale}
                x2={ox + frame.Cx * scale}
                y2={oy - frame.Cy * scale}
                stroke="#059669"
                strokeWidth="4"
              />
              {/* Follower C -> D */}
              <line
                x1={ox + frame.Cx * scale}
                y1={oy - frame.Cy * scale}
                x2={ox + r1 * scale}
                y2={oy}
                stroke="#e11d48"
                strokeWidth="4"
              />
              <circle cx={ox} cy={oy} r="5" fill="#0f172a" />
              <circle cx={ox + r1 * scale} cy={oy} r="5" fill="#0f172a" />
              <circle cx={ox + frame.Bx * scale} cy={oy - frame.By * scale} r="5" fill="#4f46e5" />
              <circle cx={ox + frame.Cx * scale} cy={oy - frame.Cy * scale} r="5" fill="#e11d48" />
            </>
          ) : (
            <text x="190" y="110" textAnchor="middle" fill="#e11d48" fontSize="13" fontWeight="bold">
              Loop cannot close! (Longest link ≥ sum of other 3)
            </text>
          )}
        </svg>

        <div className="space-y-2 text-xs sm:text-sm">
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3 space-y-1">
            <div>Sorted lengths: s={grashof.s}, p={grashof.p}, q={grashof.q}, l={grashof.l}</div>
            <div>s + l = {grashof.sumSL} vs p + q = {grashof.sumPQ}</div>
            <div className="font-bold text-indigo-600 dark:text-indigo-400">
              Grashof Check: {grashof.condition}
            </div>
          </div>
          <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3">
            <div className="text-xs uppercase text-emerald-700 dark:text-emerald-300 font-semibold">Resulting Inversion</div>
            <div className="font-bold text-base">{grashof.inversion}</div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Mobility M = 1 for all 4R chains (if l &lt; s+p+q).
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- L18: Belt / Chain Speed Simulator ---------------- */
export const SimL18: React.FC = () => {
  const [n1, setN1] = useState(600);
  const [d1, setD1] = useState(100);
  const [d2, setD2] = useState(250);
  const [ang1, setAng1] = useState(0);
  const [ang2, setAng2] = useState(0);

  const n2 = beltPulleyOutputRpm(n1, d1, d2);
  const beltSpeed = (Math.PI * (d1 / 1000) * n1) / 60;

  useEffect(() => {
    const id = window.setInterval(() => {
      setAng1((a) => (a + n1 * 0.015) % 360);
      setAng2((a) => (a + n2 * 0.015) % 360);
    }, 30);
    return () => window.clearInterval(id);
  }, [n1, n2]);

  const r1px = Math.max(18, d1 * 0.18);
  const r2px = Math.max(18, d2 * 0.18);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <h3 className="font-semibold text-sm sm:text-base">Belt-Pulley / Sprocket Speed Simulator</h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Input Speed N1</span><span>{n1} rpm</span></div>
          <input type="range" min="100" max="1500" step="50" value={n1} onChange={(e) => setN1(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Driver D1 (or T1)</span><span>{d1} mm</span></div>
          <input type="range" min="50" max="250" step="10" value={d1} onChange={(e) => setD1(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Driven D2 (or T2)</span><span>{d2} mm</span></div>
          <input type="range" min="50" max="300" step="10" value={d2} onChange={(e) => setD2(Number(e.target.value))} className="w-full" />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 320 140" className="w-full rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          {/* Belt tangent lines */}
          <line x1="85" y1={70 - r1px} x2="230" y2={70 - r2px} stroke="#475569" strokeWidth="3" />
          <line x1="85" y1={70 + r1px} x2="230" y2={70 + r2px} stroke="#475569" strokeWidth="3" />
          <g transform={`rotate(${ang1}, 85, 70)`}>
            <circle cx="85" cy="70" r={r1px} fill="#4f46e5" fillOpacity="0.2" stroke="#4f46e5" strokeWidth="3" />
            <line x1="85" y1="70" x2={85 + r1px} y2="70" stroke="#4f46e5" strokeWidth="2.5" />
          </g>
          <g transform={`rotate(${ang2}, 230, 70)`}>
            <circle cx="230" cy="70" r={r2px} fill="#059669" fillOpacity="0.2" stroke="#059669" strokeWidth="3" />
            <line x1="230" y1="70" x2={230 + r2px} y2="70" stroke="#059669" strokeWidth="2.5" />
          </g>
          <text x="85" y="132" textAnchor="middle" fill="#4f46e5" fontSize="11" fontWeight="bold">N1={n1} rpm</text>
          <text x="230" y="132" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="bold">N2={roundTo(n2, 1)} rpm</text>
        </svg>

        <div className="space-y-1.5 text-sm">
          <div>Output speed N<sub>2</sub> = N<sub>1</sub>(D<sub>1</sub>/D<sub>2</sub>): <strong className="text-emerald-600 dark:text-emerald-400">{roundTo(n2, 1)} rpm</strong></div>
          <div>Belt tangential speed v = Rω: <strong>{roundTo(beltSpeed, 2)} m/s</strong></div>
          <div className="text-xs text-slate-500">
            {d2 > d1 ? 'Bigger driven wheel turns more slowly.' : d2 < d1 ? 'Smaller driven wheel turns faster!' : 'Equal sizes → 1:1 speed.'}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- L19: Gear-Train Builder (Simple, Idler, Compound) ---------------- */
export const SimL19: React.FC = () => {
  const [mode, setMode] = useState<'simple' | 'idler' | 'compound'>('idler');
  const [t1, setT1] = useState(20);
  const [t2, setT2] = useState(30);
  const [t3, setT3] = useState(15);
  const [t4, setT4] = useState(60);
  const [inRpm, setInRpm] = useState(1200);
  const [inTorque, setInTorque] = useState(5);
  const [phase, setPhase] = useState(0);

  const result =
    mode === 'simple'
      ? simpleGearTrain([t1, t4], inRpm, inTorque)
      : mode === 'idler'
      ? simpleGearTrain([t1, t2, t4], inRpm, inTorque)
      : compoundGearTrain(t1, t2, t3, t4, inRpm, inTorque);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPhase((p) => (p + 4) % 360);
    }, 35);
    return () => window.clearInterval(id);
  }, []);

  const drawGear = (cx: number, cy: number, teeth: number, color: string, dir: number, speedScale: number, label: string) => {
    const r = Math.max(14, teeth * 0.55);
    const rot = phase * dir * speedScale;
    return (
      <g>
        <g transform={`rotate(${rot}, ${cx}, ${cy})`}>
          <circle cx={cx} cy={cy} r={r} fill={color} fillOpacity="0.2" stroke={color} strokeWidth="2.5" strokeDasharray="4,2" />
          <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={color} strokeWidth="2.5" />
        </g>
        <circle cx={cx} cy={cy} r="3" fill={color} />
        <text x={cx} y={cy + r + 13} textAnchor="middle" fill={color} fontSize="10" fontWeight="bold">
          {label} ({teeth}T)
        </text>
      </g>
    );
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">Gear-Train Builder (Simple, Idler &amp; Compound)</h3>
        <div className="flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden text-xs">
          {(['simple', 'idler', 'compound'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 capitalize cursor-pointer ${mode === m ? 'bg-indigo-600 text-white' : 'bg-slate-50 dark:bg-slate-800'}`}
            >
              {m === 'idler' ? 'Simple + Idler' : m}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Driver T1</span><span>{t1}T</span></div>
          <input type="range" min="10" max="40" step="5" value={t1} onChange={(e) => setT1(Number(e.target.value))} className="w-full" />
        </label>
        {mode !== 'simple' && (
          <label className="space-y-1">
            <div className="flex justify-between font-medium"><span>{mode === 'idler' ? 'Idler T_mid' : 'Gear T2'}</span><span>{t2}T</span></div>
            <input type="range" min="15" max="80" step="5" value={t2} onChange={(e) => setT2(Number(e.target.value))} className="w-full" />
          </label>
        )}
        {mode === 'compound' && (
          <label className="space-y-1">
            <div className="flex justify-between font-medium"><span>Shaft Gear T3</span><span>{t3}T</span></div>
            <input type="range" min="10" max="40" step="5" value={t3} onChange={(e) => setT3(Number(e.target.value))} className="w-full" />
          </label>
        )}
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Output T_out</span><span>{t4}T</span></div>
          <input type="range" min="20" max="100" step="5" value={t4} onChange={(e) => setT4(Number(e.target.value))} className="w-full" />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Input speed</span><span>{inRpm} rpm</span></div>
          <input type="range" min="300" max="2400" step="100" value={inRpm} onChange={(e) => setInRpm(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Input torque</span><span>{inTorque} N·m</span></div>
          <input type="range" min="1" max="20" step="1" value={inTorque} onChange={(e) => setInTorque(Number(e.target.value))} className="w-full" />
        </label>
      </div>

      <svg viewBox="0 0 380 150" className="w-full rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        {mode === 'simple' && (
          <>
            {drawGear(130, 70, t1, '#4f46e5', 1, 1, 'In')}
            {drawGear(130 + t1 * 0.55 + t4 * 0.55, 70, t4, '#059669', -1, t1 / t4, 'Out')}
          </>
        )}
        {mode === 'idler' && (
          <>
            {drawGear(95, 70, t1, '#4f46e5', 1, 1, 'In')}
            {drawGear(95 + t1 * 0.55 + t2 * 0.55, 70, t2, '#f59e0b', -1, t1 / t2, 'Idler')}
            {drawGear(95 + t1 * 0.55 + t2 * 1.1 + t4 * 0.55, 70, t4, '#059669', 1, t1 / t4, 'Out')}
          </>
        )}
        {mode === 'compound' && (
          <>
            {drawGear(95, 70, t1, '#4f46e5', 1, 1, 'G1')}
            {drawGear(95 + t1 * 0.55 + t2 * 0.55, 70, t2, '#f59e0b', -1, t1 / t2, 'G2')}
            {drawGear(95 + t1 * 0.55 + t2 * 0.55, 70, t3, '#d97706', -1, t1 / t2, 'G3')}
            {drawGear(95 + t1 * 0.55 + t2 * 0.55 + t3 * 0.55 + t4 * 0.55, 70, t4, '#059669', 1, 1 / result.ratioG, 'G4')}
          </>
        )}
      </svg>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm">
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
          <div className="text-slate-500">Gear Ratio G</div>
          <div className="font-bold text-indigo-600 dark:text-indigo-400">{roundTo(result.ratioG, 2)}</div>
        </div>
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
          <div className="text-slate-500">Output Speed</div>
          <div className="font-bold text-emerald-600 dark:text-emerald-400">{roundTo(result.outputRpm, 1)} rpm</div>
        </div>
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
          <div className="text-slate-500">Ideal Output Torque</div>
          <div className="font-bold">{roundTo(result.outputTorque, 1)} N·m</div>
        </div>
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
          <div className="text-slate-500">Output Direction</div>
          <div className="font-bold">{result.sameDirection ? 'Same as input' : 'Reversed'}</div>
        </div>
      </div>
    </div>
  );
};
