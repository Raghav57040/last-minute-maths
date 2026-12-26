import { useMemo, useState } from 'react';
import { MathFormula } from '../components/MathText.jsx';

const LAB_TABS = [
  { id: 'quadratic', label: 'Quadratic Grapher' },
  { id: 'trig', label: 'Trig Explorer & Table' },
  { id: 'ap', label: 'AP Sequence & Sum' },
  { id: 'solids', label: 'Solids Calculator' },
];

const QUAD_W = 540;
const QUAD_H = 360;
const QUAD_X_MIN = -8;
const QUAD_X_MAX = 8;
const QUAD_Y_MIN = -10;
const QUAD_Y_MAX = 10;

/* 1. Quadratic Parabola & Discriminant Visualizer */
function QuadraticLab() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);

  const disc = b * b - 4 * a * c;
  const vx = a !== 0 ? -b / (2 * a) : 0;
  const vy = a * vx * vx + b * vx + c;

  const roots = useMemo(() => {
    if (a === 0) return b !== 0 ? [-c / b] : [];
    if (disc < 0) return [];
    if (disc === 0) return [-b / (2 * a)];
    const r = Math.sqrt(disc);
    return [(-b - r) / (2 * a), (-b + r) / (2 * a)].sort((x, y) => x - y);
  }, [a, b, c, disc]);

  const W = QUAD_W;
  const H = QUAD_H;
  const xMin = QUAD_X_MIN;
  const xMax = QUAD_X_MAX;
  const yMin = QUAD_Y_MIN;
  const yMax = QUAD_Y_MAX;
  const sx = (x) => ((x - xMin) / (xMax - xMin)) * W;
  const sy = (y) => H - ((y - yMin) / (yMax - yMin)) * H;

  const pathD = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 160; i += 1) {
      const x = QUAD_X_MIN + (i / 160) * (QUAD_X_MAX - QUAD_X_MIN);
      const y = a * x * x + b * x + c;
      if (y > QUAD_Y_MAX + 20 || y < QUAD_Y_MIN - 20) continue;
      const px = ((x - QUAD_X_MIN) / (QUAD_X_MAX - QUAD_X_MIN)) * QUAD_W;
      const py = QUAD_H - ((y - QUAD_Y_MIN) / (QUAD_Y_MAX - QUAD_Y_MIN)) * QUAD_H;
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [a, b, c]);

  const nature =
    a === 0
      ? 'Linear (a = 0)'
      : disc > 0
      ? '2 Distinct Real Roots'
      : disc === 0
      ? '2 Equal Real Roots'
      : 'No Real Roots';

  const eqTex = `y = ${a === 1 ? '' : a === -1 ? '-' : a}x^2 ${b >= 0 ? '+' : '-'} ${Math.abs(b)}x ${c >= 0 ? '+' : '-'} ${Math.abs(c)}`;

  return (
    <div className="lab-layout">
      <div className="surface-card lab-panel">
        <div>
          <div className="eyebrow">Equation</div>
          <div className="math-block-wrap" style={{ marginTop: '0.45rem' }}>
            <MathFormula tex={eqTex} display />
          </div>
        </div>

        <div className="slider-control">
          <div className="slider-header">
            <span style={{ fontWeight: 600 }}>Leading coeff (a)</span>
            <span className="mono">{a}</span>
          </div>
          <input className="range-slider" type="range" min="-3" max="3" step="0.5" value={a} onChange={(e) => setA(parseFloat(e.target.value))} />
        </div>

        <div className="slider-control">
          <div className="slider-header">
            <span style={{ fontWeight: 600 }}>Linear coeff (b)</span>
            <span className="mono">{b}</span>
          </div>
          <input className="range-slider" type="range" min="-8" max="8" step="0.5" value={b} onChange={(e) => setB(parseFloat(e.target.value))} />
        </div>

        <div className="slider-control">
          <div className="slider-header">
            <span style={{ fontWeight: 600 }}>Constant (c)</span>
            <span className="mono">{c}</span>
          </div>
          <input className="range-slider" type="range" min="-8" max="8" step="0.5" value={c} onChange={(e) => setC(parseFloat(e.target.value))} />
        </div>

        <div className="chip-row">
          <button className="filter-chip" onClick={() => { setA(1); setB(-2); setC(-3); }}>D &gt; 0</button>
          <button className="filter-chip" onClick={() => { setA(1); setB(-4); setC(4); }}>D = 0</button>
          <button className="filter-chip" onClick={() => { setA(1); setB(0); setC(2); }}>D &lt; 0</button>
        </div>
      </div>

      <div className="surface-card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h3>Parabola &amp; Real Roots</h3>
          <span className={`tag ${disc > 0 ? 'tag-teal' : disc === 0 ? 'tag-ochre' : 'tag-crimson'}`}>
            {nature}
          </span>
        </div>

        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', borderRadius: '10px', background: '#faf8f4', border: '1px solid var(--border-light)' }}>
          {/* Grid lines */}
          {Array.from({ length: 17 }, (_, i) => xMin + i).map((gx) => (
            <line key={`gx-${gx}`} x1={sx(gx)} y1={0} x2={sx(gx)} y2={H} stroke="rgba(24,32,38,0.06)" strokeWidth={1} />
          ))}
          {Array.from({ length: 21 }, (_, i) => yMin + i).map((gy) => (
            <line key={`gy-${gy}`} x1={0} y1={sy(gy)} x2={W} y2={sy(gy)} stroke="rgba(24,32,38,0.06)" strokeWidth={1} />
          ))}
          {/* Axes */}
          <line x1={0} y1={sy(0)} x2={W} y2={sy(0)} stroke="rgba(24,32,38,0.45)" strokeWidth={1.4} />
          <line x1={sx(0)} y1={0} x2={sx(0)} y2={H} stroke="rgba(24,32,38,0.45)" strokeWidth={1.4} />
          {/* Axis of symmetry */}
          {a !== 0 && (
            <line x1={sx(vx)} y1={0} x2={sx(vx)} y2={H} stroke="#c86d25" strokeWidth={1.2} strokeDasharray="5 5" opacity={0.75} />
          )}
          {/* Curve */}
          <path d={pathD} fill="none" stroke="#0f5c5c" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
          {/* Vertex */}
          {a !== 0 && vy >= yMin && vy <= yMax && (
            <circle cx={sx(vx)} cy={sy(vy)} r={5.5} fill="#c86d25" stroke="#fff" strokeWidth={2} />
          )}
          {/* Roots */}
          {roots.map((r, i) => (
            <g key={i}>
              <circle cx={sx(r)} cy={sy(0)} r={6} fill="#0f5c5c" stroke="#fff" strokeWidth={2} />
              <text
                x={sx(r)}
                y={a >= 0 ? sy(0) - 12 : sy(0) + 20}
                textAnchor="middle"
                fontSize="11.5"
                fontFamily="JetBrains Mono, monospace"
                fill="#182026"
                fontWeight="700"
                style={{ paintOrder: 'stroke', stroke: '#faf8f4', strokeWidth: 4, strokeLinejoin: 'round' }}
              >
                {r.toFixed(2)}
              </text>
            </g>
          ))}
        </svg>

        <div className="lab-readouts">
          <div className="readout-box">
            <div className="readout-label">Discriminant (D)</div>
            <div className="readout-value">{disc.toFixed(2)}</div>
          </div>
          <div className="readout-box">
            <div className="readout-label">Vertex</div>
            <div className="readout-value">({vx.toFixed(2)}, {vy.toFixed(2)})</div>
          </div>
          <div className="readout-box">
            <div className="readout-label">Zeroes / Roots</div>
            <div className="readout-value">
              {roots.length === 0 ? 'None (real)' : roots.map((r) => r.toFixed(2)).join(', ')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. Trigonometry Right Triangle & Standard Table */
function TrigLab() {
  const [angle, setAngle] = useState(30);
  const rad = (angle * Math.PI) / 180;
  const sinV = Math.sin(rad);
  const cosV = Math.cos(rad);
  const tanV = angle === 90 ? null : Math.tan(rad);

  const bx = 70;
  const by = 250;
  const hyp = 220;
  const cx = bx + hyp * cosV;
  const cy = by;
  const ax = cx;
  const ay = by - hyp * sinV;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="lab-layout">
        <div className="surface-card lab-panel">
          <div>
            <div className="eyebrow">Acute Angle</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 600, marginTop: '0.2rem' }}>
              θ = {angle}°
            </div>
          </div>

          <div className="slider-control">
            <input className="range-slider" type="range" min="0" max="90" step="1" value={angle} onChange={(e) => setAngle(parseInt(e.target.value, 10))} />
          </div>

          <div className="chip-row">
            {[0, 30, 45, 60, 90].map((preset) => (
              <button
                key={preset}
                className={`filter-chip ${angle === preset ? 'active-teal' : ''}`}
                onClick={() => setAngle(preset)}
              >
                {preset}°
              </button>
            ))}
          </div>

          <div className="lab-readouts" style={{ marginTop: 0, gridTemplateColumns: '1fr 1fr' }}>
            <div className="readout-box">
              <div className="readout-label">sin θ</div>
              <div className="readout-value">{sinV.toFixed(3)}</div>
            </div>
            <div className="readout-box">
              <div className="readout-label">cos θ</div>
              <div className="readout-value">{cosV.toFixed(3)}</div>
            </div>
            <div className="readout-box">
              <div className="readout-label">tan θ</div>
              <div className="readout-value">{tanV === null ? 'Not def.' : tanV.toFixed(3)}</div>
            </div>
            <div className="readout-box">
              <div className="readout-label">sin² + cos²</div>
              <div className="readout-value">{(sinV * sinV + cosV * cosV).toFixed(2)}</div>
            </div>
          </div>
        </div>

        <div className="surface-card" style={{ padding: '1.25rem' }}>
          <h3 style={{ marginBottom: '0.75rem' }}>Live Right Triangle (Unit Hypotenuse = 1)</h3>
          <svg viewBox="0 0 380 290" style={{ width: '100%', maxHeight: '300px', borderRadius: '10px', background: '#faf8f4', border: '1px solid var(--border-light)' }}>
            {/* Base */}
            <line x1={bx} y1={by} x2={cx} y2={cy} stroke="#2b5b84" strokeWidth={3} />
            {/* Height */}
            <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#c86d25" strokeWidth={3} />
            {/* Hypotenuse */}
            <line x1={bx} y1={by} x2={ax} y2={ay} stroke="#0f5c5c" strokeWidth={3} />
            {/* Right angle square */}
            {angle > 4 && angle < 86 && (
              <rect x={cx - 12} y={cy - 12} width={12} height={12} fill="none" stroke="#4a5966" strokeWidth={1.3} />
            )}
            {/* Vertices */}
            <circle cx={bx} cy={by} r={4.5} fill="#182026" />
            <circle cx={cx} cy={cy} r={4.5} fill="#182026" />
            <circle cx={ax} cy={ay} r={4.5} fill="#182026" />
            {/* Labels */}
            <text x={bx - 16} y={by + 5} fontSize="12" fontWeight="700" fill="#182026">θ</text>
            <text x={(bx + cx) / 2} y={by + 20} textAnchor="middle" fontSize="11.5" fontFamily="JetBrains Mono, monospace" fill="#2b5b84" fontWeight="600">
              B = {cosV.toFixed(2)}
            </text>
            <text x={cx + 10} y={(cy + ay) / 2 + 4} fontSize="11.5" fontFamily="JetBrains Mono, monospace" fill="#c86d25" fontWeight="600">
              P = {sinV.toFixed(2)}
            </text>
            <text x={(bx + ax) / 2 - 14} y={(by + ay) / 2 - 10} fontSize="11.5" fontFamily="JetBrains Mono, monospace" fill="#0f5c5c" fontWeight="600">
              H = 1
            </text>
          </svg>
        </div>
      </div>

      {/* Exact Values Table */}
      <div className="surface-card" style={{ padding: '1.35rem', overflowX: 'auto' }}>
        <h3 style={{ marginBottom: '0.85rem' }}>CBSE Standard Angles — Exact Surd Reference Table</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Ratio</th>
              <th>0°</th>
              <th>30°</th>
              <th>45°</th>
              <th>60°</th>
              <th>90°</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>sin θ</td>
              <td><MathFormula tex="0" /></td>
              <td><MathFormula tex="\frac{1}{2}" /></td>
              <td><MathFormula tex="\frac{1}{\sqrt{2}}" /></td>
              <td><MathFormula tex="\frac{\sqrt{3}}{2}" /></td>
              <td><MathFormula tex="1" /></td>
            </tr>
            <tr>
              <td>cos θ</td>
              <td><MathFormula tex="1" /></td>
              <td><MathFormula tex="\frac{\sqrt{3}}{2}" /></td>
              <td><MathFormula tex="\frac{1}{\sqrt{2}}" /></td>
              <td><MathFormula tex="\frac{1}{2}" /></td>
              <td><MathFormula tex="0" /></td>
            </tr>
            <tr>
              <td>tan θ</td>
              <td><MathFormula tex="0" /></td>
              <td><MathFormula tex="\frac{1}{\sqrt{3}}" /></td>
              <td><MathFormula tex="1" /></td>
              <td><MathFormula tex="\sqrt{3}" /></td>
              <td>Not def.</td>
            </tr>
            <tr>
              <td>csc θ</td>
              <td>Not def.</td>
              <td><MathFormula tex="2" /></td>
              <td><MathFormula tex="\sqrt{2}" /></td>
              <td><MathFormula tex="\frac{2}{\sqrt{3}}" /></td>
              <td><MathFormula tex="1" /></td>
            </tr>
            <tr>
              <td>sec θ</td>
              <td><MathFormula tex="1" /></td>
              <td><MathFormula tex="\frac{2}{\sqrt{3}}" /></td>
              <td><MathFormula tex="\sqrt{2}" /></td>
              <td><MathFormula tex="2" /></td>
              <td>Not def.</td>
            </tr>
            <tr>
              <td>cot θ</td>
              <td>Not def.</td>
              <td><MathFormula tex="\sqrt{3}" /></td>
              <td><MathFormula tex="1" /></td>
              <td><MathFormula tex="\frac{1}{\sqrt{3}}" /></td>
              <td><MathFormula tex="0" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* 3. AP Sequence & Sum Visualizer */
function APLab() {
  const [a, setA] = useState(2);
  const [d, setD] = useState(3);
  const [n, setN] = useState(10);

  const terms = Array.from({ length: n }, (_, i) => a + i * d);
  const an = a + (n - 1) * d;
  const sn = (n / 2) * (2 * a + (n - 1) * d);
  const maxAbs = Math.max(10, ...terms.map((t) => Math.abs(t)));

  const W = 540;
  const H = 260;
  const zeroY = H / 2 + 20;
  const barW = Math.max(12, Math.min(34, (W - 60) / n - 6));

  return (
    <div className="lab-layout">
      <div className="surface-card lab-panel">
        <div className="slider-control">
          <div className="slider-header">
            <span style={{ fontWeight: 600 }}>First term (a)</span>
            <span className="mono">{a}</span>
          </div>
          <input className="range-slider" type="range" min="-15" max="20" step="1" value={a} onChange={(e) => setA(parseInt(e.target.value, 10))} />
        </div>

        <div className="slider-control">
          <div className="slider-header">
            <span style={{ fontWeight: 600 }}>Common difference (d)</span>
            <span className="mono">{d}</span>
          </div>
          <input className="range-slider" type="range" min="-6" max="8" step="1" value={d} onChange={(e) => setD(parseInt(e.target.value, 10))} />
        </div>

        <div className="slider-control">
          <div className="slider-header">
            <span style={{ fontWeight: 600 }}>Number of terms (n)</span>
            <span className="mono">{n}</span>
          </div>
          <input className="range-slider" type="range" min="3" max="16" step="1" value={n} onChange={(e) => setN(parseInt(e.target.value, 10))} />
        </div>

        <div className="lab-readouts" style={{ marginTop: 0, gridTemplateColumns: '1fr 1fr' }}>
          <div className="readout-box">
            <div className="readout-label">aₙ (last term)</div>
            <div className="readout-value">{an}</div>
          </div>
          <div className="readout-box">
            <div className="readout-label">Sₙ (sum)</div>
            <div className="readout-value">{sn}</div>
          </div>
        </div>
      </div>

      <div className="surface-card" style={{ padding: '1.25rem' }}>
        <h3 style={{ marginBottom: '0.75rem' }}>Arithmetic Progression Bars</h3>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', borderRadius: '10px', background: '#faf8f4', border: '1px solid var(--border-light)' }}>
          <line x1={20} y1={zeroY} x2={W - 20} y2={zeroY} stroke="rgba(24,32,38,0.35)" strokeWidth={1.2} />
          {terms.map((val, i) => {
            const x = 32 + i * ((W - 64) / n);
            const h = (Math.abs(val) / maxAbs) * 100;
            const y = val >= 0 ? zeroY - h : zeroY;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={Math.max(2, h)}
                  rx={4}
                  fill={val >= 0 ? '#0f5c5c' : '#c86d25'}
                  opacity={0.88}
                />
                <text x={x + barW / 2} y={val >= 0 ? y - 6 : y + h + 13} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#182026">
                  {val}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="text-secondary" style={{ fontSize: '0.84rem', marginTop: '0.75rem' }}>
          Sequence: <span className="mono">{terms.join(', ')}</span>
        </p>
      </div>
    </div>
  );
}

/* 4. Solids Mensuration Calculator */
function SolidsLab() {
  const [solid, setSolid] = useState('cone');
  const [r, setR] = useState(7);
  const [h, setH] = useState(24);
  const pi = 22 / 7;

  const metrics = useMemo(() => {
    if (solid === 'cylinder') {
      return {
        csaCoeff: 2 * r * h,
        tsaCoeff: 2 * r * (h + r),
        volCoeff: r * r * h,
        extra: null,
      };
    }
    if (solid === 'cone') {
      const l = Math.sqrt(r * r + h * h);
      return {
        csaCoeff: r * l,
        tsaCoeff: r * (l + r),
        volCoeff: (r * r * h) / 3,
        extra: { label: 'Slant Height (l)', val: `${l.toFixed(2)} cm` },
      };
    }
    if (solid === 'sphere') {
      return {
        csaCoeff: 4 * r * r,
        tsaCoeff: 4 * r * r,
        volCoeff: (4 / 3) * r * r * r,
        extra: null,
      };
    }
    return {
      csaCoeff: 2 * r * r,
      tsaCoeff: 3 * r * r,
      volCoeff: (2 / 3) * r * r * r,
      extra: null,
    };
  }, [solid, r, h]);

  return (
    <div className="surface-card" style={{ padding: '1.6rem' }}>
      <div className="chip-row" style={{ marginBottom: '1.25rem' }}>
        {[
          { id: 'cone', label: 'Cone' },
          { id: 'cylinder', label: 'Cylinder' },
          { id: 'sphere', label: 'Sphere' },
          { id: 'hemisphere', label: 'Hemisphere' },
        ].map((s) => (
          <button
            key={s.id}
            className={`filter-chip ${solid === s.id ? 'active-teal' : ''}`}
            onClick={() => setSolid(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.2rem', marginBottom: '1.4rem' }}>
        <div className="slider-control">
          <div className="slider-header">
            <span style={{ fontWeight: 600 }}>Radius (r)</span>
            <span className="mono">{r} cm</span>
          </div>
          <input className="range-slider" type="range" min="1" max="28" step="1" value={r} onChange={(e) => setR(parseInt(e.target.value, 10))} />
        </div>

        {(solid === 'cone' || solid === 'cylinder') && (
          <div className="slider-control">
            <div className="slider-header">
              <span style={{ fontWeight: 600 }}>Height (h)</span>
              <span className="mono">{h} cm</span>
            </div>
            <input className="range-slider" type="range" min="1" max="36" step="1" value={h} onChange={(e) => setH(parseInt(e.target.value, 10))} />
          </div>
        )}
      </div>

      <div className="lab-readouts">
        {metrics.extra && (
          <div className="readout-box">
            <div className="readout-label">{metrics.extra.label}</div>
            <div className="readout-value">{metrics.extra.val}</div>
          </div>
        )}
        <div className="readout-box">
          <div className="readout-label">CSA (Exact π / Value)</div>
          <div className="readout-value">{metrics.csaCoeff.toFixed(1)}π ≈ {(metrics.csaCoeff * pi).toFixed(1)} cm²</div>
        </div>
        <div className="readout-box">
          <div className="readout-label">TSA (Exact π / Value)</div>
          <div className="readout-value">{metrics.tsaCoeff.toFixed(1)}π ≈ {(metrics.tsaCoeff * pi).toFixed(1)} cm²</div>
        </div>
        <div className="readout-box">
          <div className="readout-label">Volume (Exact π / Value)</div>
          <div className="readout-value">{metrics.volCoeff.toFixed(1)}π ≈ {(metrics.volCoeff * pi).toFixed(1)} cm³</div>
        </div>
      </div>
    </div>
  );
}

export function MathLabPage() {
  const [tab, setTab] = useState('quadratic');

  return (
    <div className="container page-section">
      <div className="section-header">
        <div className="section-header-copy">
          <span className="eyebrow">Visual Intuition</span>
          <h1>Interactive Math Lab</h1>
          <p className="text-secondary">
            Drag sliders to see discriminants, roots, trig ratios, arithmetic progressions, and
            mensuration answers update instantaneously.
          </p>
        </div>
      </div>

      <div className="chip-row" style={{ marginBottom: '1.5rem' }}>
        {LAB_TABS.map((t) => (
          <button
            key={t.id}
            id={`lab-tab-${t.id}`}
            className={`filter-chip ${tab === t.id ? 'active-teal' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'quadratic' && <QuadraticLab />}
      {tab === 'trig' && <TrigLab />}
      {tab === 'ap' && <APLab />}
      {tab === 'solids' && <SolidsLab />}
    </div>
  );
}
