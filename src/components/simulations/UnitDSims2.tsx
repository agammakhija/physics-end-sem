import React, { useEffect, useMemo, useState } from 'react';
import {
  axialStressStrain,
  bulkCompression,
  degToRad,
  materialBeamCheck,
  radToDeg,
  roundTo,
  shearDeformation,
  sliderCrankStroke,
} from '../../utils/physics';

/* ---------------- L20: Slider-Crank Animation (Stroke = 2r) ---------------- */
export const SimL20: React.FC = () => {
  const [r, setR] = useState(50); // mm
  const [L, setL] = useState(150); // mm
  const [thetaDeg, setThetaDeg] = useState(35);
  const [playing, setPlaying] = useState(true);

  const validL = Math.max(r + 20, L);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setThetaDeg((d) => (d + 4) % 360);
    }, 30);
    return () => window.clearInterval(id);
  }, [playing]);

  const th = degToRad(thetaDeg);
  const Bx = r * Math.cos(th);
  const By = r * Math.sin(th);
  const Cx = Bx + Math.sqrt(Math.max(0, validL * validL - By * By));

  const xMin = validL - r;
  const xMax = validL + r;
  const stroke = sliderCrankStroke(r);

  const ox = 85;
  const oy = 90;
  const scale = 0.85;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">Slider-Crank Animation (Stroke = 2r)</h3>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
        >
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Crank radius r</span><span>{r} mm</span></div>
          <input type="range" min="20" max="70" step="5" value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Connecting rod L (&gt; r)</span><span>{validL} mm</span></div>
          <input type="range" min={r + 20} max="220" step="10" value={validL} onChange={(e) => setL(Number(e.target.value))} className="w-full" />
        </label>
      </div>

      <svg viewBox="0 0 380 175" className="w-full rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        {/* Slider track & stroke bounds */}
        <line x1={ox + xMin * scale} y1={oy + 22} x2={ox + xMax * scale} y2={oy + 22} stroke="#059669" strokeWidth="3" />
        <line x1={ox + xMin * scale} y1={oy - 25} x2={ox + xMin * scale} y2={oy + 28} stroke="#94a3b8" strokeDasharray="3,3" />
        <line x1={ox + xMax * scale} y1={oy - 25} x2={ox + xMax * scale} y2={oy + 28} stroke="#94a3b8" strokeDasharray="3,3" />
        <text x={ox + ((xMin + xMax) / 2) * scale} y={oy + 40} textAnchor="middle" fill="#059669" fontSize="11" fontWeight="bold">
          Stroke = 2r = {stroke} mm
        </text>

        {/* Crank circle */}
        <circle cx={ox} cy={oy} r={r * scale} fill="none" stroke="#cbd5e1" strokeDasharray="3,3" />
        {/* Crank */}
        <line x1={ox} y1={oy} x2={ox + Bx * scale} y2={oy - By * scale} stroke="#4f46e5" strokeWidth="4" />
        {/* Connecting rod */}
        <line x1={ox + Bx * scale} y1={oy - By * scale} x2={ox + Cx * scale} y2={oy} stroke="#e11d48" strokeWidth="4" />
        {/* Slider block */}
        <rect x={ox + Cx * scale - 16} y={oy - 12} width="32" height="24" rx="4" fill="#059669" />
        <circle cx={ox} cy={oy} r="5" fill="#0f172a" />
        <circle cx={ox + Bx * scale} cy={oy - By * scale} r="4.5" fill="#4f46e5" />
        <circle cx={ox + Cx * scale} cy={oy} r="4" fill="#fff" />
      </svg>

      <div className="grid grid-cols-3 gap-2 text-xs sm:text-sm">
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
          <div className="text-slate-500">Total Stroke (2r)</div>
          <div className="font-bold text-emerald-600 dark:text-emerald-400">{stroke} mm</div>
        </div>
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
          <div className="text-slate-500">Current Slider x</div>
          <div className="font-bold">{roundTo(Cx, 1)} mm</div>
        </div>
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5">
          <div className="text-slate-500">Limits [L−r, L+r]</div>
          <div className="font-bold">[{xMin}, {xMax}] mm</div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- L21: Path vs Motion vs Function Generation ---------------- */
