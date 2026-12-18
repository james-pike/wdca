import { FaceArt } from './service-cube';

/* A four-point spark, the mark used for "AI" in the drawings. */
const Spark = ({ x, y }: { x: number; y: number }) => (
  <path class="fa-zap" d={`M${x} ${y - 1.9}l0.6 1.3 1.3 0.6-1.3 0.6-0.6 1.3-0.6-1.3-1.3-0.6 1.3-0.6z`} />
);

/**
 * One drawing per cell of a service page, shown in the left column while that
 * cell is picked. Same 43 by 48 box and the same marks as FaceArt; `tab` is the
 * service (1 Development, 2 Marketing, 3 Hosting, 4 AI) and `n` the cell.
 */
export const TopicArt = ({ tab, n }: { tab: number; n: number }) => {
  const id = `${tab}-${n}`;
  return (
    <>
      {id === '1-0' && (
        <>
          {/* Marketing sites: a page in a browser, with a heading, copy, a button and a picture. */}
          <rect class="fa-h" x="4" y="6" width="35" height="36" />
          <path class="fa-h" d="M4 11.5h35" />
          <circle class="fa-ca" cx="6.6" cy="8.8" r="0.7" />
          <circle class="fa-zap" cx="9" cy="8.8" r="0.7" />
          <circle class="fa-go" cx="11.4" cy="8.8" r="0.7" />
          <path class="fa-m fa-s-web fa-draw" pathLength="1" d="M7.5 17h14M7.5 20.5h9" />
          <path class="fa-h" d="M7.5 25h13M7.5 27.4h11M7.5 29.8h12" />
          <rect class="fa-go" x="7.5" y="33.5" width="8" height="3" />
          <rect class="fa-box" x="25" y="15.5" width="11" height="14" />
          <path class="fa-h" d="M25 26.5l3.5-4 3 3 2-2 2.5 3" />
          <circle class="fa-zap fa-pulse" cx="33" cy="18.5" r="1" />
          <path class="fa-h fa-dash" d="M7.5 39h28.5" />
        </>
      )}
      {id === '1-1' && (
        <>
          {/* Online stores: two products, the cart's lines, a total and a pay button. */}
          <rect class="fa-box" x="4" y="6" width="16.5" height="18" />
          <rect class="fa-box" x="22.5" y="6" width="16.5" height="18" />
          <rect class="fa-web fa-hop" x="8.5" y="8.6" width="7.5" height="7.5" style="--k:0" />
          <circle class="fa-go fa-hop" cx="30.75" cy="12.35" r="3.8" style="--k:2" />
          <path class="fa-h" d="M6.5 19h8M25 19h8" />
          <path class="fa-m fa-s-zap" d="M6.5 21.6h4M25 21.6h4" />
          <path class="fa-h" d="M4 29h35M4 34h35" />
          <path class="fa-h" d="M6 31.5h12M6 36.5h9M31 31.5h6M31 36.5h6" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M4 41.5h22" />
          <rect class="fa-go" x="29" y="39.6" width="10" height="3.8" />
          <circle class="fa-ring fa-ping" cx="37" cy="8" r="2.2" />
          <circle class="fa-zap" cx="37" cy="8" r="1" />
        </>
      )}
      {id === '1-2' && (
        <>
          {/* Portals and admin: a side menu, a small chart and a table with a status on each row. */}
          <rect class="fa-h" x="4" y="6" width="35" height="37" />
          <path class="fa-h" d="M13 6v37" />
          <path class="fa-m fa-s-web" d="M6 11h5" />
          <path class="fa-h" d="M6 15h5M6 19h4M6 23h5" />
          <circle class="fa-node" cx="8.5" cy="38.5" r="2" />
          {[5, 8, 4, 9, 6].map((h, k) => (
            <rect key={k} class="fa-bar fa-go" x={16 + k * 4.4} y={20 - h} width="2.6" height={h} style={`--k:${k}`} />
          ))}
          <path class="fa-h" d="M15.5 20h21M15.5 27.5h21M15.5 32.5h21M15.5 37.5h21" />
          {[25, 30, 35, 40].map((y, k) => (
            <g key={y}>
              <circle class={['fa-go', 'fa-zap', 'fa-go', 'fa-ca'][k] + ' fa-blink'} style={`--d:${k * 0.4}s`} cx="17.2" cy={y} r="0.8" />
              <path class="fa-h" d={`M19.5 ${y}h9`} />
              <path class="fa-m" d={`M32 ${y}h4`} />
            </g>
          ))}
        </>
      )}
      {id === '1-3' && (
        <>
          {/* Integrations: the site in the middle, four services around it, data moving both ways. */}
          <path class="fa-h" d="M8 13V24H16M35 13V24H27M8 35V24M35 35V24" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M8 13V24H16" />
          <path class="fa-flow" pathLength="1" d="M8 13V24H16" />
          <path class="fa-flow" pathLength="1" style="--d:1.2s" d="M27 24H35V35" />
          <rect class="fa-box" x="16" y="19" width="11" height="10" />
          <rect class="fa-go fa-pulse" x="19.5" y="22" width="4" height="4" />
          {([[8, 10, 'fa-web'], [35, 10, 'fa-zap'], [8, 38, 'fa-ca'], [35, 38, 'fa-go']] as const).map(([x, y, c]) => (
            <g key={c}>
              <circle class="fa-node" cx={x} cy={y} r="3.2" />
              <circle class={c} cx={x} cy={y} r="1.2" />
            </g>
          ))}
          <path class="fa-h fa-dash" d="M4 45h35" />
        </>
      )}
      {id === '1-4' && (
        <>
          {/* Booking sites: a month, some days taken, one day picked. */}
          <rect class="fa-h" x="4" y="8" width="35" height="34" />
          <path class="fa-h" d="M4 14.5h35" />
          <path class="fa-m" d="M11 6v4M32 6v4" />
          <path class="fa-m fa-s-web" d="M7 11.5h8" />
          {Array.from({ length: 20 }, (_, k) => {
            const x = 7 + (k % 5) * 6.4;
            const y = 17.5 + Math.floor(k / 5) * 6;
            const cls = k === 11 ? 'fa-go' : [3, 7, 8, 12].includes(k) ? 'fa-web fa-dim' : 'fa-box';
            return <rect key={k} class={cls} x={x} y={y} width="4.4" height="4" />;
          })}
          <circle class="fa-ring fa-ping" cx="22" cy="31.5" r="4" />
        </>
      )}
      {id === '1-5' && (
        <>
          {/* English and French: two versions of a page, each leading to the other. */}
          <rect class="fa-box" x="4" y="8" width="17" height="14" />
          <text class="fa-t" x="12.5" y="17" text-anchor="middle">
            EN
          </text>
          <rect class="fa-box" x="22" y="26" width="17" height="14" />
          <text class="fa-t" x="30.5" y="35" text-anchor="middle">
            FR
          </text>
          <path class="fa-h" d="M24 11h13M24 14h10M24 17h12M5 29h13M5 32h11M5 35h12" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M12.5 22.5V33H21" />
          <path class="fa-flow" pathLength="1" d="M12.5 22.5V33H21" />
          <path class="fa-m fa-s-zap fa-draw" pathLength="1" style="--d:0.5s" d="M30.5 25.5V15H22" />
          <path class="fa-flow" pathLength="1" style="--d:1.2s" d="M30.5 25.5V15H22" />
          <circle class="fa-go" cx="21" cy="33" r="1" />
          <circle class="fa-zap" cx="22" cy="15" r="1" />
          <path class="fa-h fa-dash" d="M4 44h35" />
        </>
      )}
      {id === '1-6' && (
        <>
          {/* The stack: four layers, from the page in the browser down to hosting, with a request passing through. */}
          {([[7, 'fa-web'], [16, 'fa-go'], [25, 'fa-zap'], [34, 'fa-ca']] as const).map(([y, c], k) => (
            <g key={c}>
              <rect class="fa-box" x="7" y={y} width="29" height="6.5" />
              <rect class={`${c} fa-hop`} x="9.2" y={y + 2} width="2.5" height="2.5" style={`--k:${k}`} />
              <path class="fa-m" d={`M14 ${y + 3.25}h${[9, 7, 8, 6][k]}`} />
              <path class="fa-h" d={`M26 ${y + 3.25}h7.5`} />
            </g>
          ))}
          <path class="fa-h" d="M21.5 13.5v2.5M21.5 22.5v2.5M21.5 31.5v2.5" />
          <path class="fa-flow" pathLength="1" d="M21.5 7V40.5" />
          <path class="fa-h fa-dash" d="M4 44h35" />
        </>
      )}
      {id === '4-4' && (
        <>
          {/* Private inference: two GPUs in a frame, chained by a bridge, feeding one model. */}
          <rect class="fa-h" x="4" y="6" width="35" height="37.5" />
          <path class="fa-h fa-dash" d="M4 22h35" />
          {[9, 24.5].map((y, k) => (
            <g key={y}>
              <rect class="fa-box" x="8" y={y} width="27" height="10.5" />
              {[14, 23.5].map((x) => (
                <g key={x}>
                  <circle class="fa-node" cx={x} cy={y + 5.25} r="3.6" />
                  <path class="fa-h fa-spin" d={`M${x} ${y + 2.4}v5.7M${x - 2.85} ${y + 5.25}h5.7`} />
                  <circle class="fa-fg" cx={x} cy={y + 5.25} r="0.6" />
                </g>
              ))}
              <path class="fa-m" d={`M29.6 ${y + 2.6}h3.2M29.6 ${y + 5.25}h3.2M29.6 ${y + 7.9}h3.2`} />
              <circle class={(k ? 'fa-zap' : 'fa-go') + ' fa-blink'} style={`--d:${k * 0.6}s`} cx="9.7" cy={y + 1.7} r="0.6" />
            </g>
          ))}
          {/* the bridge that chains the two cards, and the lines down to the model */}
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M35 14.25h2.2v15.5H35" />
          <path class="fa-flow" pathLength="1" d="M35 14.25h2.2v15.5H35" />
          <path class="fa-flow" pathLength="1" style="--d:1.3s" d="M35 29.75h2.2v-15.5H35" />
          <path class="fa-h" d="M8 14.25H6v25.5h2M8 29.75H6" />
          <path class="fa-flow" pathLength="1" style="--d:0.6s" d="M8 14.25H6v25.5h2" />
          <rect class="fa-box" x="8" y="37.6" width="27" height="4.3" />
          <Spark x={10.6} y={39.75} />
          <path class="fa-m fa-s-web fa-draw" pathLength="1" style="--d:0.6s" d="M13.5 39.75h10" />
          <path class="fa-h" d="M26 39.75h7" />
        </>
      )}
      {id === '2-0' && (
        <>
          {/* Search: a query, and the result list with your page on top. */}
          <rect class="fa-box" x="4" y="6" width="35" height="6.5" />
          <circle class="fa-h" cx="8" cy="9" r="1.6" />
          <path class="fa-h" d="M9.2 10.2l1.5 1.5" />
          <path class="fa-m fa-s-web fa-draw" pathLength="1" d="M13 9.25h12" />
          <rect class="fa-fg wd-face__caret" x="26" y="7.6" width="0.8" height="3.3" />
          <rect class="fa-box" x="4" y="15.5" width="35" height="8.5" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:0.4s" d="M6.5 18.3h14" />
          <path class="fa-h" d="M6.5 21.2h24" />
          <circle class="fa-ring fa-ping" cx="35.5" cy="19.75" r="2.2" />
          <circle class="fa-zap" cx="35.5" cy="19.75" r="1" />
          <path class="fa-m" d="M6.5 28.6h11M6.5 37.6h13" />
          <path class="fa-h" d="M6.5 31.5h22M6.5 40.5h20" />
          <path class="fa-h fa-dash" d="M4 34.5h35M4 43.5h35" />
        </>
      )}
      {id === '2-1' && (
        <>
          {/* Content: a written page, with a heading, paragraphs and a marked quote. */}
          <rect class="fa-h" x="7" y="5" width="29" height="39" />
          <path class="fa-m fa-s-web fa-draw" pathLength="1" d="M10.5 11h16M10.5 14.5h10" />
          <path class="fa-h" d="M10.5 20h22M10.5 22.6h20M10.5 25.2h21" />
          {['M10.5 20h22', 'M10.5 22.6h20', 'M10.5 25.2h21'].map((d, k) => (
            <path key={d} class="fa-shim" pathLength="1" d={d} style={`--k:${k}`} />
          ))}
          <path class="fa-m fa-s-zap" d="M10.5 29v6" />
          <path class="fa-h" d="M13 30.4h17M13 33.2h13M10.5 38.5h22M10.5 41h9" />
          <rect class="fa-fg wd-face__caret" x="20.3" y="39.4" width="0.8" height="3.2" />
        </>
      )}
      {id === '2-2' && (
        <>
          {/* Email: an envelope arriving, and the three messages of a series. */}
          <rect class="fa-box" x="6" y="8" width="31" height="21" />
          <path class="fa-h" d="M6 29L16.5 17.5M37 29L26.5 17.5" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M6 8L21.5 20.5L37 8" />
          <circle class="fa-ring fa-ping" cx="37" cy="8" r="2.4" />
          <circle class="fa-zap" cx="37" cy="8" r="1.1" />
          <path class="fa-h" d="M9 38h25" />
          <path class="fa-flow" pathLength="1" d="M9 38h25" />
          <circle class="fa-go" cx="9" cy="38" r="1.6" />
          <circle class="fa-node" cx="21.5" cy="38" r="1.6" />
          <circle class="fa-node" cx="34" cy="38" r="1.6" />
          <path class="fa-h" d="M6 43h6M18.5 43h6M31 43h6" />
        </>
      )}
      {id === '2-3' && (
        <>
          {/* Measurement: visits by month, a trend over them, and where they came from. */}
          <path class="fa-h" d="M5 6V27H39" />
          {[6, 9, 7, 13, 11, 16].map((h, k) => (
            <rect key={k} class="fa-bar fa-web fa-dim" x={8 + k * 5} y={27 - h} width="3" height={h} style={`--k:${k}`} />
          ))}
          <path class="fa-m fa-s-zap fa-draw" pathLength="1" style="--d:0.5s" d="M9.5 19L14.5 16L19.5 18L24.5 12L29.5 14L34.5 9" />
          <circle class="fa-zap fa-pulse" cx="34.5" cy="9" r="1.1" />
          <circle class="fa-h" cx="12" cy="37.5" r="5.5" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M12 32A5.5 5.5 0 1 1 6.9 39.5" />
          <path class="fa-m fa-s-go" d="M22 34h4" />
          <path class="fa-m fa-s-zap" d="M22 37.5h4" />
          <path class="fa-m fa-s-web" d="M22 41h4" />
          <path class="fa-h" d="M28 34h10M28 37.5h8M28 41h9" />
        </>
      )}
      {id === '3-0' && <FaceArt i={3} />}
      {id === '3-1' && (
        <>
          {/* Domains and SSL: an address with its padlock, and the certificate behind it. */}
          <rect class="fa-box" x="4" y="7" width="35" height="7" />
          <rect class="fa-go" x="6.4" y="10" width="3.2" height="2.6" />
          <path class="fa-h fa-s-go" d="M7 10V9.1a1 1 0 0 1 2 0V10" />
          <path class="fa-m fa-s-web fa-draw" pathLength="1" d="M12 10.5h13" />
          <rect class="fa-h" x="8" y="19" width="27" height="20" />
          <path class="fa-h" d="M11.5 24h14M11.5 27h10M11.5 30h12" />
          <circle class="fa-ring fa-ping" cx="29" cy="31" r="4.6" />
          <circle class="fa-node" cx="29" cy="31" r="3.4" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:0.5s" d="M27.4 31l1.2 1.3 2.1-2.5" />
          <path class="fa-h" d="M27.5 34.4v4l1.5-1.2 1.5 1.2v-4" />
          <path class="fa-h fa-dash" d="M4 43.5h35" />
        </>
      )}
      {id === '3-2' && (
        <>
          {/* Updates: a list of releases, the newest going out now. */}
          <path class="fa-h" d="M9 9V40" />
          <path class="fa-flow" pathLength="1" d="M9 40V9" />
          {[10, 20, 30, 40].map((y, k) => (
            <g key={y}>
              <rect class="fa-box" x="14" y={y - 3} width="25" height="6" />
              <path class="fa-h" d={`M16.5 ${y}h${[11, 9, 12, 8][k]}`} />
              <circle class={k === 0 ? 'fa-zap fa-pulse' : 'fa-go'} cx="9" cy={y} r="1.6" />
            </g>
          ))}
          <path class="fa-m fa-s-zap fa-draw" pathLength="1" d="M30 10h6.5" />
          <path class="fa-m fa-s-go" d="M33 20h3.5M33 30h3.5M33 40h3.5" />
        </>
      )}
      {id === '3-3' && (
        <>
          {/* Backups: stored copies, the schedule that makes them, and the way back. */}
          <ellipse class="fa-box" cx="15" cy="11" rx="9" ry="3" />
          <path class="fa-h" d="M6 11v8c0 1.7 4 3 9 3s9-1.3 9-3v-8M6 19v8c0 1.7 4 3 9 3s9-1.3 9-3v-8M6 27v8c0 1.7 4 3 9 3s9-1.3 9-3v-8" />
          {[16.5, 24.5, 32.5].map((y, k) => (
            <circle key={y} class="fa-go fa-blink" style={`--d:${k * 0.5}s`} cx="9" cy={y} r="0.8" />
          ))}
          <circle class="fa-node" cx="33" cy="13" r="5" />
          <path class="fa-m" d="M33 10v3l2 1.5" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M33 20v14h-6.5" />
          <path class="fa-flow" pathLength="1" d="M33 20v14h-6.5" />
          <path class="fa-go" d="M27 32.2v3.6L24.4 34z" />
          <path class="fa-h fa-dash" d="M4 43.5h35" />
        </>
      )}
      {id === '4-0' && (
        <>
          {/* Site assistants: a question, an answer, and the pages the answer came from. */}
          <rect class="fa-box" x="17" y="6" width="22" height="7" />
          <path class="fa-h" d="M20 9.5h15" />
          <rect class="fa-box" x="4" y="17" width="27" height="13.5" />
          <Spark x={7} y={21.3} />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M10.5 21h14" />
          <path class="fa-h" d="M7 24.6h20M7 27.4h15" />
          {[4, 14.5, 25].map((x, k) => (
            <g key={x}>
              <rect class="fa-h" x={x} y="33.5" width="9" height="4" />
              <path class={['fa-h', 'fa-s-web', 'fa-blink'].join(' ')} style={`--d:${k * 0.4}s`} d={`M${x + 2} 35.5h5`} />
            </g>
          ))}
          <rect class="fa-box" x="4" y="40.5" width="35" height="4.5" />
          <path class="fa-h" d="M6.5 42.75h11" />
          <rect class="fa-fg wd-face__caret" x="18.4" y="41.4" width="0.8" height="2.7" />
        </>
      )}
      {id === '4-1' && (
        <>
          {/* Content help: a rough draft becomes a clean page, and a person signs it off. */}
          <rect class="fa-h" x="4" y="8" width="15" height="22" />
          <path class="fa-h fa-dash" d="M6.5 13h10M6.5 16h8M6.5 19h10M6.5 22h7" />
          <Spark x={16} y={11} />
          <rect class="fa-box" x="24" y="8" width="15" height="22" />
          <path class="fa-m fa-s-web fa-draw" pathLength="1" style="--d:0.5s" d="M26.5 13h8" />
          <path class="fa-h" d="M26.5 16.5h10M26.5 19.3h9M26.5 22.1h10" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M19.5 19h4" />
          <path class="fa-flow" pathLength="1" d="M19.5 19h4" />
          <path class="fa-h" d="M31.5 30v3.5M5 36h12M5 39h9" />
          <circle class="fa-ring fa-ping" cx="31.5" cy="37.5" r="5.2" />
          <circle class="fa-node" cx="31.5" cy="37.5" r="4" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:1s" d="M29.6 37.5l1.4 1.5 2.5-3" />
        </>
      )}
      {id === '4-2' && (
        <>
          {/* Back-office tasks: incoming items, each routed to the tray it belongs in. */}
          {[8, 14, 20, 26].map((y) => (
            <rect key={y} class="fa-box" x="4" y={y} width="11" height="4" />
          ))}
          <path class="fa-h" d="M15 10H21V11.5H28M15 16H23V23.5H28M15 22H21V35.5H28M15 28H21" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M15 16H23V23.5H28" />
          <path class="fa-flow" pathLength="1" d="M15 10H21V11.5H28" />
          <path class="fa-flow" pathLength="1" style="--d:0.8s" d="M15 16H23V23.5H28" />
          <path class="fa-flow" pathLength="1" style="--d:1.6s" d="M15 22H21V35.5H28" />
          {([[7, 'fa-go'], [19, 'fa-zap'], [31, 'fa-web']] as const).map(([y, c]) => (
            <g key={c}>
              <rect class="fa-h" x="28" y={y} width="11" height="9" />
              <rect class={c} x="30" y={y + 2} width="2.4" height="2.4" />
              <path class="fa-h" d={`M30 ${y + 6.6}h7`} />
            </g>
          ))}
          <path class="fa-h" d="M4 36h11M4 39h8M4 42h10" />
        </>
      )}
      {id === '4-3' && (
        <>
          {/* Guardrails: a fenced area, what is let in, what is stopped, and the switches that decide. */}
          <rect class="fa-h fa-dash" x="9" y="8" width="25" height="24" />
          <path class="fa-box" d="M21.5 11.5l7 2.5v5.5c0 4.5-3 7.3-7 9-4-1.7-7-4.5-7-9v-5.500z" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M18.4 20l2.2 2.4 4-4.8" />
          <path class="fa-h" d="M2.5 14h5M2.5 26h5M40.5 20H34" />
          <path class="fa-flow" pathLength="1" d="M40.5 20H34" />
          <rect class="fa-ca" x="8.2" y="12.6" width="1.6" height="2.8" />
          <rect class="fa-ca" x="8.2" y="24.6" width="1.6" height="2.8" />
          <circle class="fa-go fa-pulse" cx="34" cy="20" r="1.1" />
          <rect class="fa-box" x="9" y="36.1" width="6" height="2.8" />
          <circle class="fa-go" cx="13.4" cy="37.5" r="1" />
          <rect class="fa-box" x="9" y="40.6" width="6" height="2.8" />
          <circle class="fa-node" cx="10.6" cy="42" r="1" />
          <path class="fa-h" d="M17.5 37.500h13M17.5 42h10" />
        </>
      )}
    </>
  );
};
