import React, { useState, useRef } from 'react';
import {
  analyzeSignificantFigures,
  boatRiverVelocity,
  degToRad,
  kinematics1D,
  orderOfMagnitude,
  projectileMetrics,
  roundTo,
  vectorComponents,
  vectorResultant,
} from '../../utils/physics';

/* ---------------- L1: Sig Figs + Order of Magnitude ---------------- */
export const SimL1: React.FC = () => {
  const [sigInput, setSigInput] = useState('0.00560');
  const [oomInput, setOomInput] = useState('1.496e11');

  const sig = analyzeSignificantFigures(sigInput);
  const parsedOom = Number.parseFloat(oomInput);
  const oom = orderOfMagnitude(parsedOom);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-6">
      {/* Sig Fig Counter */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold text-sm sm:text-base">1. Significant-Figure Counter</h3>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {['205', '0.00560', '700.0', '1500', '8.200', '1.496e11'].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setSigInput(preset)}
                className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <input
          type="text"
          value={sigInput}
          onChange={(e) => setSigInput(e.target.value)}
          placeholder="Type any number e.g. 0.00560"
          className="w-full sm:w-72 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono"
        />

        {sig.valid ? (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {sig.digits.map((d, idx) => (
                <div
                  key={idx}
                  title={d.reason}
                  className={`px-2.5 py-1.5 rounded-lg border text-center min-w-[2.2rem] ${
                    d.char === '.'
                      ? 'border-slate-200 dark:border-slate-700 text-slate-400'
                      : d.counts
                      ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 font-bold'
                      : 'border-rose-300 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 opacity-75'
                  }`}
                >
                  <div className="font-mono text-base">{d.char}</div>
                  <div className="text-[10px]">{d.char === '.' ? 'pt' : d.counts ? 'counts' : 'skip'}</div>
                </div>
              ))}
            </div>
            <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">{sig.ruleSummary}</div>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-0.5">
              {sig.digits
                .filter((d) => d.char !== '.')
                .map((d, i) => (
                  <li key={i}>
                    Digit <code className="font-mono font-bold">{d.char}</code>: {d.reason}
                  </li>
                ))}
            </ul>
          </div>
        ) : (
          <p className="text-xs text-rose-600 dark:text-rose-400">{sig.ruleSummary}</p>
        )}
      </div>

      {/* Order of Magnitude Converter */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold text-sm sm:text-base">2. Order-of-Magnitude Converter</h3>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {['1.496e11', '6.4e6', '490', '510', '0.0042'].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setOomInput(preset)}
                className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <input
          type="text"
          value={oomInput}
          onChange={(e) => setOomInput(e.target.value)}
          placeholder="e.g. 1.496e11 or 6400000"
          className="w-full sm:w-72 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono"
        />

        {oom.valid ? (
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3.5 text-sm space-y-1">
            <div>
              Scientific form: <code className="font-mono font-semibold">{roundTo(oom.a, 4)} × 10^{oom.exponent}</code>
            </div>
            <div>
              Rule check: a = {roundTo(oom.a, 3)} is {oom.a < 5 ? '< 5 (keep n)' : '≥ 5 (round n → n+1)'}
            </div>
            <div className="font-bold text-indigo-700 dark:text-indigo-300">
              Order of magnitude: 10^{oom.orderExponent}
            </div>
          </div>
        ) : (
          <p className="text-xs text-rose-500">Enter a non-zero number (e.g. 1.496e11 or 490).</p>
        )}
      </div>
    </div>
  );
};

/* ---------------- L2: Vector Addition, Resolver, Dot vs Cross ---------------- */
export const SimL2: React.FC = () => {
  const [mode, setMode] = useState<'triangle' | 'parallelogram'>('parallelogram');
  const [ax, setAx] = useState(90);
  const [ay, setAy] = useState(-10);
  const [bx, setBx] = useState(50);
  const [by, setBy] = useState(-70);
  const [dragging, setDragging] = useState<'A' | 'B' | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Convert SVG coords relative to origin (180, 150) where +y is upward physically
  const ox = 180;
  const oy = 150;
  const scale = 15; // 15 px = 1 unit

  const A_val_x = ax / scale;
  const A_val_y = -ay / scale;
  const B_val_x = bx / scale;
  const B_val_y = -by / scale;

  const magA = Math.hypot(A_val_x, A_val_y);
  const magB = Math.hypot(B_val_x, B_val_y);
  const angleA = (Math.atan2(A_val_y, A_val_x) * 180) / Math.PI;
  const angleB = (Math.atan2(B_val_y, B_val_x) * 180) / Math.PI;
  let thetaDeg = Math.abs(angleB - angleA);
  if (thetaDeg > 180) thetaDeg = 360 - thetaDeg;

  const res = vectorResultant(magA, magB, thetaDeg);
  const Rx = A_val_x + B_val_x;
  const Ry = A_val_y + B_val_y;
  const angleR = (Math.atan2(Ry, Rx) * 180) / Math.PI;
  const compA = vectorComponents(magA, angleA);

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 420 - ox;
    const py = ((e.clientY - rect.top) / rect.height) * 260 - oy;
    const clampedX = Math.max(-150, Math.min(180, px));
    const clampedY = Math.max(-125, Math.min(95, py));
    if (dragging === 'A') {
      setAx(clampedX);
      setAy(clampedY);
    } else {
      setBx(clampedX);
      setBy(clampedY);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">
          Interactive Vector Lab (Drag tips of A and B!)
        </h3>
        <div className="flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden text-xs">
          <button
            type="button"
            onClick={() => setMode('parallelogram')}
            className={`px-3 py-1.5 cursor-pointer ${
              mode === 'parallelogram' ? 'bg-indigo-600 text-white' : 'bg-slate-50 dark:bg-slate-800'
            }`}
          >
            Parallelogram Law
          </button>
          <button
            type="button"
            onClick={() => setMode('triangle')}
            className={`px-3 py-1.5 cursor-pointer ${
              mode === 'triangle' ? 'bg-indigo-600 text-white' : 'bg-slate-50 dark:bg-slate-800'
            }`}
          >
            Triangle Law
          </button>
        </div>
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 420 260"
        className="w-full max-w-2xl mx-auto rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 touch-none select-none"
        onPointerMove={handlePointerMove}
        onPointerUp={() => setDragging(null)}
        onPointerLeave={() => setDragging(null)}
      >
        <defs>
          <marker id="arrA" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L7,3 z" fill="#4f46e5" />
          </marker>
          <marker id="arrB" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L7,3 z" fill="#059669" />
          </marker>
          <marker id="arrR" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L7,3 z" fill="#e11d48" />
          </marker>
        </defs>

        {/* Axes */}
        <line x1="20" y1={oy} x2="400" y2={oy} stroke="#94a3b8" strokeDasharray="3,3" strokeWidth="1" />
        <line x1={ox} y1="15" x2={ox} y2="245" stroke="#94a3b8" strokeDasharray="3,3" strokeWidth="1" />

        {/* Cross product parallelogram area */}
        <polygon
          points={`${ox},${oy} ${ox + ax},${oy + ay} ${ox + ax + bx},${oy + ay + by} ${ox + bx},${oy + by}`}
          fill="rgba(99, 102, 241, 0.12)"
          stroke={mode === 'parallelogram' ? '#94a3b8' : 'none'}
          strokeDasharray="4,3"
        />

        {/* Component projection of A onto x/y */}
        <line
          x1={ox + ax}
          y1={oy + ay}
          x2={ox + ax}
          y2={oy}
          stroke="#6366f1"
          strokeDasharray="2,2"
          strokeWidth="1"
        />
        <line
          x1={ox}
          y1={oy}
          x2={ox + ax}
          y2={oy}
          stroke="#6366f1"
          strokeWidth="2"
          opacity="0.45"
        />

        {/* Vector A */}
        <line x1={ox} y1={oy} x2={ox + ax} y2={oy + ay} stroke="#4f46e5" strokeWidth="3" markerEnd="url(#arrA)" />

        {/* Vector B */}
        {mode === 'parallelogram' ? (
          <line x1={ox} y1={oy} x2={ox + bx} y2={oy + by} stroke="#059669" strokeWidth="3" markerEnd="url(#arrB)" />
        ) : (
          <line
            x1={ox + ax}
            y1={oy + ay}
            x2={ox + ax + bx}
            y2={oy + ay + by}
            stroke="#059669"
            strokeWidth="3"
            markerEnd="url(#arrB)"
          />
        )}

        {/* Resultant R */}
        <line
          x1={ox}
          y1={oy}
          x2={ox + ax + bx}
          y2={oy + ay + by}
          stroke="#e11d48"
          strokeWidth="3"
          markerEnd="url(#arrR)"
        />

        {/* Draggable handles */}
        <circle
          cx={ox + ax}
          cy={oy + ay}
          r="9"
          fill="#4f46e5"
          fillOpacity="0.25"
          stroke="#4f46e5"
          className="cursor-grab"
          onPointerDown={() => setDragging('A')}
        />
        <circle
          cx={mode === 'parallelogram' ? ox + bx : ox + ax + bx}
          cy={mode === 'parallelogram' ? oy + by : oy + ay + by}
          r="9"
          fill="#059669"
          fillOpacity="0.25"
          stroke="#059669"
          className="cursor-grab"
          onPointerDown={() => setDragging('B')}
        />

        {/* Labels */}
        <text x={ox + ax + 10} y={oy + ay} fill="#4f46e5" fontSize="12" fontWeight="bold">
          A
        </text>
        <text
          x={(mode === 'parallelogram' ? ox + bx : ox + ax + bx) + 10}
          y={mode === 'parallelogram' ? oy + by : oy + ay + by}
          fill="#059669"
          fontSize="12"
          fontWeight="bold"
        >
          B
        </text>
        <text x={ox + ax + bx + 8} y={oy + ay + by - 8} fill="#e11d48" fontSize="12" fontWeight="bold">
          R
        </text>
      </svg>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3 space-y-1">
          <div className="font-semibold text-indigo-600 dark:text-indigo-400">Components of A</div>
          <div>|A| = {roundTo(magA, 2)} u at {roundTo(angleA, 1)}°</div>
          <div>Ax = {roundTo(compA.x, 2)}, Ay = {roundTo(compA.y, 2)}</div>
        </div>
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3 space-y-1">
          <div className="font-semibold text-rose-600 dark:text-rose-400">Resultant R = A + B</div>
          <div>|B| = {roundTo(magB, 2)} u, θ = {roundTo(thetaDeg, 1)}°</div>
          <div>|R| = {roundTo(res.R, 2)} u at {roundTo(angleR, 1)}°</div>
        </div>
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3 space-y-1">
          <div className="font-semibold text-emerald-600 dark:text-emerald-400">Dot vs Cross Product</div>
          <div>A · B = AB cos θ = {roundTo(res.dot, 2)}</div>
          <div>|A × B| (shaded area) = {roundTo(res.crossMag, 2)}</div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- L3: Motion Graphs (x-t, v-t, a-t) ---------------- */
export const SimL3: React.FC = () => {
  const [u, setU] = useState(2);
  const [a, setA] = useState(2);
  const [tMax, setTMax] = useState(6);

  const kin = kinematics1D(u, a, tMax);
  const samples = Array.from({ length: 31 }, (_, i) => {
    const t = (i / 30) * tMax;
    const k = kinematics1D(u, a, t);
    return { t, x: k.s, v: k.v, a };
  });

  const makeChart = (
    title: string,
    color: string,
    values: number[],
    unit: string,
    note: string,
    fillArea = false,
  ) => {
    const minV = Math.min(0, ...values);
    const maxV = Math.max(1, ...values);
    const span = maxV - minV || 1;
    const w = 220;
    const h = 110;
    const pad = 16;
    const toX = (i: number) => pad + (i / (values.length - 1)) * (w - 2 * pad);
    const toY = (val: number) => h - pad - ((val - minV) / span) * (h - 2 * pad);
    const zeroY = toY(0);
    const pts = values.map((val, i) => `${toX(i)},${toY(val)}`).join(' ');
    const polyPts = `${toX(0)},${zeroY} ${pts} ${toX(values.length - 1)},${zeroY}`;

    return (
      <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3 space-y-1.5">
        <div className="flex justify-between text-xs font-semibold">
          <span>{title}</span>
          <span style={{ color }}>{roundTo(values[values.length - 1], 2)} {unit}</span>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-28 bg-white dark:bg-slate-950 rounded border border-slate-200 dark:border-slate-800">
          <line x1={pad} y1={zeroY} x2={w - pad} y2={zeroY} stroke="#94a3b8" strokeDasharray="3,3" strokeWidth="1" />
          {fillArea && <polygon points={polyPts} fill={color} fillOpacity="0.18" />}
          <polyline fill="none" stroke={color} strokeWidth="2.5" points={pts} />
        </svg>
        <div className="text-[11px] text-slate-500 dark:text-slate-400">{note}</div>
      </div>
    );
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
        <label className="space-y-1">
          <div className="flex justify-between font-medium">
            <span>Initial velocity u</span>
            <span>{u} m/s</span>
          </div>
          <input type="range" min="-10" max="15" step="1" value={u} onChange={(e) => setU(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium">
            <span>Acceleration a</span>
            <span>{a} m/s²</span>
          </div>
          <input type="range" min="-5" max="6" step="0.5" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium">
            <span>Duration t</span>
            <span>{tMax} s</span>
          </div>
          <input type="range" min="1" max="10" step="0.5" value={tMax} onChange={(e) => setTMax(Number(e.target.value))} className="w-full" />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {makeChart('x–t Position', '#4f46e5', samples.map((s) => s.x), 'm', `Slope at t=${tMax}s = v = ${roundTo(kin.v, 2)} m/s`)}
        {makeChart('v–t Velocity', '#059669', samples.map((s) => s.v), 'm/s', `Slope = a (${a} m/s²); Shaded Area = Δx = ${roundTo(kin.s, 2)} m`, true)}
        {makeChart('a–t Acceleration', '#e11d48', samples.map((s) => s.a), 'm/s²', `Shaded Area = Δv = v − u = ${roundTo(a * tMax, 2)} m/s`, true)}
      </div>
    </div>
  );
};

/* ---------------- L4: Projectile Launcher + Boat Crossing River ---------------- */
export const SimL4: React.FC = () => {
  const [u, setU] = useState(22);
  const [theta, setTheta] = useState(30);
  const [g, setG] = useState(9.8);
  const [vBoat, setVBoat] = useState(3);
  const [vRiver, setVRiver] = useState(4);

  const main = projectileMetrics(u, theta, g);
  const compAngle = 90 - theta;
  const comp = projectileMetrics(u, compAngle, g);
  const boat = boatRiverVelocity(vBoat, vRiver);

  const rMax = (u * u) / g;
  const maxScaleX = Math.max(20, rMax * 1.1);
  const maxScaleY = Math.max(10, (u * u) / (2 * g) * 1.2);

  const buildPath = (angDeg: number) => {
    const m = projectileMetrics(u, angDeg, g);
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = (i / 40) * m.T;
      const x = u * Math.cos(degToRad(angDeg)) * t;
      const y = u * Math.sin(degToRad(angDeg)) * t - 0.5 * g * t * t;
      const px = 30 + (x / maxScaleX) * 380;
      const py = 180 - (y / maxScaleY) * 150;
      pts.push(`${px},${py}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-6">
      <div className="space-y-3">
        <h3 className="font-semibold text-sm sm:text-base">
          1. Projectile Launcher (θ vs 90° − θ Equal Range)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
          <label className="space-y-1">
            <div className="flex justify-between font-medium"><span>Launch speed u</span><span>{u} m/s</span></div>
            <input type="range" min="10" max="40" step="1" value={u} onChange={(e) => setU(Number(e.target.value))} className="w-full" />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between font-medium"><span>Angle θ</span><span>{theta}° (comp: {compAngle}°)</span></div>
            <input type="range" min="10" max="80" step="1" value={theta} onChange={(e) => setTheta(Number(e.target.value))} className="w-full" />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between font-medium"><span>Gravity g</span><span>{g} m/s²</span></div>
            <input type="range" min="1.6" max="15" step="0.2" value={g} onChange={(e) => setG(Number(e.target.value))} className="w-full" />
          </label>
        </div>

        <svg viewBox="0 0 440 200" className="w-full max-w-2xl mx-auto rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <line x1="20" y1="180" x2="420" y2="180" stroke="#94a3b8" strokeWidth="1.5" />
          <polyline fill="none" stroke="#94a3b8" strokeDasharray="5,4" strokeWidth="2" points={buildPath(compAngle)} />
          <polyline fill="none" stroke="#4f46e5" strokeWidth="3" points={buildPath(theta)} />
          <text x="34" y="24" fill="#4f46e5" fontSize="11" fontWeight="bold">
            θ = {theta}° (Solid)
          </text>
          <text x="34" y="40" fill="#64748b" fontSize="11">
            90° − θ = {compAngle}° (Dashed — lands at same R!)
          </text>
        </svg>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm">
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
            <div className="text-slate-500">Max Height H</div>
            <div className="font-bold text-indigo-600 dark:text-indigo-400">{roundTo(main.H, 2)} m</div>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
            <div className="text-slate-500">Time of Flight T</div>
            <div className="font-bold text-indigo-600 dark:text-indigo-400">{roundTo(main.T, 2)} s</div>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
            <div className="text-slate-500">Range R ({theta}°)</div>
            <div className="font-bold text-emerald-600 dark:text-emerald-400">{roundTo(main.R, 2)} m</div>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
            <div className="text-slate-500">Range R ({compAngle}°)</div>
            <div className="font-bold text-emerald-600 dark:text-emerald-400">{roundTo(comp.R, 2)} m</div>
          </div>
        </div>
      </div>

      {/* Boat crossing river */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-5 space-y-3">
        <h3 className="font-semibold text-sm sm:text-base">2. Relative Velocity: Boat Crossing a River</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <label className="space-y-1">
            <div className="flex justify-between font-medium"><span>Boat speed (North)</span><span>{vBoat} m/s</span></div>
            <input type="range" min="1" max="10" step="0.5" value={vBoat} onChange={(e) => setVBoat(Number(e.target.value))} className="w-full" />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between font-medium"><span>River current (East)</span><span>{vRiver} m/s</span></div>
            <input type="range" min="0" max="10" step="0.5" value={vRiver} onChange={(e) => setVRiver(Number(e.target.value))} className="w-full" />
          </label>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <svg viewBox="0 0 260 140" className="w-full max-w-xs rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900">
            <line x1="50" y1="120" x2="50" y2={120 - vBoat * 8} stroke="#0284c7" strokeWidth="3" />
            <line x1="50" y1={120 - vBoat * 8} x2={50 + vRiver * 12} y2={120 - vBoat * 8} stroke="#10b981" strokeWidth="2.5" strokeDasharray="4,3" />
            <line x1="50" y1="120" x2={50 + vRiver * 12} y2={120 - vBoat * 8} stroke="#e11d48" strokeWidth="3" />
            <text x="12" y="80" fill="#0284c7" fontSize="10" fontWeight="bold">v_boat</text>
            <text x={55 + vRiver * 6} y={114 - vBoat * 8} fill="#10b981" fontSize="10">v_river</text>
            <text x={60 + vRiver * 6} y="105" fill="#e11d48" fontSize="10" fontWeight="bold">v_ground</text>
          </svg>
          <div className="text-sm space-y-1">
            <div>
              Ground speed = <strong>{roundTo(boat.vGround, 2)} m/s</strong>
            </div>
            <div>
              Drift angle east of north = <strong>{roundTo(boat.driftAngleDeg, 1)}°</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