export const SimL21: React.FC = () => {
  const [task, setTask] = useState<'path' | 'motion' | 'function'>('path');
  const [couplerOffset, setCouplerOffset] = useState(25);
  const [degIdx, setDegIdx] = useState(0);

  // Grashof crank-rocker: r1=100, r2=35, r3=95, r4=75
  const r1 = 100;
  const r2 = 35;
  const r3 = 95;
  const r4 = 75;

  const curvePoints = useMemo(() => {
    const arr: { th2: number; th4: number; Bx: number; By: number; Cx: number; Cy: number; Px: number; Py: number; couplerAng: number }[] = [];
    for (let deg = 0; deg < 360; deg += 4) {
      const th2 = degToRad(deg);
      const Bx = r2 * Math.cos(th2);
      const By = r2 * Math.sin(th2);
      const dx = r1 - Bx;
      const dy = -By;
      const d = Math.hypot(dx, dy);
      const a = (r3 * r3 - r4 * r4 + d * d) / (2 * d);
      const h = Math.sqrt(Math.max(0, r3 * r3 - a * a));
      const px = Bx + (a * dx) / d;
      const py = By + (a * dy) / d;
      const Cx = px - (h * dy) / d;
      const Cy = py + (h * dx) / d;
      const couplerAng = Math.atan2(Cy - By, Cx - Bx);
      // Point P perpendicular to coupler midpoint
      const midX = (Bx + Cx) / 2;
      const midY = (By + Cy) / 2;
      const Px = midX - couplerOffset * Math.sin(couplerAng);
      const Py = midY + couplerOffset * Math.cos(couplerAng);
      const th4 = radToDeg(Math.atan2(Cy, Cx - r1));
      arr.push({ th2: deg, th4, Bx, By, Cx, Cy, Px, Py, couplerAng });
    }
    return arr;
  }, [couplerOffset]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setDegIdx((i) => (i + 1) % curvePoints.length);
    }, 45);
    return () => window.clearInterval(id);
  }, [curvePoints.length]);

  const cur = curvePoints[degIdx];
  const ox = 115;
  const oy = 135;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">Path vs Motion vs Function Generation Explorer</h3>
        <div className="flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden text-xs">
          {(['path', 'motion', 'function'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTask(t)}
              className={`px-3 py-1.5 capitalize cursor-pointer ${task === t ? 'bg-indigo-600 text-white' : 'bg-slate-50 dark:bg-slate-800'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <label className="block space-y-1 text-xs sm:text-sm max-w-xs">
        <div className="flex justify-between font-medium"><span>Coupler point offset</span><span>{couplerOffset} mm</span></div>
        <input type="range" min="-20" max="50" step="5" value={couplerOffset} onChange={(e) => setCouplerOffset(Number(e.target.value))} className="w-full" />
      </label>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 310 210" className="w-full rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          {/* Coupler trace */}
          <polygon
            points={curvePoints.map((p) => `${ox + p.Px},${oy - p.Py}`).join(' ')}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray={task === 'path' ? 'none' : '3,3'}
          />
          {/* Ground, crank, coupler, follower */}
          <line x1={ox} y1={oy} x2={ox + r1} y2={oy} stroke="#64748b" strokeWidth="3" strokeDasharray="5,3" />
          <line x1={ox} y1={oy} x2={ox + cur.Bx} y2={oy - cur.By} stroke="#4f46e5" strokeWidth="3.5" />
          <line x1={ox + cur.Bx} y1={oy - cur.By} x2={ox + cur.Cx} y2={oy - cur.Cy} stroke="#059669" strokeWidth="3.5" />
          <line x1={ox + cur.Cx} y1={oy - cur.Cy} x2={ox + r1} y2={oy} stroke="#e11d48" strokeWidth="3.5" />

          {/* Coupler triangle to point P */}
          <polygon
            points={`${ox + cur.Bx},${oy - cur.By} ${ox + cur.Cx},${oy - cur.Cy} ${ox + cur.Px},${oy - cur.Py}`}
            fill="rgba(16,185,129,0.18)"
            stroke="#059669"
            strokeWidth="1.5"
          />

          {task === 'motion' ? (
            <g transform={`translate(${ox + cur.Px}, ${oy - cur.Py}) rotate(${-radToDeg(cur.couplerAng)})`}>
              <rect x="-14" y="-6" width="28" height="12" fill="#e11d48" rx="2" />
              <line x1="0" y1="0" x2="18" y2="0" stroke="#0f172a" strokeWidth="2" />
            </g>
          ) : (
            <circle cx={ox + cur.Px} cy={oy - cur.Py} r="5" fill="#d97706" />
          )}

          <text x="10" y="18" fill="#64748b" fontSize="10">
            θ2={cur.th2}° → θ4={roundTo(cur.th4, 1)}°
          </text>
        </svg>

        <div className="space-y-2 text-xs sm:text-sm">
          {task === 'path' && (
            <div className="rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3 space-y-1">
              <div className="font-bold text-amber-800 dark:text-amber-300">Path Generation = A Point</div>
              <p>Only the orange curve traced by coupler point P matters. Orientation of the coupler triangle is ignored.</p>
            </div>
          )}
          {task === 'motion' && (
            <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-3 space-y-1">
              <div className="font-bold text-rose-800 dark:text-rose-300">Motion Generation = A Body (Pose)</div>
              <p>The red tray mounted on the coupler has BOTH position AND orientation (current tilt: {roundTo(radToDeg(cur.couplerAng), 1)}°). If carrying drinks, you tune link lengths to keep tilt near 0°.</p>
            </div>
          )}
          {task === 'function' && (
            <div className="rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 p-3 space-y-1">
              <div className="font-bold text-indigo-800 dark:text-indigo-300">Function Generation = A Relationship</div>
              <p>Only input angle θ2 ({cur.th2}°) vs output rocker angle θ4 ({roundTo(cur.th4, 1)}°) matters—the floating coupler path is irrelevant.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------------- L22: Stress-Strain Graph + Axial/Shear/Bulk Calculators ---------------- */
export const SimL22: React.FC = () => {
  const [tab, setTab] = useState<'axial' | 'shear' | 'bulk'>('axial');
  const [F, setF] = useState(200); // N
  const [L0, setL0] = useState(0.5); // m
  const [A_mm2, setA_mm2] = useState(20); // mm^2
  const [E_GPa, setE_GPa] = useState(70); // GPa

  const [tauMPa, setTauMPa] = useState(0.01);
  const [G_MPa, setG_MPa] = useState(0.5);
  const [h_mm, setH_mm] = useState(10);

  const [dpMPa, setDpMPa] = useState(2);
  const [K_GPa, setK_GPa] = useState(2);

  const axial = axialStressStrain(F, L0, A_mm2 * 1e-6, E_GPa * 1e9);
  const shear = shearDeformation(tauMPa * 1e6, G_MPa * 1e6, h_mm / 1000);
  const bulk = bulkCompression(dpMPa * 1e6, K_GPa * 1e9);

  // Stress-strain curve plot: elastic linear up to yield ~250 MPa, then plastic plateau
  const yieldMPa = 250;
  const currentSigmaMPa = axial.sigma / 1e6;
  const pastElastic = currentSigmaMPa > yieldMPa;
  const plotX = Math.min(240, 30 + (Math.min(currentSigmaMPa, 350) / 350) * 180);
  const plotY = Math.max(25, 130 - (Math.min(currentSigmaMPa, 320) / 320) * 100);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">Stress–Strain Curve &amp; Elastic Moduli Calculators</h3>
        <div className="flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden text-xs">
          {(['axial', 'shear', 'bulk'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-3 py-1.5 capitalize cursor-pointer ${tab === t ? 'bg-indigo-600 text-white' : 'bg-slate-50 dark:bg-slate-800'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'axial' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <label className="space-y-1">
              <div className="flex justify-between font-medium"><span>Force F</span><span>{F} N</span></div>
              <input type="range" min="100" max="8000" step="100" value={F} onChange={(e) => setF(Number(e.target.value))} className="w-full" />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-medium"><span>Length L0</span><span>{L0} m</span></div>
              <input type="range" min="0.2" max="2.0" step="0.1" value={L0} onChange={(e) => setL0(Number(e.target.value))} className="w-full" />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-medium"><span>Area A</span><span>{A_mm2} mm²</span></div>
              <input type="range" min="10" max="200" step="10" value={A_mm2} onChange={(e) => setA_mm2(Number(e.target.value))} className="w-full" />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-medium"><span>Young's E</span><span>{E_GPa} GPa</span></div>
              <input type="range" min="3" max="210" step="1" value={E_GPa} onChange={(e) => setE_GPa(Number(e.target.value))} className="w-full" />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <svg viewBox="0 0 270 155" className="w-full rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <line x1="30" y1="130" x2="250" y2="130" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="30" y1="20" x2="30" y2="130" stroke="#94a3b8" strokeWidth="1.5" />
              {/* Linear elastic + plastic curve */}
              <path d="M 30 130 L 145 50 Q 185 32 230 48" fill="none" stroke="#4f46e5" strokeWidth="2.5" />
              {/* Elastic limit marker */}
              <circle cx="145" cy="50" r="4" fill="#f59e0b" />
              <text x="108" y="34" fill="#d97706" fontSize="9.5" fontWeight="bold">Elastic limit ({yieldMPa} MPa)</text>
              <circle cx={plotX} cy={plotY} r="5" fill={pastElastic ? '#e11d48' : '#059669'} />
              <text x="36" y="16" fill="#64748b" fontSize="10">Stress σ vs Strain ε</text>
            </svg>

            <div className="space-y-1.5 text-xs sm:text-sm">
              <div>Stress σ = F/A: <strong>{roundTo(currentSigmaMPa, 2)} MPa</strong></div>
              <div>Strain ε = σ/E: <strong>{(axial.epsilon * 100).toExponential(2)} %</strong></div>
              <div className="text-indigo-600 dark:text-indigo-400 font-bold">
                Extension ΔL = FL0/(AE): {roundTo(axial.deltaL * 1000, 4)} mm
              </div>
              <div>Component stiffness k = EA/L0: <strong>{roundTo(axial.stiffnessK / 1e6, 2)} MN/m</strong></div>
              {pastElastic && (
                <div className="px-2.5 py-1 rounded bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-200 font-semibold">
                  Past elastic limit! Permanent plastic deformation occurs; Hooke’s law fails.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'shear' && (
        <div className="space-y-3 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="space-y-1">
              <div className="flex justify-between font-medium"><span>Shear stress τ</span><span>{tauMPa} MPa</span></div>
              <input type="range" min="0.005" max="0.1" step="0.005" value={tauMPa} onChange={(e) => setTauMPa(Number(e.target.value))} className="w-full" />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-medium"><span>Shear modulus G</span><span>{G_MPa} MPa</span></div>
              <input type="range" min="0.2" max="5" step="0.1" value={G_MPa} onChange={(e) => setG_MPa(Number(e.target.value))} className="w-full" />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-medium"><span>Pad thickness h</span><span>{h_mm} mm</span></div>
              <input type="range" min="5" max="50" step="1" value={h_mm} onChange={(e) => setH_mm(Number(e.target.value))} className="w-full" />
            </label>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3 space-y-1">
            <div>Shear strain γ = τ/G = <strong>{roundTo(shear.gamma, 4)} rad</strong></div>
            <div>Sideways shift Δx = γh = <strong>{roundTo(shear.deltaX * 1000, 3)} mm</strong></div>
          </div>
        </div>
      )}

      {tab === 'bulk' && (
        <div className="space-y-3 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <div className="flex justify-between font-medium"><span>Pressure rise Δp</span><span>{dpMPa} MPa</span></div>
              <input type="range" min="0.5" max="20" step="0.5" value={dpMPa} onChange={(e) => setDpMPa(Number(e.target.value))} className="w-full" />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-medium"><span>Bulk modulus K</span><span>{K_GPa} GPa</span></div>
              <input type="range" min="0.5" max="10" step="0.5" value={K_GPa} onChange={(e) => setK_GPa(Number(e.target.value))} className="w-full" />
            </label>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3 space-y-1">
            <div>Volumetric strain ΔV/V0 = −Δp/K = <strong>{roundTo(bulk, 5)}</strong></div>
            <div>Volume change: <strong>{roundTo(bulk * 100, 3)}%</strong> (decreases as pressure rises)</div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------- L23: Material Selection Screener ---------------- */
export const SimL23: React.FC = () => {
  const [F, setF] = useState(500); // N
  const [L_mm, setL_mm] = useState(300); // mm
  const [A_mm2, setA_mm2] = useState(200); // mm^2
  const [maxMass, setMaxMass] = useState(0.200); // kg
  const [maxDelta, setMaxDelta] = useState(0.050); // mm

  const materials = [
    { name: '6061-T6 Aluminium', rho: 2700, E_GPa: 70 },
    { name: 'S235 Steel', rho: 7850, E_GPa: 210 },
    { name: 'PA6 Nylon', rho: 1140, E_GPa: 3.3 },
  ];

  const rows = materials.map((mat) => {
    const res = materialBeamCheck(mat.rho, mat.E_GPa * 1e9, F, L_mm / 1000, A_mm2 * 1e-6);
    const deltaMm = res.delta * 1000;
    const passMass = res.mass <= maxMass + 1e-9;
    const passDelta = deltaMm <= maxDelta + 1e-9;
    const status = passMass && passDelta ? 'Keep' : !passMass && !passDelta ? 'Fails both' : !passMass ? 'Fails mass' : 'Fails stiffness';
    return { ...mat, mass: res.mass, deltaMm, passMass, passDelta, status };
  });

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">Material Selection Screener (Case Study Simulator)</h3>
        <button
          type="button"
          onClick={() => { setF(500); setL_mm(300); setA_mm2(200); setMaxMass(0.200); setMaxDelta(0.050); }}
          className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs cursor-pointer"
        >
          Reset Case Study
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Load F</span><span>{F} N</span></div>
          <input type="range" min="100" max="1500" step="50" value={F} onChange={(e) => setF(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Length L</span><span>{L_mm} mm</span></div>
          <input type="range" min="100" max="600" step="20" value={L_mm} onChange={(e) => setL_mm(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Area A</span><span>{A_mm2} mm²</span></div>
          <input type="range" min="50" max="400" step="25" value={A_mm2} onChange={(e) => setA_mm2(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Max mass</span><span>{maxMass} kg</span></div>
          <input type="range" min="0.05" max="0.6" step="0.05" value={maxMass} onChange={(e) => setMaxMass(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Max δ</span><span>{maxDelta} mm</span></div>
          <input type="range" min="0.01" max="0.25" step="0.01" value={maxDelta} onChange={(e) => setMaxDelta(Number(e.target.value))} className="w-full" />
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
          <thead className="bg-slate-50 dark:bg-slate-800/70">
            <tr>
              <th className="px-3 py-2">Material</th>
              <th className="px-3 py-2">ρ (kg/m³)</th>
              <th className="px-3 py-2">E (GPa)</th>
              <th className="px-3 py-2">Mass (kg)</th>
              <th className="px-3 py-2">δ (mm)</th>
              <th className="px-3 py-2">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {rows.map((r) => (
              <tr key={r.name}>
                <td className="px-3 py-2 font-medium">{r.name}</td>
                <td className="px-3 py-2">{r.rho}</td>
                <td className="px-3 py-2">{r.E_GPa}</td>
                <td className={`px-3 py-2 font-mono ${r.passMass ? '' : 'text-rose-600 font-bold'}`}>{roundTo(r.mass, 4)}</td>
                <td className={`px-3 py-2 font-mono ${r.passDelta ? '' : 'text-rose-600 font-bold'}`}>{roundTo(r.deltaMm, 4)}</td>
                <td className="px-3 py-2">
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      r.status === 'Keep'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                        : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ---------------- L27: Trammel of Archimedes (Ellipse) & Mechanism vs Manipulator ---------------- */
export const SimL27: React.FC = () => {
  const [angleDeg, setAngleDeg] = useState(35);
  const [playing, setPlaying] = useState(true);
  const a = 75;
  const b = 40;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setAngleDeg((d) => (d + 3) % 360);
    }, 35);
    return () => window.clearInterval(id);
  }, [playing]);

  const th = degToRad(angleDeg);
  // Slider A on y-axis (0, (a-b)sin), Slider B on x-axis ((a-b)cos, 0)
  // Actually for bar of length L_bar = a+b with P at distance b from y-slider and a from x-slider?
  // Standard trammel: slider X at (d*cos(th), 0), slider Y at (0, d*sin(th)) where d = a - b?
  // With slider X at (-(a-b)*cos(th), 0) and slider Y at (0, -(a-b)*sin(th)), wait: distance between them = |a-b|.
  // Better: put slider X at ((a+b)*cos(th), 0) and slider Y at (0, (a+b)*sin(th))? Wait:
  // If slider1 = (L*cos(th), 0) and slider2 = (0, L*sin(th)), distance between them is L!
  // Wait: then a point P at fraction alpha along bar from slider1 to slider2 has:
  // x = (1-alpha)*L*cos(th), y = alpha*L*sin(th) -> exact ellipse with semi-axes (1-alpha)L and alpha*L!
  // Let's extend past slider2 or pick alpha = 0.35 so a = 0.65L, b = 0.35L!
  const Lbar = a + b;
  const x1 = Lbar * Math.cos(th);
  const y2 = Lbar * Math.sin(th);
  const alpha = b / Lbar;
  const px = (1 - alpha) * x1; // = a * cos(th)
  const py = alpha * y2; // = b * sin(th)

  const ellipsePts: string[] = [];
  for (let d = 0; d <= 360; d += 10) {
    const r = degToRad(d);
    ellipsePts.push(`${160 + a * Math.cos(r)},${105 - b * Math.sin(r)}`);
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">Trammel of Archimedes (RRPP Double-Slider Ellipse Tracer)</h3>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
        >
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <svg viewBox="0 0 320 210" className="w-full max-w-md mx-auto rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        {/* Guides */}
        <line x1="25" y1="105" x2="295" y2="105" stroke="#94a3b8" strokeWidth="3" />
        <line x1="160" y1="15" x2="160" y2="195" stroke="#94a3b8" strokeWidth="3" />
        {/* Traced ellipse */}
        <polygon points={ellipsePts.join(' ')} fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4,3" />
        {/* Coupler bar */}
        <line x1={160 + x1} y1="105" x2="160" y2={105 - y2} stroke="#4f46e5" strokeWidth="4" />
        {/* Sliders */}
        <rect x={160 + x1 - 9} y="98" width="18" height="14" rx="2" fill="#059669" />
        <rect x="153" y={105 - y2 - 9} width="14" height="18" rx="2" fill="#059669" />
        {/* Tracer point P */}
        <circle cx={160 + px} cy={105 - py} r="5.5" fill="#e11d48" />
        <text x="10" y="18" fill="#64748b" fontSize="10">Green = 2 perpendicular sliders (P); Red = ellipse tracer</text>
      </svg>
    </div>
  );
};
