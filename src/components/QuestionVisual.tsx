import React from 'react';

interface QuestionVisualProps {
  figureId: string;
}

/**
 * Renders crisp, authentic vector recreations of every chart, graph, diagram,
 * dot plot, histogram, and table in SAT Practice Test #11.
 */
export const QuestionVisual: React.FC<QuestionVisualProps> = ({ figureId }) => {
  switch (figureId) {
    /* -------------------- R&W MODULE 1 Q15 -------------------- */
    case 'rw1-q15': {
      const bars = [
        { label: 'gasoline', val: 36 },
        { label: 'ethanol', val: 23 },
        { label: 'POP biofuel', val: 40 },
        { label: 'jet fuel', val: 34 },
      ];
      const yMap = (v: number) => 210 - (v / 45) * 165;
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 360 302" className="sat-svg" role="img" aria-label="Bar chart: Energy Density of Four Fuels">
            <text x="195" y="22" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#131B26">
              Energy Density of Four Fuels
            </text>
            {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45].map((tick) => {
              const y = yMap(tick);
              return (
                <g key={tick}>
                  <line x1="72" y1={y} x2="330" y2={y} stroke="#CBD5E1" strokeWidth={tick === 0 ? 1.5 : 1} />
                  <text x="64" y={y + 4} textAnchor="end" fontSize="11" fill="#334155">
                    {tick}
                  </text>
                </g>
              );
            })}
            <line x1="72" y1="45" x2="72" y2="210" stroke="#131B26" strokeWidth="1.5" />
            <line x1="72" y1="210" x2="330" y2="210" stroke="#131B26" strokeWidth="1.5" />
            <text
              x="20"
              y="128"
              textAnchor="middle"
              fontSize="12"
              fill="#131B26"
              transform="rotate(-90 20 128)"
            >
              Energy density (MJ/L)
            </text>
            {bars.map((b, i) => {
              const x = 94 + i * 58;
              const y = yMap(b.val);
              return (
                <g key={b.label}>
                  <rect x={x} y={y} width="32" height={210 - y} fill="#94A3B8" stroke="#131B26" strokeWidth="1.2" />
                  <text
                    x={x + 18}
                    y="224"
                    textAnchor="end"
                    fontSize="11.5"
                    fill="#131B26"
                    transform={`rotate(-35 ${x + 18} 224)`}
                  >
                    {b.label}
                  </text>
                </g>
              );
            })}
            <rect x="155" y="274" width="66" height="22" fill="#FFF" stroke="#131B26" strokeWidth="1" />
            <rect x="163" y="280" width="10" height="10" fill="#94A3B8" stroke="#131B26" strokeWidth="1" />
            <text x="179" y="289" fontSize="11.5" fill="#131B26">
              Fuel
            </text>
          </svg>
        </figure>
      );
    }

    /* -------------------- R&W MODULE 2 Q11 -------------------- */
    case 'rw2-q11': {
      const years = [1871, 1881, 1891, 1901];
      const xMap = (i: number) => 95 + i * 62;
      const yMap = (v: number) => 195 - (v / 300) * 145;
      const series = {
        halifax: [30, 36, 38, 41],
        montreal: [107, 141, 217, 268],
        quebec: [60, 62, 63, 69],
        toronto: [56, 86, 181, 208],
      };
      const toPath = (vals: number[]) =>
        vals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xMap(i)} ${yMap(v)}`).join(' ');

      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 360 330" className="sat-svg" role="img" aria-label="Line graph: Census Data for Four Canadian Cities, 1871 to 1901">
            <text x="190" y="18" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#131B26">
              Census Data for Four Canadian Cities,
            </text>
            <text x="190" y="34" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#131B26">
              1871–1901
            </text>
            {[0, 50, 100, 150, 200, 250, 300].map((v) => {
              const y = yMap(v);
              return (
                <g key={v}>
                  <line x1="72" y1={y} x2="310" y2={y} stroke="#CBD5E1" strokeWidth="1" />
                  <text x="64" y={y + 4} textAnchor="end" fontSize="10.5" fill="#334155">
                    {v}
                  </text>
                </g>
              );
            })}
            {years.map((yr, i) => (
              <g key={yr}>
                <line x1={xMap(i)} y1="50" x2={xMap(i)} y2="195" stroke="#E2E8F0" strokeWidth="1" />
                <text x={xMap(i)} y="210" textAnchor="middle" fontSize="11" fill="#131B26">
                  {yr}
                </text>
              </g>
            ))}
            <line x1="72" y1="50" x2="72" y2="195" stroke="#131B26" strokeWidth="1.4" />
            <line x1="72" y1="195" x2="310" y2="195" stroke="#131B26" strokeWidth="1.4" />
            <text x="20" y="122" textAnchor="middle" fontSize="11.5" fontStyle="italic" fill="#131B26" transform="rotate(-90 20 122)">
              Population (in thousands)
            </text>
            <text x="190" y="227" textAnchor="middle" fontSize="11.5" fontStyle="italic" fill="#131B26">
              Year
            </text>

            {/* Lines */}
            <path d={toPath(series.halifax)} fill="none" stroke="#131B26" strokeWidth="1.6" />
            <path d={toPath(series.montreal)} fill="none" stroke="#131B26" strokeWidth="1.6" strokeDasharray="5,3" />
            <path d={toPath(series.quebec)} fill="none" stroke="#131B26" strokeWidth="1.6" strokeDasharray="2,3" />
            <path d={toPath(series.toronto)} fill="none" stroke="#64748B" strokeWidth="1.8" />

            {/* Markers */}
            {series.halifax.map((v, i) => {
              const cx = xMap(i), cy = yMap(v);
              return <polygon key={`h${i}`} points={`${cx},${cy - 4} ${cx - 4},${cy + 3.5} ${cx + 4},${cy + 3.5}`} fill="#131B26" />;
            })}
            {series.montreal.map((v, i) => (
              <rect key={`m${i}`} x={xMap(i) - 3.5} y={yMap(v) - 3.5} width="7" height="7" fill="#FFF" stroke="#131B26" strokeWidth="1.4" />
            ))}
            {series.quebec.map((v, i) => (
              <circle key={`q${i}`} cx={xMap(i)} cy={yMap(v)} r="3.5" fill="#FFF" stroke="#131B26" strokeWidth="1.4" />
            ))}
            {series.toronto.map((v, i) => {
              const cx = xMap(i), cy = yMap(v);
              return <polygon key={`t${i}`} points={`${cx},${cy - 5} ${cx + 4.5},${cy} ${cx},${cy + 5} ${cx - 4.5},${cy}`} fill="#CBD5E1" stroke="#131B26" strokeWidth="1.2" />;
            })}

            {/* Legend */}
            <rect x="98" y="238" width="164" height="84" fill="#FFF" stroke="#131B26" strokeWidth="1" />
            <line x1="110" y1="252" x2="146" y2="252" stroke="#131B26" strokeWidth="1.5" />
            <polygon points="128,248 124,255 132,255" fill="#131B26" />
            <text x="155" y="256" fontSize="11.5" fill="#131B26">Halifax</text>

            <line x1="110" y1="272" x2="146" y2="272" stroke="#131B26" strokeWidth="1.5" strokeDasharray="5,3" />
            <rect x="124.5" y="268.5" width="7" height="7" fill="#FFF" stroke="#131B26" strokeWidth="1.3" />
            <text x="155" y="276" fontSize="11.5" fill="#131B26">Montréal</text>

            <line x1="110" y1="292" x2="146" y2="292" stroke="#131B26" strokeWidth="1.5" strokeDasharray="2,3" />
            <circle cx="128" cy="292" r="3.5" fill="#FFF" stroke="#131B26" strokeWidth="1.3" />
            <text x="155" y="296" fontSize="11.5" fill="#131B26">Québec City</text>

            <line x1="110" y1="311" x2="146" y2="311" stroke="#64748B" strokeWidth="1.8" />
            <polygon points="128,306 132.5,311 128,316 123.5,311" fill="#CBD5E1" stroke="#131B26" strokeWidth="1.1" />
            <text x="155" y="315" fontSize="11.5" fill="#131B26">Toronto</text>
          </svg>
        </figure>
      );
    }

    /* -------------------- R&W MODULE 2 Q12 -------------------- */
    case 'rw2-q12': {
      const bars = [
        { label: 'mammals', val: 80 },
        { label: 'birds', val: 68 },
        { label: 'insects', val: 54 },
      ];
      const yMap = (v: number) => 210 - (v / 90) * 150;
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 340 288" className="sat-svg" role="img" aria-label="Bar chart: Percent of Drawings Containing an Example of Each Animal Group">
            <text x="185" y="18" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#131B26">
              Percent of Drawings Containing an
            </text>
            <text x="185" y="34" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#131B26">
              Example of Each Animal Group
            </text>
            {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((v) => {
              const y = yMap(v);
              return (
                <g key={v}>
                  <line x1="72" y1={y} x2="305" y2={y} stroke="#CBD5E1" strokeWidth="1" />
                  <text x="64" y={y + 4} textAnchor="end" fontSize="10.5" fill="#334155">
                    {v}
                  </text>
                </g>
              );
            })}
            <line x1="72" y1="60" x2="72" y2="210" stroke="#131B26" strokeWidth="1.4" />
            <line x1="72" y1="210" x2="305" y2="210" stroke="#131B26" strokeWidth="1.4" />
            <text x="20" y="136" textAnchor="middle" fontSize="11.5" fill="#131B26" transform="rotate(-90 20 136)">
              Percent of drawings
            </text>
            {bars.map((b, i) => {
              const x = 102 + i * 68;
              const y = yMap(b.val);
              return (
                <g key={b.label}>
                  <rect x={x} y={y} width="34" height={210 - y} fill="#94A3B8" stroke="#131B26" strokeWidth="1.2" />
                  <text
                    x={x + 18}
                    y="224"
                    textAnchor="end"
                    fontSize="11.5"
                    fill="#131B26"
                    transform={`rotate(-35 ${x + 18} 224)`}
                  >
                    {b.label}
                  </text>
                </g>
              );
            })}
            <rect x="145" y="260" width="84" height="22" fill="#FFF" stroke="#131B26" strokeWidth="1" />
            <rect x="154" y="266" width="10" height="10" fill="#94A3B8" stroke="#131B26" strokeWidth="1" />
            <text x="170" y="275" fontSize="11.5" fill="#131B26">
              Animal
            </text>
          </svg>
        </figure>
      );
    }

    /* -------------------- R&W MODULE 2 Q13 -------------------- */
    case 'rw2-q13': {
      const years = [1953, 1973, 1993, 2003, 2013, 2023];
      const xMap = (i: number) => 78 + i * 46;
      const yMap = (v: number) => 195 - (v / 80) * 140;
      const house = [62, 74, 40, 23, 18, 19];
      const senate = [73, 79, 63, 35, 18, 17];
      const toPath = (vals: number[]) =>
        vals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xMap(i)} ${yMap(v)}`).join(' ');

      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 360 305" className="sat-svg" role="img" aria-label="Line graph: Percentage of US Congress Members Who Self-Identified as Veterans, 1953 to 2023">
            <text x="190" y="18" textAnchor="middle" fontSize="12" fontWeight="600" fill="#131B26">
              Percentage of US Congress Members Who
            </text>
            <text x="190" y="34" textAnchor="middle" fontSize="12" fontWeight="600" fill="#131B26">
              Self-Identified as Veterans, 1953–2023
            </text>
            {[0, 10, 20, 30, 40, 50, 60, 70, 80].map((v) => {
              const y = yMap(v);
              return (
                <g key={v}>
                  <line x1="60" y1={y} x2="328" y2={y} stroke="#CBD5E1" strokeWidth="1" />
                  <text x="52" y={y + 4} textAnchor="end" fontSize="10.5" fill="#334155">
                    {v}
                  </text>
                </g>
              );
            })}
            {years.map((yr, i) => (
              <g key={yr}>
                <line x1={xMap(i)} y1="55" x2={xMap(i)} y2="195" stroke="#E2E8F0" strokeWidth="1" />
                <text
                  x={xMap(i) + 4}
                  y="212"
                  textAnchor="end"
                  fontSize="10.5"
                  fill="#131B26"
                  transform={`rotate(-32 ${xMap(i) + 4} 212)`}
                >
                  {yr}
                </text>
              </g>
            ))}
            <line x1="60" y1="55" x2="60" y2="195" stroke="#131B26" strokeWidth="1.4" />
            <line x1="60" y1="195" x2="328" y2="195" stroke="#131B26" strokeWidth="1.4" />
            <text x="18" y="126" textAnchor="middle" fontSize="11.5" fill="#131B26" transform="rotate(-90 18 126)">
              Percent
            </text>
            <text x="195" y="238" textAnchor="middle" fontSize="11.5" fill="#131B26">
              Year
            </text>

            <path d={toPath(house)} fill="none" stroke="#131B26" strokeWidth="1.7" />
            <path d={toPath(senate)} fill="none" stroke="#131B26" strokeWidth="1.7" strokeDasharray="5,3" />
            {house.map((v, i) => {
              const cx = xMap(i), cy = yMap(v);
              return <polygon key={`h${i}`} points={`${cx},${cy - 4.5} ${cx - 4},${cy + 3.5} ${cx + 4},${cy + 3.5}`} fill="#131B26" />;
            })}
            {senate.map((v, i) => (
              <rect key={`s${i}`} x={xMap(i) - 3.8} y={yMap(v) - 3.8} width="7.6" height="7.6" fill="#CBD5E1" stroke="#131B26" strokeWidth="1.3" />
            ))}

            <rect x="75" y="248" width="230" height="48" fill="#FFF" stroke="#131B26" strokeWidth="1" />
            <line x1="88" y1="263" x2="128" y2="263" stroke="#131B26" strokeWidth="1.6" />
            <polygon points="108,259 104,267 112,267" fill="#131B26" />
            <text x="138" y="267" fontSize="11.5" fill="#131B26">House of Representatives</text>
            <line x1="88" y1="283" x2="128" y2="283" stroke="#131B26" strokeWidth="1.6" strokeDasharray="5,3" />
            <rect x="104.5" y="279.5" width="7" height="7" fill="#CBD5E1" stroke="#131B26" strokeWidth="1.2" />
            <text x="138" y="287" fontSize="11.5" fill="#131B26">Senate</text>
          </svg>
        </figure>
      );
    }

    /* -------------------- MATH MODULE 1 Q1 -------------------- */
    case 'math1-q1':
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 320 140" className="sat-svg sat-svg-compact" role="img" aria-label="Triangle PQR with angle Q = 132 degrees, angle P = 24 degrees, angle R = x degrees">
            <polygon points="35,105 160,26 285,105" fill="none" stroke="#131B26" strokeWidth="2" />
            <text x="160" y="18" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="600" fill="#131B26">Q</text>
            <text x="24" y="114" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="600" fill="#131B26">P</text>
            <text x="296" y="114" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="600" fill="#131B26">R</text>
            <text x="160" y="49" textAnchor="middle" fontSize="13" fill="#131B26">132°</text>
            <text x="80" y="98" textAnchor="middle" fontSize="13" fill="#131B26">24°</text>
            <text x="244" y="98" textAnchor="middle" fontSize="13" fontStyle="italic" fill="#131B26">x°</text>
            <text x="160" y="130" textAnchor="middle" fontSize="11.5" fill="#475569">Note: Figure not drawn to scale.</text>
          </svg>
        </figure>
      );

    /* -------------------- MATH MODULE 1 Q5 -------------------- */
    case 'math1-q5':
      return (
        <div className="sat-table-wrap">
          <table className="sat-table">
            <thead>
              <tr>
                <th>Type of sandwich</th>
                <th>Number of children</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Turkey</td><td>15</td></tr>
              <tr><td>Chicken</td><td>23</td></tr>
              <tr><td>Ham</td><td>3</td></tr>
              <tr><td>Vegetarian</td><td>9</td></tr>
              <tr className="sat-table-total"><td>Total</td><td>50</td></tr>
            </tbody>
          </table>
        </div>
      );

    /* -------------------- MATH MODULE 1 Q15 -------------------- */
    case 'math1-q15': {
      const xMap = (x: number) => 45 + x * 22;
      const yMap = (y: number) => 240 - y * 21;
      const pts: Array<[number, number]> = [[1, 4], [3, 4], [5, 7], [7, 8], [9, 8]];
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 300 275" className="sat-svg sat-svg-medium" role="img" aria-label="Scatterplot with line of best fit">
            {Array.from({ length: 11 }, (_, i) => (
              <g key={i}>
                <line x1={xMap(i)} y1={yMap(10)} x2={xMap(i)} y2={yMap(0)} stroke="#CBD5E1" strokeWidth="1" />
                <line x1={xMap(0)} y1={yMap(i)} x2={xMap(10)} y2={yMap(i)} stroke="#CBD5E1" strokeWidth="1" />
              </g>
            ))}
            <line x1={xMap(0)} y1={yMap(0)} x2={xMap(10.5)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.6" />
            <polygon points={`${xMap(10.7)},${yMap(0)} ${xMap(10.3)},${yMap(0) - 3.5} ${xMap(10.3)},${yMap(0) + 3.5}`} fill="#131B26" />
            <line x1={xMap(0)} y1={yMap(0)} x2={xMap(0)} y2={yMap(10.5)} stroke="#131B26" strokeWidth="1.6" />
            <polygon points={`${xMap(0)},${yMap(10.7)} ${xMap(0) - 3.5},${yMap(10.3)} ${xMap(0) + 3.5},${yMap(10.3)}`} fill="#131B26" />
            {[2, 4, 6, 8, 10].map((v) => (
              <g key={v}>
                <text x={xMap(v)} y={yMap(0) + 16} textAnchor="middle" fontSize="11.5" fill="#131B26">{v}</text>
                <text x={xMap(0) - 10} y={yMap(v) + 4} textAnchor="end" fontSize="11.5" fill="#131B26">{v}</text>
              </g>
            ))}
            <text x={xMap(0) - 9} y={yMap(0) + 14} textAnchor="middle" fontSize="11.5" fontStyle="italic" fill="#131B26">O</text>
            <text x={xMap(10.9)} y={yMap(0) + 4} fontSize="12.5" fontStyle="italic" fill="#131B26">x</text>
            <text x={xMap(0)} y={yMap(10.9)} textAnchor="middle" fontSize="12.5" fontStyle="italic" fill="#131B26">y</text>

            {/* Line of best fit y = 0.6x + 3.2 */}
            <line x1={xMap(0)} y1={yMap(3.2)} x2={xMap(10)} y2={yMap(9.2)} stroke="#131B26" strokeWidth="2.2" />
            {pts.map(([x, y], idx) => (
              <circle key={idx} cx={xMap(x)} cy={yMap(y)} r="4" fill="#131B26" />
            ))}
          </svg>
        </figure>
      );
    }

    /* -------------------- MATH MODULE 1 Q18 (Choices A-D) -------------------- */
    case 'math1-q18-A':
    case 'math1-q18-B':
    case 'math1-q18-C':
    case 'math1-q18-D': {
      const variant = figureId.slice(-1);
      const xMap = (x: number) => 34 + (x / 85) * 162;
      const yMap = (y: number) => 182 - (y / 85) * 162;
      return (
        <svg viewBox="0 0 218 206" className="sat-choice-svg" role="img" aria-label={`Graph option ${variant}`}>
          {[10, 20, 30, 40, 50, 60, 70, 80].map((v) => (
            <g key={v}>
              <line x1={xMap(v)} y1={yMap(85)} x2={xMap(v)} y2={yMap(0)} stroke="#E2E8F0" strokeWidth="0.9" />
              <line x1={xMap(0)} y1={yMap(v)} x2={xMap(85)} y2={yMap(v)} stroke="#E2E8F0" strokeWidth="0.9" />
              {v % 20 === 0 && (
                <>
                  <text x={xMap(v)} y={yMap(0) + 13} textAnchor="middle" fontSize="9.5" fill="#334155">{v}</text>
                  <text x={xMap(0) - 6} y={yMap(v) + 3} textAnchor="end" fontSize="9.5" fill="#334155">{v}</text>
                </>
              )}
            </g>
          ))}
          <line x1={xMap(0)} y1={yMap(0)} x2={xMap(86)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.4" />
          <line x1={xMap(0)} y1={yMap(0)} x2={xMap(0)} y2={yMap(86)} stroke="#131B26" strokeWidth="1.4" />
          <text x={xMap(0) - 7} y={yMap(0) + 11} fontSize="9.5" fontStyle="italic" fill="#131B26">O</text>
          <text x={xMap(88)} y={yMap(0) + 3} fontSize="10.5" fontStyle="italic" fill="#131B26">x</text>
          <text x={xMap(0)} y={yMap(88)} textAnchor="middle" fontSize="10.5" fontStyle="italic" fill="#131B26">y</text>

          {variant === 'A' && (
            <>
              <line x1={xMap(0)} y1={yMap(0)} x2={xMap(84)} y2={yMap(84)} stroke="#131B26" strokeWidth="1.8" />
              <line x1={xMap(0)} y1={yMap(40.6)} x2={xMap(66.4)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.8" />
            </>
          )}
          {variant === 'B' && (
            <>
              <line x1={xMap(0)} y1={yMap(53)} x2={xMap(53)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.8" />
              <line x1={xMap(0)} y1={yMap(40.6)} x2={xMap(66.4)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.8" />
            </>
          )}
          {variant === 'C' && (
            <>
              <line x1={xMap(0)} y1={yMap(53)} x2={xMap(53)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.8" />
              <line x1={xMap(0)} y1={yMap(40.6)} x2={xMap(72)} y2={yMap(84.6)} stroke="#131B26" strokeWidth="1.8" />
            </>
          )}
          {variant === 'D' && (
            <>
              <line x1={xMap(0)} y1={yMap(53)} x2={xMap(84)} y2={yMap(53)} stroke="#131B26" strokeWidth="2.1" />
              <line x1={xMap(0)} y1={yMap(40.6)} x2={xMap(72)} y2={yMap(84.6)} stroke="#131B26" strokeWidth="1.8" />
            </>
          )}
        </svg>
      );
    }

    /* -------------------- MATH MODULE 1 Q19 -------------------- */
    case 'math1-q19':
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 300 205" className="sat-svg sat-svg-medium" role="img" aria-label="Right triangle QRS with right angle at R and side RS = 18">
            <polygon points="45,160 245,160 245,30" fill="none" stroke="#131B26" strokeWidth="2" />
            <polyline points="231,160 231,146 245,146" fill="none" stroke="#131B26" strokeWidth="1.6" />
            <text x="253" y="28" fontSize="14" fontStyle="italic" fontWeight="600" fill="#131B26">Q</text>
            <text x="33" y="168" fontSize="14" fontStyle="italic" fontWeight="600" fill="#131B26">S</text>
            <text x="252" y="168" fontSize="14" fontStyle="italic" fontWeight="600" fill="#131B26">R</text>
            <text x="145" y="179" textAnchor="middle" fontSize="14" fontWeight="500" fill="#131B26">18</text>
            <text x="150" y="198" textAnchor="middle" fontSize="11.5" fill="#475569">Note: Figure not drawn to scale.</text>
          </svg>
        </figure>
      );

    /* -------------------- MATH MODULE 1 Q23 -------------------- */
    case 'math1-q23': {
      const xMap = (x: number) => 68 + x * 36;
      const yMap = (y: number) => 205 - y * 16;
      const pts: string[] = [];
      for (let x = -1.4; x <= 2.45; x += 0.05) {
        const y = -Math.pow(3, x) + 9;
        if (y >= -5.5 && y <= 10.5) {
          pts.push(`${pts.length === 0 ? 'M' : 'L'} ${xMap(x).toFixed(1)} ${yMap(y).toFixed(1)}`);
        }
      }
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 280 295" className="sat-svg sat-svg-medium" role="img" aria-label="Graph of y = f(x) + 4">
            {[-1, 0, 1, 2, 3, 4, 5].map((x) => (
              <line key={`gx${x}`} x1={xMap(x)} y1={yMap(10.5)} x2={xMap(x)} y2={yMap(-5)} stroke="#CBD5E1" strokeWidth="1" />
            ))}
            {[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((y) => (
              <line key={`gy${y}`} x1={xMap(-1.4)} y1={yMap(y)} x2={xMap(5.4)} y2={yMap(y)} stroke="#CBD5E1" strokeWidth="1" />
            ))}
            <line x1={xMap(-1.5)} y1={yMap(0)} x2={xMap(5.5)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.6" />
            <line x1={xMap(0)} y1={yMap(-5.2)} x2={xMap(0)} y2={yMap(10.8)} stroke="#131B26" strokeWidth="1.6" />
            {[-1, 1, 2, 3, 4, 5].map((x) => (
              <text key={`tx${x}`} x={xMap(x)} y={yMap(0) + 15} textAnchor="middle" fontSize="11" fill="#131B26">{x}</text>
            ))}
            {[-4, -2, 2, 4, 6, 8, 10].map((y) => (
              <text key={`ty${y}`} x={xMap(0) - 8} y={yMap(y) + 4} textAnchor="end" fontSize="11" fill="#131B26">{y}</text>
            ))}
            <text x={xMap(0) - 8} y={yMap(0) + 14} fontSize="11" fontStyle="italic" fill="#131B26">O</text>
            <text x={xMap(5.7)} y={yMap(0) + 4} fontSize="12" fontStyle="italic" fill="#131B26">x</text>
            <text x={xMap(0)} y={yMap(11.1)} textAnchor="middle" fontSize="12" fontStyle="italic" fill="#131B26">y</text>
            <path d={pts.join(' ')} fill="none" stroke="#131B26" strokeWidth="2.2" />
          </svg>
        </figure>
      );
    }

    /* -------------------- MATH MODULE 2 Q2 -------------------- */
    case 'math2-q2': {
      const counts: Array<[number, number]> = [[16, 6], [17, 4], [18, 1], [19, 2], [20, 3]];
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 260 175" className="sat-svg sat-svg-compact" role="img" aria-label="Dot plot of sea star diameters in inches">
            <line x1="36" y1="126" x2="224" y2="126" stroke="#131B26" strokeWidth="1.5" />
            {counts.map(([val, cnt], idx) => {
              const x = 60 + idx * 35;
              return (
                <g key={val}>
                  <line x1={x} y1="121" x2={x} y2="131" stroke="#131B26" strokeWidth="1.4" />
                  <text x={x} y="146" textAnchor="middle" fontSize="12" fill="#131B26">{val}</text>
                  {Array.from({ length: cnt }, (_, k) => (
                    <circle key={k} cx={x} cy={112 - k * 17} r="4.2" fill="#131B26" />
                  ))}
                </g>
              );
            })}
            <text x="130" y="166" textAnchor="middle" fontSize="12" fontWeight="500" fill="#131B26">
              Diameter (inches)
            </text>
          </svg>
        </figure>
      );
    }

    /* -------------------- MATH MODULE 2 Q9 -------------------- */
    case 'math2-q9': {
      const xMap = (x: number) => 176 + x * 24;
      const yMap = (y: number) => 185 - y * 24;
      const pts: string[] = [];
      for (let x = -6; x <= 1.25; x += 0.05) {
        const y = Math.pow(4.3, x);
        if (y <= 6.2) {
          pts.push(`${pts.length === 0 ? 'M' : 'L'} ${xMap(x).toFixed(1)} ${yMap(y).toFixed(1)}`);
        }
      }
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 280 250" className="sat-svg sat-svg-medium" role="img" aria-label="Graph of increasing exponential function f">
            {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3].map((x) => (
              <line key={`gx${x}`} x1={xMap(x)} y1={yMap(6.2)} x2={xMap(x)} y2={yMap(-2.2)} stroke="#CBD5E1" strokeWidth="1" />
            ))}
            {[-2, -1, 0, 1, 2, 3, 4, 5, 6].map((y) => (
              <line key={`gy${y}`} x1={xMap(-6.2)} y1={yMap(y)} x2={xMap(3.2)} y2={yMap(y)} stroke="#CBD5E1" strokeWidth="1" />
            ))}
            <line x1={xMap(-6.3)} y1={yMap(0)} x2={xMap(3.4)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.6" />
            <line x1={xMap(0)} y1={yMap(-2.3)} x2={xMap(0)} y2={yMap(6.5)} stroke="#131B26" strokeWidth="1.6" />
            {[-6, -4, -2, 2].map((x) => (
              <text key={`tx${x}`} x={xMap(x)} y={yMap(0) + 15} textAnchor="middle" fontSize="11" fill="#131B26">{x}</text>
            ))}
            {[-2, 2, 4, 6].map((y) => (
              <text key={`ty${y}`} x={xMap(0) - 8} y={yMap(y) + 4} textAnchor="end" fontSize="11" fill="#131B26">{y}</text>
            ))}
            <text x={xMap(0) - 8} y={yMap(0) + 14} fontSize="11" fontStyle="italic" fill="#131B26">O</text>
            <text x={xMap(3.6)} y={yMap(0) + 4} fontSize="12" fontStyle="italic" fill="#131B26">x</text>
            <text x={xMap(0)} y={yMap(6.8)} textAnchor="middle" fontSize="12" fontStyle="italic" fill="#131B26">y</text>
            <path d={pts.join(' ')} fill="none" stroke="#131B26" strokeWidth="2.3" />
          </svg>
        </figure>
      );
    }

    /* -------------------- MATH MODULE 2 Q10 -------------------- */
    case 'math2-q10': {
      const xMap = (x: number) => 145 + x * 5.2;
      const yMap = (y: number) => 245 - y * 3.4;
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 290 278" className="sat-svg sat-svg-medium" role="img" aria-label="Coordinate plane with shaded region above y = 36">
            {/* Shaded region y >= 36 */}
            <rect x={xMap(-19)} y={yMap(64)} width={xMap(19) - xMap(-19)} height={yMap(36) - yMap(64)} fill="#CBD5E1" fillOpacity="0.65" />
            {[-15, -10, -5, 0, 5, 10, 15].map((x) => (
              <line key={`gx${x}`} x1={xMap(x)} y1={yMap(64)} x2={xMap(x)} y2={yMap(0)} stroke="#94A3B8" strokeWidth="0.9" />
            ))}
            {[5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60].map((y) => (
              <line key={`gy${y}`} x1={xMap(-19)} y1={yMap(y)} x2={xMap(19)} y2={yMap(y)} stroke="#94A3B8" strokeWidth="0.9" />
            ))}
            <line x1={xMap(-19.5)} y1={yMap(0)} x2={xMap(20.5)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.6" />
            <line x1={xMap(0)} y1={yMap(-2)} x2={xMap(0)} y2={yMap(66)} stroke="#131B26" strokeWidth="1.6" />
            <line x1={xMap(-19)} y1={yMap(36)} x2={xMap(19)} y2={yMap(36)} stroke="#131B26" strokeWidth="2.4" />
            {[-15, -10, -5, 5, 10, 15].map((x) => (
              <text key={`tx${x}`} x={xMap(x)} y={yMap(0) + 15} textAnchor="middle" fontSize="10.5" fill="#131B26">{x}</text>
            ))}
            {[5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60].map((y) => (
              <text key={`ty${y}`} x={xMap(0) - 6} y={yMap(y) + 3.5} textAnchor="end" fontSize="9.5" fill="#131B26">{y}</text>
            ))}
            <text x={xMap(21.5)} y={yMap(0) + 4} fontSize="12" fontStyle="italic" fill="#131B26">x</text>
            <text x={xMap(0)} y={yMap(67.5)} textAnchor="middle" fontSize="12" fontStyle="italic" fill="#131B26">y</text>
          </svg>
        </figure>
      );
    }

    /* -------------------- MATH MODULE 2 Q13 -------------------- */
    case 'math2-q13':
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 280 200" className="sat-svg sat-svg-compact" role="img" aria-label="Right triangle with legs 15 and 15 and acute angle x degrees">
            <polygon points="45,155 215,155 215,28" fill="none" stroke="#131B26" strokeWidth="2" />
            <polyline points="201,155 201,141 215,141" fill="none" stroke="#131B26" strokeWidth="1.6" />
            <text x="197" y="64" textAnchor="middle" fontSize="13.5" fontStyle="italic" fill="#131B26">x°</text>
            <text x="230" y="96" fontSize="14.5" fontWeight="500" fill="#131B26">15</text>
            <text x="130" y="174" textAnchor="middle" fontSize="14.5" fontWeight="500" fill="#131B26">15</text>
            <text x="140" y="193" textAnchor="middle" fontSize="11.5" fill="#475569">Note: Figure not drawn to scale.</text>
          </svg>
        </figure>
      );

    /* -------------------- MATH MODULE 2 Q15 -------------------- */
    case 'math2-q15': {
      const xMap = (x: number) => 52 + (x / 280) * 212;
      const yMap = (y: number) => 176 - (y / 350) * 145;
      // Smooth boiling-point curve passing through (16, -162), (72, 36), (149.02, 186.05), (280, 330)
      const curvePts = [
        [2, -195],
        [30, -85],
        [58, 0],
        [100, 96],
        [149.02, 186.05],
        [200, 255],
        [250, 305],
        [278, 328],
      ];
      const d = curvePts
        .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${xMap(x).toFixed(1)} ${yMap(y).toFixed(1)}`)
        .join(' ');
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 295 275" className="sat-svg sat-svg-medium" role="img" aria-label="Boiling point vs molecular weight graph with point (149.02, 186.05)">
            {[50, 100, 150, 200, 250].map((x) => (
              <line key={`gx${x}`} x1={xMap(x)} y1={yMap(360)} x2={xMap(x)} y2={yMap(-200)} stroke="#CBD5E1" strokeWidth="1" />
            ))}
            {[-200, -150, -100, -50, 0, 50, 100, 150, 200, 250, 300, 350].map((y) => (
              <line key={`gy${y}`} x1={xMap(0)} y1={yMap(y)} x2={xMap(285)} y2={yMap(y)} stroke="#CBD5E1" strokeWidth="1" />
            ))}
            <line x1={xMap(-8)} y1={yMap(0)} x2={xMap(290)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.6" />
            <line x1={xMap(0)} y1={yMap(-205)} x2={xMap(0)} y2={yMap(370)} stroke="#131B26" strokeWidth="1.6" />
            {[50, 100, 150, 200, 250].map((x) => (
              <text key={`tx${x}`} x={xMap(x)} y={yMap(0) + 14} textAnchor="middle" fontSize="10" fill="#131B26">{x}</text>
            ))}
            {[-200, -150, -100, -50, 50, 100, 150, 200, 250, 300, 350].map((y) => (
              <text key={`ty${y}`} x={xMap(0) - 6} y={yMap(y) + 3.5} textAnchor="end" fontSize="9.5" fill="#131B26">{y}</text>
            ))}
            <text x={xMap(296)} y={yMap(0) + 4} fontSize="12" fontStyle="italic" fill="#131B26">x</text>
            <text x={xMap(0)} y={yMap(378)} textAnchor="middle" fontSize="12" fontStyle="italic" fill="#131B26">y</text>
            <path d={d} fill="none" stroke="#131B26" strokeWidth="2.1" />
            <circle cx={xMap(149.02)} cy={yMap(186.05)} r="4.2" fill="#131B26" />
          </svg>
        </figure>
      );
    }

    /* -------------------- MATH MODULE 2 Q17 -------------------- */
    case 'math2-q17':
      return (
        <div className="sat-table-wrap">
          <table className="sat-table sat-table-narrow">
            <thead>
              <tr>
                <th><em>x</em></th>
                <th><em>g</em>(<em>x</em>)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>32</td></tr>
              <tr><td>2</td><td>28</td></tr>
              <tr><td>3</td><td>24</td></tr>
              <tr><td>4</td><td>20</td></tr>
            </tbody>
          </table>
        </div>
      );

    /* -------------------- MATH MODULE 2 Q18 -------------------- */
    case 'math2-q18':
      return (
        <div className="sat-table-wrap">
          <table className="sat-table sat-table-horizontal">
            <tbody>
              <tr>
                <th><em>x</em></th>
                <td>24</td>
                <td>30</td>
                <td>32</td>
              </tr>
              <tr>
                <th><em>f</em>(<em>x</em>)</th>
                <td>−8</td>
                <td>−8</td>
                <td>8</td>
              </tr>
            </tbody>
          </table>
        </div>
      );

    /* -------------------- MATH MODULE 2 Q19 -------------------- */
    case 'math2-q19': {
      const xMap = (x: number) => 60 + (x / 160) * 192;
      const yMap = (y: number) => 218 - (y / 160) * 192;
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 285 268" className="sat-svg sat-svg-medium" role="img" aria-label="Graph of M-type stars vs K-type stars">
            {Array.from({ length: 17 }, (_, i) => i * 10).map((v) => (
              <g key={v}>
                <line x1={xMap(v)} y1={yMap(160)} x2={xMap(v)} y2={yMap(0)} stroke="#CBD5E1" strokeWidth={v % 20 === 0 ? 1.1 : 0.7} />
                <line x1={xMap(0)} y1={yMap(v)} x2={xMap(160)} y2={yMap(v)} stroke="#CBD5E1" strokeWidth={v % 20 === 0 ? 1.1 : 0.7} />
              </g>
            ))}
            <line x1={xMap(0)} y1={yMap(0)} x2={xMap(168)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.6" />
            <line x1={xMap(0)} y1={yMap(0)} x2={xMap(0)} y2={yMap(168)} stroke="#131B26" strokeWidth="1.6" />
            {[20, 40, 60, 80, 100, 120, 140, 160].map((v) => (
              <g key={v}>
                <text x={xMap(v)} y={yMap(0) + 14} textAnchor="middle" fontSize="10" fill="#131B26">{v}</text>
                <text x={xMap(0) - 6} y={yMap(v) + 3.5} textAnchor="end" fontSize="10" fill="#131B26">{v}</text>
              </g>
            ))}
            <text x={xMap(0) - 8} y={yMap(0) + 12} fontSize="10.5" fontStyle="italic" fill="#131B26">O</text>
            <text x={xMap(172)} y={yMap(0) + 4} fontSize="11.5" fontStyle="italic" fill="#131B26">x</text>
            <text x={xMap(0)} y={yMap(171)} textAnchor="middle" fontSize="11.5" fontStyle="italic" fill="#131B26">y</text>
            <text x="156" y="254" textAnchor="middle" fontSize="11.5" fill="#131B26">Number of M-type stars</text>
            <text x="16" y="122" textAnchor="middle" fontSize="11.5" fill="#131B26" transform="rotate(-90 16 122)">
              Number of K-type stars
            </text>
            {/* 811x + 938y = 127882 -> (0, 136.33) to (157.68, 0) */}
            <line x1={xMap(0)} y1={yMap(136.33)} x2={xMap(157.68)} y2={yMap(0)} stroke="#131B26" strokeWidth="2.3" />
          </svg>
        </figure>
      );
    }

    /* -------------------- MATH MODULE 2 Q23 -------------------- */
    case 'math2-q23':
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 320 155" className="sat-svg sat-svg-compact" role="img" aria-label="Intersecting segments WZ and XY at point Q forming triangles WQX and YQZ">
            <polygon points="75,30 40,108 160,64" fill="none" stroke="#131B26" strokeWidth="2" />
            <polygon points="160,64 252,30 282,102" fill="none" stroke="#131B26" strokeWidth="2" />
            <text x="73" y="22" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="600" fill="#131B26">W</text>
            <text x="32" y="121" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="600" fill="#131B26">X</text>
            <text x="160" y="84" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="600" fill="#131B26">Q</text>
            <text x="252" y="22" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="600" fill="#131B26">Y</text>
            <text x="292" y="112" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="600" fill="#131B26">Z</text>
            <text x="79" y="52" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#131B26">a°</text>
            <text x="247" y="50" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#131B26">a°</text>
            <text x="160" y="144" textAnchor="middle" fontSize="11.5" fill="#475569">Note: Figure not drawn to scale.</text>
          </svg>
        </figure>
      );

    /* -------------------- MATH MODULE 2 Q25 -------------------- */
    case 'math2-q25': {
      const bins = [
        { from: 30, count: 4 },
        { from: 40, count: 7 },
        { from: 50, count: 27 },
        { from: 60, count: 12 },
      ];
      const xMap = (v: number) => 56 + (v / 70) * 210;
      const yMap = (c: number) => 195 - (c / 30) * 155;
      return (
        <figure className="sat-figure">
          <svg viewBox="0 0 295 240" className="sat-svg sat-svg-medium" role="img" aria-label="Histogram of Data Set A with 50 players">
            {[0, 5, 10, 15, 20, 25, 30].map((c) => (
              <g key={c}>
                <line x1={xMap(0)} y1={yMap(c)} x2={xMap(70)} y2={yMap(c)} stroke="#CBD5E1" strokeWidth="1" />
                <text x={xMap(0) - 7} y={yMap(c) + 4} textAnchor="end" fontSize="10.5" fill="#131B26">{c}</text>
              </g>
            ))}
            {bins.map((b) => (
              <rect
                key={b.from}
                x={xMap(b.from)}
                y={yMap(b.count)}
                width={xMap(b.from + 10) - xMap(b.from)}
                height={yMap(0) - yMap(b.count)}
                fill="#94A3B8"
                stroke="#131B26"
                strokeWidth="1.2"
              />
            ))}
            <line x1={xMap(0)} y1={yMap(30)} x2={xMap(0)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.5" />
            <line x1={xMap(0)} y1={yMap(0)} x2={xMap(72)} y2={yMap(0)} stroke="#131B26" strokeWidth="1.5" />
            {[0, 10, 20, 30, 40, 50, 60, 70].map((v) => (
              <g key={v}>
                <line x1={xMap(v)} y1={yMap(0) - 3} x2={xMap(v)} y2={yMap(0) + 3} stroke="#131B26" strokeWidth="1.2" />
                <text x={xMap(v)} y={yMap(0) + 16} textAnchor="middle" fontSize="10.5" fill="#131B26">{v}</text>
              </g>
            ))}
            <text x="160" y="232" textAnchor="middle" fontSize="12" fill="#131B26">Number of points</text>
            <text x="18" y="120" textAnchor="middle" fontSize="12" fill="#131B26" transform="rotate(-90 18 120)">
              Frequency
            </text>
          </svg>
        </figure>
      );
    }

    default:
      return null;
  }
};
