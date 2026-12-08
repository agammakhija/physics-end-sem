import React, { useEffect, useState } from 'react';
import { MoiShape, computeMOI, roundTo } from '../../utils/physics';

export const SimL11_12: React.FC = () => {
  const [shape, setShape] = useState<MoiShape>('disc');
  const [axisType, setAxisType] = useState<'central' | 'diameter' | 'transverse'>('central');
  const [mass, setMass] = useState(2);
  const [radius, setRadius] = useState(0.5);
  const [length, setLength] = useState(1.0);
  const [offsetD, setOffsetD] = useState(0);
  const [torque, setTorque] = useState(2.0);
  const [angle, setAngle] = useState(0);
  const [omega, setOmega] = useState(1.5);
  const [spinning, setSpinning] = useState(true);

  const moi = computeMOI(shape, mass, radius, length, axisType, offsetD);
  const alpha = moi.IParallel > 0 ? torque / moi.IParallel : 0;

  useEffect(() => {
    if (!spinning) return;
    const id = window.setInterval(() => {
      setOmega((w) => {
        const nextW = Math.min(18, Math.max(-18, w + alpha * 0.03));
        setAngle((a) => (a + nextW * 3) % 360);
        return nextW;
      });
    }, 30);
    return () => window.clearInterval(id);
  }, [spinning, alpha]);

  const shapeLabel =
    shape === 'ring'
      ? 'Thin Ring'
      : shape === 'disc'
      ? 'Uniform Disc'
      : shape === 'cylinder'
      ? 'Solid Cylinder'
      : 'Thin Rod';

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-sm sm:text-base">
          Rotating Disc (τ = Iα) &amp; Parallel-Axis MOI Calculator
        </h3>
        <div className="flex gap-2 text-xs">
          <button
            type="button"
            onClick={() => setSpinning((s) => !s)}
            className="px-3 py-1 rounded-lg bg-indigo-600 text-white font-semibold cursor-pointer"
          >
            {spinning ? 'Pause' : 'Spin'}
          </button>
          <button
            type="button"
            onClick={() => setOmega(0)}
            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer"
          >
            Stop ω=0
          </button>
        </div>
      </div>

      {/* Shape & Axis selectors */}
      <div className="flex flex-wrap gap-2 text-xs">
        {(['disc', 'ring', 'rod', 'cylinder'] as MoiShape[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setShape(s);
              if (s === 'cylinder') setAxisType('transverse');
              else if (s === 'rod') setAxisType('central');
              else setAxisType('central');
            }}
            className={`px-3 py-1.5 rounded-lg border font-medium capitalize cursor-pointer ${
              shape === s ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            {s}
          </button>
        ))}

        {(shape === 'ring' || shape === 'disc') && (
          <select
            value={axisType}
            onChange={(e) => setAxisType(e.target.value as 'central' | 'diameter')}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1"
          >
            <option value="central">Central (⊥ to plane)</option>
            <option value="diameter">Diameter axis</option>
          </select>
        )}

        {shape === 'cylinder' && (
          <select
            value={axisType}
            onChange={(e) => setAxisType(e.target.value as 'central' | 'transverse')}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1"
          >
            <option value="central">Long central axis (½MR²)</option>
            <option value="transverse">Transverse COM axis</option>
          </select>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs sm:text-sm">
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Mass M</span><span>{mass} kg</span></div>
          <input type="range" min="1" max="10" step="0.5" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="w-full" />
        </label>
        {shape !== 'rod' && (
          <label className="space-y-1">
            <div className="flex justify-between font-medium"><span>Radius R</span><span>{radius} m</span></div>
            <input type="range" min="0.2" max="1.2" step="0.05" value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-full" />
          </label>
        )}
        {(shape === 'rod' || shape === 'cylinder') && (
          <label className="space-y-1">
            <div className="flex justify-between font-medium"><span>Length L</span><span>{length} m</span></div>
            <input type="range" min="0.4" max="2.0" step="0.1" value={length} onChange={(e) => setLength(Number(e.target.value))} className="w-full" />
          </label>
        )}
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Axis shift d</span><span>{offsetD} m</span></div>
          <input type="range" min="0" max="1.0" step="0.05" value={offsetD} onChange={(e) => setOffsetD(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-medium"><span>Torque τ</span><span>{torque} N·m</span></div>
          <input type="range" min="-5" max="5" step="0.5" value={torque} onChange={(e) => setTorque(Number(e.target.value))} className="w-full" />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 260 190" className="w-full max-w-xs mx-auto rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          {/* Pivot at (130, 95), body COM offset by d */}
          {(() => {
            const pivotX = 130;
            const pivotY = 95;
            const dPx = offsetD * 50;
            const rPx = radius * 60;
            return (
              <g transform={`rotate(${angle}, ${pivotX}, ${pivotY})`}>
                {shape === 'rod' ? (
                  <rect
                    x={pivotX - length * 45 + dPx}
                    y={pivotY - 7}
                    width={length * 90}
                    height="14"
                    rx="4"
                    fill="#4f46e5"
                    fillOpacity="0.8"
                  />
                ) : (
                  <circle
                    cx={pivotX + dPx}
                    cy={pivotY}
                    r={rPx}
                    fill={shape === 'ring' ? 'none' : '#4f46e5'}
                    fillOpacity="0.25"
                    stroke="#4f46e5"
                    strokeWidth={shape === 'ring' ? '8' : '3'}
                  />
                )}
                {/* Spoke line showing rotation */}
                <line x1={pivotX + dPx} y1={pivotY} x2={pivotX + dPx + 35} y2={pivotY} stroke="#059669" strokeWidth="2.5" />
                {/* COM dot */}
                <circle cx={pivotX + dPx} cy={pivotY} r="4" fill="#059669" />
              </g>
            );
          })()}
          {/* Fixed rotation axis */}
          <circle cx="130" cy="95" r="5" fill="#e11d48" />
          <text x="10" y="18" fill="#e11d48" fontSize="10" fontWeight="bold">Red = Rotation axis (offset d = {offsetD} m)</text>
          <text x="10" y="32" fill="#059669" fontSize="10">Green = Body COM</text>
        </svg>

        <div className="space-y-2 text-xs sm:text-sm">
          <div className="font-semibold text-base">{shapeLabel} ({axisType})</div>
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3 space-y-1">
            <div>I<sub>cm</sub> = <strong>{roundTo(moi.Icm, 4)} kg·m²</strong></div>
            <div>Parallel-axis term Md² = <strong>{roundTo(moi.addedMd2, 4)} kg·m²</strong></div>
            <div className="text-indigo-600 dark:text-indigo-400 font-bold">
              Total I = I<sub>cm</sub> + Md² = {roundTo(moi.IParallel, 4)} kg·m²
            </div>
          </div>
          <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-3 space-y-1">
            <div>Angular acceleration α = τ / I = <strong>{roundTo(alpha, 2)} rad/s²</strong></div>
            <div>Current speed ω = <strong>{roundTo(omega, 2)} rad/s</strong></div>
            <div>Rotational KE ½Iω² = <strong>{roundTo(0.5 * moi.IParallel * omega * omega, 2)} J</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};
