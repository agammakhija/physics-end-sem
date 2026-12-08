import React, { useEffect, useState } from 'react';
import {
  G_STD,
  collision1D,
  com2D,
  degToRad,
  inclineFriction,
  liftNormal,
  roundTo,
  verticalCircleSpeeds,
  verticalCircleTension,
} from '../../utils/physics';

/* ---------------- L5: FBD Builder (Incline & Lift) ---------------- */
export const SimL5: React.FC = () => {
  const [mode, setMode] = useState<'incline' | 'lift'>('incline');
  const [mass, setMass] = useState(10);
  const [theta, setTheta] = useState(30);
  const [liftAccel, setLiftAccel] = useState(2);
  const [liftDir, setLiftDir] = useState<'up' | 'down'>('up');

  const W = mass * G_STD;
  const N_inc = W * Math.cos(degToRad(theta));
  const F_par = W * Math.sin(degToRad(theta));
  const N_lift = liftNormal(mass, liftAccel, liftDir);
  const netLift = liftDir === 'up' ? N_lift - W : W - N_lift;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">Free-Body Diagram (FBD) Builder</h3>
        <div className="flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden text-xs">
          <button
            type="button"
            onClick={() => setMode('incline')}
            className={`px-3 py-1.5 cursor-pointer ${mode === 'incline' ? 'bg-indigo-600 text-white' : 'bg-slate-50 dark:bg-slate-800'}`}
          >
            Smooth Incline
          </button>
          <button
            type="button"
            onClick={() => setMode('lift')}
            className={`px-3 py-1.5 cursor-pointer ${mode === 'lift' ? 'bg-indigo-600 text-white' : 'bg-slate-50 dark:bg-slate-800'}`}
          >
            Accelerating Lift
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Mass m</span><span>{mass} kg</span></div>
          <input type="range" min="1" max="80" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="w-full" />
        </label>
        {mode === 'incline' ? (
          <label className="space-y-1 sm:col-span-2">
            <div className="flex justify-between font-medium"><span>Incline Angle θ</span><span>{theta}°</span></div>
            <input type="range" min="5" max="75" value={theta} onChange={(e) => setTheta(Number(e.target.value))} className="w-full" />
          </label>
        ) : (
          <>
            <label className="space-y-1">
              <div className="flex justify-between font-medium"><span>Lift accel |a|</span><span>{liftAccel} m/s²</span></div>
              <input type="range" min="0" max="9.8" step="0.2" value={liftAccel} onChange={(e) => setLiftAccel(Number(e.target.value))} className="w-full" />
            </label>
            <div className="flex items-end gap-2">
              <button
                type="button"
                onClick={() => setLiftDir('up')}
                className={`flex-1 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${liftDir === 'up' ? 'bg-emerald-600 text-white border-emerald-600' : 'border-slate-300 dark:border-slate-700'}`}
              >
                Accel Up
              </button>
              <button
                type="button"
                onClick={() => setLiftDir('down')}
                className={`flex-1 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${liftDir === 'down' ? 'bg-amber-600 text-white border-amber-600' : 'border-slate-300 dark:border-slate-700'}`}
              >
                Accel Down
              </button>
            </div>
          </>
        )}
      </div>

      {mode === 'incline' ? (
        <div className="flex flex-col md:flex-row items-center gap-4">
          <svg viewBox="0 0 320 190" className="w-full max-w-md rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            {/* Ground & ramp */}
            <polygon points="40,165 270,165 270,60" fill="rgba(148,163,184,0.2)" stroke="#64748b" strokeWidth="2" />
            <g transform={`translate(175, 108) rotate(${-Math.atan2(105, 230) * 180 / Math.PI})`}>
              <rect x="-18" y="-22" width="36" height="22" fill="#4f46e5" rx="3" />
              {/* Normal arrow */}
              <line x1="0" y1="-22" x2="0" y2="-65" stroke="#059669" strokeWidth="3" />
              <text x="6" y="-58" fill="#059669" fontSize="11" fontWeight="bold">N</text>
              {/* Down-slope arrow */}
              <line x1="-18" y1="-11" x2="-60" y2="-11" stroke="#e11d48" strokeWidth="3" />
              <text x="-76" y="-15" fill="#e11d48" fontSize="10" fontWeight="bold">mg sin θ</text>
            </g>
            {/* Gravity straight down */}
            <line x1="175" y1="100" x2="175" y2="155" stroke="#f59e0b" strokeWidth="3" />
            <text x="181" y="152" fill="#d97706" fontSize="11" fontWeight="bold">mg</text>
          </svg>
          <div className="text-sm space-y-1.5 flex-1">
            <div>Weight mg: <strong>{roundTo(W, 1)} N</strong></div>
            <div className="text-emerald-600 dark:text-emerald-400">Normal force N = mg cos θ: <strong>{roundTo(N_inc, 1)} N</strong></div>
            <div className="text-rose-600 dark:text-rose-400">Net force along slope mg sin θ: <strong>{roundTo(F_par, 1)} N</strong></div>
            <div>Acceleration down smooth ramp: <strong>{roundTo(F_par / mass, 2)} m/s²</strong></div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row items-center gap-4">
          <svg viewBox="0 0 280 190" className="w-full max-w-sm rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <rect x="85" y="30" width="110" height="135" fill="none" stroke="#64748b" strokeWidth="3" rx="6" />
            <rect x="115" y="130" width="50" height="33" fill="#4f46e5" rx="3" />
            {/* N upward */}
            <line x1="140" y1="130" x2="140" y2={130 - Math.max(15, (N_lift / W) * 45)} stroke="#059669" strokeWidth="3" />
            <text x="148" y="88" fill="#059669" fontSize="11" fontWeight="bold">N = {roundTo(N_lift, 0)} N</text>
            {/* mg downward */}
            <line x1="140" y1="146" x2="140" y2="184" stroke="#f59e0b" strokeWidth="3" />
            <text x="148" y="180" fill="#d97706" fontSize="11" fontWeight="bold">mg = {roundTo(W, 0)} N</text>
          </svg>
          <div className="text-sm space-y-1.5 flex-1">
            <div>Weight mg: <strong>{roundTo(W, 1)} N</strong></div>
            <div className="text-emerald-600 dark:text-emerald-400">Normal reaction N: <strong>{roundTo(N_lift, 1)} N</strong></div>
            <div>Net vertical force: <strong>{roundTo(Math.abs(netLift), 1)} N ({liftDir})</strong></div>
            {liftDir === 'down' && Math.abs(liftAccel - 9.8) < 0.05 && (
              <div className="text-xs font-semibold text-amber-600">Free fall! N = 0 (weightlessness).</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------- L6: Friction on an Incline ---------------- */
export const SimL6: React.FC = () => {
  const [mass, setMass] = useState(5);
  const [theta, setTheta] = useState(20);
  const [muS, setMuS] = useState(0.5);
  const [muK, setMuK] = useState(0.35);

  const res = inclineFriction(mass, theta, muS, Math.min(muK, muS));

  // Graph of friction force vs angle from 0 to 60 deg
  const pts: string[] = [];
  for (let ang = 0; ang <= 60; ang += 2) {
    const r = inclineFriction(mass, ang, muS, Math.min(muK, muS));
    const x = 25 + (ang / 60) * 240;
    const maxF = mass * G_STD;
    const y = 125 - (r.frictionForce / maxF) * 100;
    pts.push(`${x},${y}`);
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <h3 className="font-semibold text-sm sm:text-base">
        Friction on an Incline — Watch Static Friction Grow Until Slip (tan θ = μs)
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs sm:text-sm">
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Slope θ</span><span>{theta}°</span></div>
          <input type="range" min="0" max="60" step="1" value={theta} onChange={(e) => setTheta(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Static μs</span><span>{muS}</span></div>
          <input type="range" min="0.1" max="1.0" step="0.05" value={muS} onChange={(e) => setMuS(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Kinetic μk</span><span>{Math.min(muK, muS)}</span></div>
          <input type="range" min="0.05" max={muS} step="0.05" value={Math.min(muK, muS)} onChange={(e) => setMuK(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Mass m</span><span>{mass} kg</span></div>
          <input type="range" min="1" max="20" step="1" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="w-full" />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 290 150" className="w-full rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <line x1="25" y1="125" x2="270" y2="125" stroke="#94a3b8" strokeWidth="1" />
          <line x1="25" y1="20" x2="25" y2="125" stroke="#94a3b8" strokeWidth="1" />
          {/* Slip threshold line */}
          <line
            x1={25 + (res.reposeAngleDeg / 60) * 240}
            y1="20"
            x2={25 + (res.reposeAngleDeg / 60) * 240}
            y2="125"
            stroke="#e11d48"
            strokeDasharray="4,3"
          />
          <polyline fill="none" stroke="#4f46e5" strokeWidth="2.5" points={pts.join(' ')} />
          <circle
            cx={25 + (theta / 60) * 240}
            cy={125 - (res.frictionForce / (mass * G_STD)) * 100}
            r="5"
            fill={res.slips ? '#e11d48' : '#059669'}
          />
          <text x="30" y="16" fill="#64748b" fontSize="10">Friction force vs Angle θ</text>
          <text x={Math.min(200, 28 + (res.reposeAngleDeg / 60) * 240)} y="32" fill="#e11d48" fontSize="9">
            Slip @ {roundTo(res.reposeAngleDeg, 1)}°
          </text>
        </svg>

        <div className="space-y-2 text-xs sm:text-sm">
          <div className={`px-3 py-2 rounded-lg font-bold ${res.slips ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200' : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200'}`}>
            {res.slips ? `SLIPPING! Acceleration = ${roundTo(res.accel, 2)} m/s²` : 'STATIONARY (Static friction holds the block)'}
          </div>
          <div>Angle of repose (tan⁻¹ μs): <strong>{roundTo(res.reposeAngleDeg, 1)}°</strong></div>
          <div>Down-slope gravity mg sin θ: <strong>{roundTo(res.mgSin, 2)} N</strong></div>
          <div>Max static friction μ<sub>s</sub>N: <strong>{roundTo(res.fMax, 2)} N</strong></div>
          <div>Actual friction acting now: <strong>{roundTo(res.frictionForce, 2)} N</strong></div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- L7: Circular Motion + Vertical Circle Tension ---------------- */
export const SimL7: React.FC = () => {
  const [r, setR] = useState(1.0);
  const [m, setM] = useState(1.0);
  const [vTop, setVTop] = useState(3.5);
  const [posDeg, setPosDeg] = useState(180); // 0 = bottom, 180 = top
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setPosDeg((p) => (p + 3) % 360);
    }, 35);
    return () => window.clearInterval(id);
  }, [playing]);

  const { vTopMin, vBottomMin } = verticalCircleSpeeds(r);
  const slackAtTop = vTop < vTopMin;

  // Approximate constant-energy speed at angle posDeg from top speed vTop:
  // v^2(theta) = vTop^2 + 2*g*r*(1 + cos(theta)) where theta=180 is top, 0 is bottom
  const rad = degToRad(posDeg);
  const vAtPos = Math.sqrt(Math.max(0, vTop * vTop + 2 * G_STD * r * (1 + Math.cos(rad))));
  const T = verticalCircleTension(m, vAtPos, r, posDeg);

  // Circle coords
  const cx = 110;
  const cy = 100;
  const Rpx = 68;
  const bx = cx + Rpx * Math.sin(rad);
  const by = cy + Rpx * Math.cos(rad);
  // Tangential direction (CCW increasing posDeg from bottom: dx = cos(rad), dy = -sin(rad))
  const vx = Math.cos(rad) * 32;
  const vy = -Math.sin(rad) * 32;
  // Inward radial acceleration vector
  const ax = -Math.sin(rad) * 28;
  const ay = -Math.cos(rad) * 28;

  // Tension graph 0..360 deg
  const tPts: string[] = [];
  for (let d = 0; d <= 360; d += 10) {
    const rD = degToRad(d);
    const vD = Math.sqrt(Math.max(0, vTop * vTop + 2 * G_STD * r * (1 + Math.cos(rD))));
    const TD = verticalCircleTension(m, vD, r, d);
    const gx = 20 + (d / 360) * 200;
    const maxT = Math.max(30, m * ((vTop * vTop + 4 * G_STD * r) / r + G_STD));
    const gy = 135 - (Math.max(-10, TD) / maxT) * 105;
    tPts.push(`${gx},${gy}`);
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">Vertical Circular Motion &amp; Tension Graph</h3>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
        >
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Speed at top v_top</span><span>{vTop} m/s</span></div>
          <input type="range" min="1.5" max="8" step="0.1" value={vTop} onChange={(e) => setVTop(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Radius r</span><span>{r} m</span></div>
          <input type="range" min="0.5" max="2.5" step="0.1" value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Mass m</span><span>{m} kg</span></div>
          <input type="range" min="0.5" max="5" step="0.5" value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full" />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 220 200" className="w-full max-w-xs mx-auto rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <circle cx={cx} cy={cy} r={Rpx} fill="none" stroke="#94a3b8" strokeDasharray="4,3" />
          <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#475569" strokeWidth="2" />
          <line x1={bx} y1={by} x2={bx + vx} y2={by + vy} stroke="#059669" strokeWidth="2.5" />
          <line x1={bx} y1={by} x2={bx + ax} y2={by + ay} stroke="#e11d48" strokeWidth="2.5" />
          <circle cx={bx} cy={by} r="7" fill="#4f46e5" />
          <text x="8" y="18" fill="#059669" fontSize="10" fontWeight="bold">Green = v (tangent)</text>
          <text x="8" y="32" fill="#e11d48" fontSize="10" fontWeight="bold">Red = a_r (inward)</text>
        </svg>

        <div className="space-y-3">
          <svg viewBox="0 0 240 155" className="w-full rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <line x1="20" y1="135" x2="225" y2="135" stroke="#94a3b8" strokeWidth="1" />
            <polyline fill="none" stroke="#4f46e5" strokeWidth="2.5" points={tPts.join(' ')} />
            <circle cx={20 + (posDeg / 360) * 200} cy="135" r="4" fill="#e11d48" />
            <text x="20" y="16" fill="#64748b" fontSize="10">Tension T vs Angle (0°=Bottom, 180°=Top)</text>
          </svg>
          <div className="text-xs sm:text-sm space-y-1">
            <div>Critical v<sub>min</sub> at top (√(gr)): <strong>{roundTo(vTopMin, 2)} m/s</strong> (bottom: {roundTo(vBottomMin, 2)} m/s)</div>
            <div>Current T at {posDeg}°: <strong>{roundTo(T, 2)} N</strong></div>
            {slackAtTop && (
              <div className="px-2.5 py-1.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-200 font-semibold">
                Warning: v_top &lt; √(gr)! String goes slack (T ≤ 0) before the top!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- L8: Energy Bar Chart + F-x Work Area ---------------- */
export const SimL8: React.FC = () => {
  const [sys, setSys] = useState<'fall' | 'spring'>('fall');
  const [frictionOn, setFrictionOn] = useState(false);
  const [progress, setProgress] = useState(0.5); // 0 to 1
  const [kSpring, setKSpring] = useState(200);

  const m = 2;
  const h0 = 5;
  const E_total0 = sys === 'fall' ? m * G_STD * h0 : 0.5 * kSpring * 0.4 * 0.4;
  const thermalLoss = frictionOn ? progress * 0.3 * E_total0 : 0;

  let U = 0;
  let K = 0;
  if (sys === 'fall') {
    const h = h0 * (1 - progress);
    U = m * G_STD * h;
    K = Math.max(0, E_total0 - U - thermalLoss);
  } else {
    const x = 0.4 * (1 - progress);
    U = 0.5 * kSpring * x * x;
    K = Math.max(0, E_total0 - U - thermalLoss);
  }

  const maxBar = Math.max(1, E_total0);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">Energy Conservation Bar Chart &amp; F–x Area</h3>
        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setSys('fall')}
            className={`px-3 py-1.5 rounded-lg border cursor-pointer ${sys === 'fall' ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 dark:border-slate-700'}`}
          >
            Falling Ball (5 m)
          </button>
          <button
            type="button"
            onClick={() => setSys('spring')}
            className={`px-3 py-1.5 rounded-lg border cursor-pointer ${sys === 'spring' ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 dark:border-slate-700'}`}
          >
            Spring Release
          </button>
          <label className="flex items-center gap-1.5 pl-2 cursor-pointer">
            <input type="checkbox" checked={frictionOn} onChange={(e) => setFrictionOn(e.target.checked)} />
            <span>Friction</span>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Motion Progress</span><span>{Math.round(progress * 100)}%</span></div>
          <input type="range" min="0" max="1" step="0.02" value={progress} onChange={(e) => setProgress(Number(e.target.value))} className="w-full" />
        </label>
        {sys === 'spring' && (
          <label className="space-y-1">
            <div className="flex justify-between font-medium"><span>Spring k</span><span>{kSpring} N/m</span></div>
            <input type="range" min="100" max="400" step="20" value={kSpring} onChange={(e) => setKSpring(Number(e.target.value))} className="w-full" />
          </label>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Bar chart */}
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2.5 text-xs">
          <div className="font-semibold text-sm">Energy Breakdown (Total initial = {roundTo(E_total0, 1)} J)</div>
          {[
            { label: 'Kinetic K', val: K, color: 'bg-emerald-500' },
            { label: 'Potential U', val: U, color: 'bg-indigo-500' },
            { label: 'Thermal |W_nc|', val: thermalLoss, color: 'bg-rose-500' },
            { label: 'Total (K+U+Heat)', val: K + U + thermalLoss, color: 'bg-slate-700 dark:bg-slate-300' },
          ].map((b) => (
            <div key={b.label} className="space-y-1">
              <div className="flex justify-between">
                <span>{b.label}</span>
                <span className="font-mono font-semibold">{roundTo(b.val, 1)} J</span>
              </div>
              <div className="h-3 rounded bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div className={`h-full ${b.color}`} style={{ width: `${Math.min(100, (b.val / maxBar) * 100)}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Work = area under F-x */}
        <svg viewBox="0 0 260 150" className="w-full rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <line x1="30" y1="125" x2="240" y2="125" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="30" y1="20" x2="30" y2="125" stroke="#94a3b8" strokeWidth="1.5" />
          {sys === 'spring' ? (
            <>
              <polygon points="30,125 210,125 210,35" fill="rgba(79,70,229,0.22)" stroke="#4f46e5" strokeWidth="2.5" />
              <text x="95" y="102" fill="#4f46e5" fontSize="11" fontWeight="bold">Area = ½kx² = {roundTo(0.5 * kSpring * 0.4 * 0.4, 1)} J</text>
              <text x="36" y="18" fill="#64748b" fontSize="10">Spring F(x) = kx</text>
            </>
          ) : (
            <>
              <rect x="30" y="55" width={180 * progress} height="70" fill="rgba(16,185,129,0.25)" stroke="#059669" strokeWidth="2" />
              <line x1="30" y1="55" x2="210" y2="55" stroke="#059669" strokeWidth="2.5" />
              <text x="45" y="95" fill="#059669" fontSize="11" fontWeight="bold">
                Work = mg·Δh = {roundTo(m * G_STD * h0 * progress, 1)} J
              </text>
              <text x="36" y="18" fill="#64748b" fontSize="10">Constant gravity F = mg</text>
            </>
          )}
        </svg>
      </div>
    </div>
  );
};

/* ---------------- L9: Interactive COM Finder ---------------- */
export const SimL9: React.FC = () => {
  const [masses, setMasses] = useState([
    { id: 1, m: 2, x: 2, y: 3 },
    { id: 2, m: 4, x: 7, y: 5 },
    { id: 3, m: 1, x: 5, y: 8 },
  ]);
  const [nextMass, setNextMass] = useState(3);

  const com = com2D(masses);

  const handleSvgClick = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const gx = Math.round(((e.clientX - rect.left) / rect.width) * 10);
    const gy = Math.round((1 - (e.clientY - rect.top) / rect.height) * 10);
    setMasses((prev) => [
      ...prev.slice(-7),
      { id: Date.now(), m: nextMass, x: Math.max(0, Math.min(10, gx)), y: Math.max(0, Math.min(10, gy)) },
    ]);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">Centre-of-Mass Grid Finder (Click grid to add mass)</h3>
        <div className="flex items-center gap-2 text-xs">
          <label className="flex items-center gap-1.5">
            <span>Next mass (kg):</span>
            <input
              type="number"
              min="1"
              max="20"
              value={nextMass}
              onChange={(e) => setNextMass(Math.max(1, Number(e.target.value)))}
              className="w-14 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2 py-1"
            />
          </label>
          <button
            type="button"
            onClick={() => setMasses([{ id: 1, m: 2, x: 2, y: 5 }, { id: 2, m: 4, x: 8, y: 5 }])}
            className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg
          viewBox="0 0 220 220"
          onPointerDown={handleSvgClick}
          className="w-full max-w-xs mx-auto rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-crosshair"
        >
          {Array.from({ length: 11 }, (_, i) => (
            <React.Fragment key={i}>
              <line x1={10 + i * 20} y1="10" x2={10 + i * 20} y2="210" stroke="#e2e8f0" strokeOpacity="0.4" />
              <line x1="10" y1={10 + i * 20} x2="210" y2={10 + i * 20} stroke="#e2e8f0" strokeOpacity="0.4" />
            </React.Fragment>
          ))}
          {masses.map((item) => (
            <g key={item.id}>
              <circle cx={10 + item.x * 20} cy={210 - item.y * 20} r={5 + Math.min(8, item.m)} fill="#4f46e5" fillOpacity="0.85" />
              <text x={10 + item.x * 20} y={214 - item.y * 20} textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">
                {item.m}
              </text>
            </g>
          ))}
          {/* COM crosshair */}
          <circle cx={10 + com.x * 20} cy={210 - com.y * 20} r="7" fill="none" stroke="#e11d48" strokeWidth="2.5" />
          <line x1={10 + com.x * 20 - 10} y1={210 - com.y * 20} x2={10 + com.x * 20 + 10} y2={210 - com.y * 20} stroke="#e11d48" strokeWidth="2" />
          <line x1={10 + com.x * 20} y1={210 - com.y * 20 - 10} x2={10 + com.x * 20} y2={210 - com.y * 20 + 10} stroke="#e11d48" strokeWidth="2" />
        </svg>

        <div className="space-y-2 text-sm">
          <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-3">
            <div className="font-bold text-rose-700 dark:text-rose-300">
              COM = ({roundTo(com.x, 2)} m, {roundTo(com.y, 2)} m)
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400">Total mass M = {com.totalM} kg</div>
          </div>
          <div className="text-xs text-slate-500 space-y-1 max-h-36 overflow-y-auto">
            {masses.map((item, idx) => (
              <div key={item.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 px-2.5 py-1 rounded">
                <span>#{idx + 1}: {item.m} kg at ({item.x}, {item.y})</span>
                {masses.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setMasses((prev) => prev.filter((p) => p.id !== item.id))}
                    className="text-rose-500 hover:underline cursor-pointer"
                  >
                    remove
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- L10: 1D Collision Lab ---------------- */
export const SimL10: React.FC = () => {
  const [m1, setM1] = useState(2);
  const [m2, setM2] = useState(2);
  const [u1, setU1] = useState(6);
  const [u2, setU2] = useState(0);
  const [e, setE] = useState(1);
  const [t, setT] = useState(0); // 0..2s, collision at t=1s
  const [running, setRunning] = useState(false);

  const res = collision1D(m1, m2, u1, u2, e);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setT((prev) => {
        if (prev >= 2) {
          setRunning(false);
          return 2;
        }
        return prev + 0.03;
      });
    }, 30);
    return () => window.clearInterval(id);
  }, [running]);

  // Compute positions: collide at x = 210 at t = 1
  const scale = 14;
  const x1 = t <= 1 ? 210 - (1 - t) * u1 * scale - 18 : 210 + (t - 1) * res.v1 * scale - 18;
  const x2 = t <= 1 ? 210 - (1 - t) * u2 * scale + 18 : 210 + (t - 1) * res.v2 * scale + 18;

  const specialCase =
    Math.abs(e - 1) < 0.01 && u2 === 0
      ? m1 === m2
        ? 'Special case: Equal masses (m1 = m2) → velocities swap!'
        : m1 >= 5 * m2
        ? 'Special case: Heavy hits light (m1 ≫ m2) → m2 shoots at ~2u1!'
        : m2 >= 5 * m1
        ? 'Special case: Light hits heavy (m1 ≪ m2) → m1 bounces back!'
        : null
      : e === 0
      ? 'Perfectly inelastic (e = 0): bodies stick together (maximum KE lost).'
      : null;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">1D Collision Lab</h3>
        <div className="flex gap-2 text-xs">
          <button
            type="button"
            onClick={() => {
              setT(0);
              setRunning(true);
            }}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-semibold cursor-pointer"
          >
            Collide!
          </button>
          <button
            type="button"
            onClick={() => {
              setM1(2); setM2(2); setU1(6); setU2(0); setE(1); setT(0); setRunning(false);
            }}
            className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer"
          >
            Equal mass
          </button>
          <button
            type="button"
            onClick={() => {
              setM1(10); setM2(1); setU1(5); setU2(0); setE(1); setT(0); setRunning(false);
            }}
            className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer"
          >
            Heavy→Light
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
        <label className="space-y-1">
          <div className="flex justify-between"><span>m1</span><span>{m1} kg</span></div>
          <input type="range" min="1" max="20" value={m1} onChange={(ev) => setM1(Number(ev.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between"><span>m2</span><span>{m2} kg</span></div>
          <input type="range" min="1" max="20" value={m2} onChange={(ev) => setM2(Number(ev.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between"><span>u1</span><span>{u1} m/s</span></div>
          <input type="range" min="-8" max="10" value={u1} onChange={(ev) => setU1(Number(ev.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between"><span>u2</span><span>{u2} m/s</span></div>
          <input type="range" min="-8" max="8" value={u2} onChange={(ev) => setU2(Number(ev.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between"><span>Restitution e</span><span>{e}</span></div>
          <input type="range" min="0" max="1" step="0.1" value={e} onChange={(ev) => setE(Number(ev.target.value))} className="w-full" />
        </label>
      </div>

      <svg viewBox="0 0 420 95" className="w-full rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        <line x1="10" y1="72" x2="410" y2="72" stroke="#94a3b8" strokeWidth="2" />
        <rect x={Math.max(5, Math.min(370, x1))} y="38" width="32" height="34" rx="4" fill="#4f46e5" />
        <text x={Math.max(21, Math.min(386, x1 + 16))} y="59" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">m1</text>
        <rect x={Math.max(5, Math.min(370, x2))} y="38" width="32" height="34" rx="4" fill="#059669" />
        <text x={Math.max(21, Math.min(386, x2 + 16))} y="59" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">m2</text>
      </svg>

      {specialCase && (
        <div className="rounded-lg bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 px-3 py-2 text-xs font-semibold text-indigo-800 dark:text-indigo-200">
          {specialCase}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3">
          <div className="font-semibold">After Collision Speeds</div>
          <div>v1 = <strong>{roundTo(res.v1, 2)} m/s</strong>, v2 = <strong>{roundTo(res.v2, 2)} m/s</strong></div>
        </div>
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3">
          <div className="font-semibold">Total Momentum (Conserved)</div>
          <div>Before: {roundTo(res.pBefore, 2)} | After: {roundTo(res.pAfter, 2)} kg·m/s</div>
        </div>
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3">
          <div className="font-semibold">Kinetic Energy</div>
          <div>Before: {roundTo(res.keBefore, 1)} J → After: {roundTo(res.keAfter, 1)} J (Loss: {roundTo(res.keLoss, 1)} J)</div>
        </div>
      </div>
    </div>
  );
};
