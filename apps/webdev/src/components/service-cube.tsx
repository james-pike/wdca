import { component$, useContext, useVisibleTask$ } from '@builder.io/qwik';
import { SERVICES } from './sections/services';
import { ServiceTabContext } from './service-tab';
import { FACES, Face } from './shapes';

/* Where the cube's faces sit in its 100-unit drawing, as transforms that lay
   flat artwork onto each face (u runs 0 to 43 across, v 0 to 48 down). */
const ON_LEFT = 'matrix(1 0.5116 0 1 7 27)';
const ON_RIGHT = 'matrix(1 -0.5116 0 1 50 49)';
/* The top face, as a 48-unit square read from its back corner. */
const ON_TOP = 'matrix(0.896 0.458 -0.896 0.458 50 5)';

/**
 * The line drawing for one service (0 to 4, in the order of the tabs), or the
 * schedule (5). Drawn in a 43 by 48 box. Shared by the hero cube's right face,
 * the service pages and the questions.
 */
export const FaceArt = ({ i }: { i: number }) => (
  <>
    {i === 0 && (
      <>
        {/* Swatches, a big type specimen, and a pen-tool curve under them. */}
        <rect class="fa-web" x="4" y="5" width="4" height="4" />
        <rect class="fa-go" x="9" y="5" width="4" height="4" />
        <rect class="fa-zap" x="14" y="5" width="4" height="4" />
        <rect class="fa-ca" x="19" y="5" width="4" height="4" />
        <path class="fa-h" d="M27 6h12M27 8.4h7" />
        <path class="fa-h fa-dash" d="M4 13.2h35M4 24h35" />
        <text class="wd-face__big" x="4" y="24">
          Aa
        </text>
        <path class="fa-h" d="M27 17h12M27 19.6h12M27 22.2h8" />
        <rect class="fa-h" x="4" y="28" width="35" height="15" />
        <path class="fa-h fa-sway" d="M7 40L14 30M36 31L29 41" />
        <path class="fa-m fa-s-web fa-draw" pathLength="1" d="M7 40C14 30 29 41 36 31" />
        <path class="fa-flow" pathLength="1" d="M7 40C14 30 29 41 36 31" />
        <rect class="fa-fg" x="6.1" y="39.1" width="1.8" height="1.8" />
        <rect class="fa-fg" x="35.1" y="30.1" width="1.8" height="1.8" />
        <circle class="fa-zap fa-pulse" cx="14" cy="30" r="0.9" />
        <circle class="fa-zap fa-pulse" cx="29" cy="41" r="0.9" style="--d:0.8s" />
      </>
    )}
    {i === 1 && (
      <>
        {/* An editor window: line numbers, indented tokens, a caret. */}
        <rect class="fa-h" x="4" y="5" width="35" height="38" />
        <path class="fa-h" d="M4 10.4h35M8.4 10.4V43" />
        <circle class="fa-ca" cx="6.6" cy="7.7" r="0.7" />
        <circle class="fa-zap" cx="8.9" cy="7.7" r="0.7" />
        <circle class="fa-go" cx="11.2" cy="7.7" r="0.7" />
        <path class="fa-h" d="M5.4 14.5h1.6M5.4 18.7h1.6M5.4 22.9h1.6M5.4 27.1h1.6M5.4 31.3h1.6M5.4 35.5h1.6M5.4 39.7h1.6" />
        <path class="fa-m fa-s-zap fa-draw" pathLength="1" style="--d:0s;--t:2.6s" d="M10.5 14.5h5M10.5 39.7h3" />
        <path class="fa-m fa-draw" pathLength="1" style="--d:0.15s;--t:2.2s" d="M16.8 14.5h8M20.6 18.7h10M16.5 22.9h6M16.5 27.1h11M18.8 35.5h5" />
        <path class="fa-m fa-s-web fa-draw" pathLength="1" style="--d:0.4s;--t:1.8s" d="M13.5 18.7h6M13.5 35.5h4.2" />
        <path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:0.8s;--t:1.2s" d="M23.8 22.9h9.5M16.5 31.3h7" />
        <rect class="fa-fg wd-face__caret" x="14.6" y="37.9" width="0.8" height="3.6" />
      </>
    )}
    {i === 2 && (
      <>
        {/* Visits over time: a plotted line, its area, one marked point. */}
        <path class="fa-h" d="M6 5V40H40M13 40v1.4M20 40v1.4M27 40v1.4M34 40v1.4" />
        <path class="fa-h fa-dash" d="M6 14h34M6 23h34M6 32h34" />
        <path class="fa-area fa-rise" d="M6 34L13 30L20 31L27 22L34 17L40 9V40H6z" />
        <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M6 34L13 30L20 31L27 22L34 17L40 9" />
        <path class="fa-flow" pathLength="1" d="M6 34L13 30L20 31L27 22L34 17L40 9" />
        <path class="fa-h" d="M34 17V40" />
        <circle class="fa-ring fa-ping" cx="34" cy="17" r="2.4" />
        <circle class="fa-zap" cx="34" cy="17" r="1.1" />
        <rect class="fa-box" x="17" y="6" width="12" height="6" />
        <path class="fa-m fa-s-zap" d="M18.6 8h4" />
        <path class="fa-h" d="M18.6 10.2h8.6M29 9l3.6 6" />
        <path class="fa-h" d="M6 44h8M17 44h5M25 44h9" />
      </>
    )}
    {i === 3 && (
      <>
        {/* The edge network over a globe, with two servers under it. */}
        <circle class="fa-h" cx="21.5" cy="19" r="13.5" />
        <ellipse class="fa-h" cx="21.5" cy="19" rx="5.6" ry="13.5" />
        <path class="fa-h" d="M8 19h27M10.3 11.6h22.4M10.3 26.4h22.4" />
        <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M12.5 14.5Q21 4.5 30.5 13M14.5 25.5Q24 31 30.5 13M12.5 14.5Q11 21 14.5 25.5" />
        <path class="fa-flow" pathLength="1" d="M12.5 14.5Q21 4.5 30.5 13" />
        <path class="fa-flow" pathLength="1" style="--d:1.3s" d="M14.5 25.5Q24 31 30.5 13" />
        <circle class="fa-go" cx="12.5" cy="14.5" r="1.2" />
        <circle class="fa-go" cx="14.5" cy="25.5" r="1.2" />
        <circle class="fa-ring fa-ping" cx="30.5" cy="13" r="2.4" />
        <circle class="fa-zap" cx="30.5" cy="13" r="1.2" />
        {[36, 41].map((y, n) => (
          <g key={y}>
            <rect class="fa-box" x="4" y={y} width="35" height="3.8" />
            <circle class={n ? 'fa-zap fa-blink' : 'fa-go fa-blink'} style={`--d:${n * 0.7}s`} cx="6.4" cy={y + 1.9} r="0.75" />
            <path class="fa-h" d={`M9 ${y + 1.9}h12`} />
            <path class="fa-m" d={`M30 ${y + 1.9}h1.4M32.4 ${y + 1.9}h1.4M34.8 ${y + 1.9}h1.4`} />
          </g>
        ))}
      </>
    )}
    {i === 4 && (
      <>
        {/* A small network with one lit path, over a prompt line. */}
        <path class="fa-h" d="M8 10L21.5 7M8 10L21.5 16M8 10L21.5 25M8 10L21.5 34M8 20L21.5 7M8 20L21.5 16M8 20L21.5 25M8 20L21.5 34M8 30L21.5 7M8 30L21.5 16M8 30L21.5 25M8 30L21.5 34M21.5 7L35 14M21.5 7L35 27M21.5 16L35 14M21.5 16L35 27M21.5 25L35 14M21.5 25L35 27M21.5 34L35 14M21.5 34L35 27" />
        <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M8 20L21.5 16L35 27" />
        <path class="fa-flow" pathLength="1" d="M8 20L21.5 16L35 27" />
        <circle class="fa-node" cx="8" cy="10" r="1.5" />
        <circle class="fa-go" cx="8" cy="20" r="1.5" />
        <circle class="fa-node" cx="8" cy="30" r="1.5" />
        <circle class="fa-node" cx="21.5" cy="7" r="1.5" />
        <circle class="fa-zap fa-pulse" cx="21.5" cy="16" r="1.5" />
        <circle class="fa-node" cx="21.5" cy="25" r="1.5" />
        <circle class="fa-node" cx="21.5" cy="34" r="1.5" />
        <circle class="fa-node" cx="35" cy="14" r="1.5" />
        <circle class="fa-go fa-pulse" style="--d:0.6s" cx="35" cy="27" r="1.5" />
        <rect class="fa-box" x="4" y="39" width="35" height="5" />
        <path class="fa-zap" d="M7 39.9l0.5 1.1 1.1 0.5-1.1 0.5-0.5 1.1-0.5-1.1-1.1-0.5 1.1-0.5z" />
        <path class="fa-h" d="M10.4 41.5h13" />
        <rect class="fa-fg wd-face__caret" x="24.4" y="40" width="0.8" height="3" />
      </>
    )}
    {i === 5 && (
      <>
        {/* A schedule: four stages, one after another, and a clock. */}
        <path class="fa-h" d="M4 9h35M4 9v34M4 43h35" />
        <path class="fa-h fa-dash" d="M12.75 9v34M21.5 9v34M30.25 9v34" />
        <path class="fa-m fa-s-web fa-draw" pathLength="1" style="--d:0s;--t:0.7s" d="M6 15h9" />
        <path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:0.4s;--t:0.7s" d="M13 22h11" />
        <path class="fa-m fa-s-zap fa-draw" pathLength="1" style="--d:0.8s;--t:0.7s" d="M22 29h10" />
        <path class="fa-m fa-draw" pathLength="1" style="--d:1.2s;--t:0.7s" d="M30 36h7" />
        <path class="fa-flow" pathLength="1" d="M6 15h9v7h9v7h8v7h5" />
        <circle class="fa-node" cx="34" cy="10" r="5.4" />
        <path class="fa-m" d="M34 6.8V10l2.2 1.6" />
        <circle class="fa-ring fa-ping" cx="37" cy="36" r="2.4" />
        <circle class="fa-zap" cx="37" cy="36" r="1.1" />
      </>
    )}
  </>
);

/** A drawing on its own plotted panel, outside the cube. */
export const FacePic = ({ i, class: cls }: { i: number; class?: string }) => (
  <svg viewBox="0 0 43 48" class={['wd-facepic wd-face is-on', cls]} aria-hidden="true">
    <path class="tickmarks" d="M1.5 5V1.5H5M38 1.5h3.5V5M1.5 43v3.5H5M38 46.5h3.5V43" />
    <g class="wd-face__art">
      <FaceArt i={i} />
    </g>
  </svg>
);

/**
 * One solid per service. Each has its faces, and where the three pieces of
 * content sit on it: `left` takes the list, `right` the drawing (Design swaps
 * the two, so its drawing faces left), `top` the
 * "Good for" line (or nothing, where the solid has no room for it).
 */
const NONE = 'scale(0)';

/** Development: three hexagonal layers with a gap between them, lowest first. */
const r1 = (n: number) => Math.round(n * 10) / 10;
const HEX_STACK: [string, string][] = [2, 1, 0].flatMap((n) => {
  const h = 11;
  const o = n * (h + 9.4);
  return [
    // an opaque backing, so the layer below does not show through this one
    ['bk', `M8 ${r1(22 + o)}L29 ${r1(3.8 + o)}H71L92 ${r1(22 + o)}V${r1(22 + o + h)}L71 ${r1(40.2 + o + h)}H29L8 ${r1(22 + o + h)}z`],
    ['t', `M92 ${r1(22 + o)}L71 ${r1(40.2 + o)}H29L8 ${r1(22 + o)} 29 ${r1(3.8 + o)}H71z`],
    ['l', `M8 ${r1(22 + o)}L29 ${r1(40.2 + o)}V${r1(40.2 + o + h)}L8 ${r1(22 + o + h)}z`],
    ['f', `M29 ${r1(40.2 + o)}H71V${r1(40.2 + o + h)}H29z`],
    ['r', `M71 ${r1(40.2 + o)}L92 ${r1(22 + o)}V${r1(22 + o + h)}L71 ${r1(40.2 + o + h)}z`],
  ] as [string, string][];
});
/** The sphere's meridians, by longitude: each swings between two widths as it turns. */
const MERIDIANS = [-66, -44, -22, 0, 22, 44, 66].map((deg) => {
  const at = (d: number) => Math.sin((d * Math.PI) / 180).toFixed(3);
  return `--a:${at(deg - 7)};--b:${at(deg + 7)}`;
});
const BODIES: {
  name: string;
  faces: [string, string][];
  top: string;
  left: string;
  right: string;
  wrap?: string;
  extra?: string;
  lines?: string;
  /** Drawn as a shaded, dotted sphere that turns slowly, not from flat faces. */
  sphere?: boolean;
}[] = [
  // Design: the cube.
  { name: 'cube', faces: FACES.cube, top: ON_TOP, left: ON_LEFT, right: ON_RIGHT },
  // Development: a six-sided prism. The list is on its front wall, the drawing lies on top.
  { name: 'hex', faces: HEX_STACK, top: NONE, left: 'matrix(0.93 0 0 0.93 30.5 44.5)', right: 'matrix(0.93 0 0 0.66 30 6)' },
  // Marketing: a block with a second one stepped up on its corner.
  { name: 'step', faces: FACES.cube, wrap: 'translate(9 18) scale(0.82)', extra: 'translate(55 -21) scale(0.44)', top: ON_TOP, left: ON_LEFT, right: ON_RIGHT },
  // Hosting: a drum. List and drawing sit side by side on its front, the line on its lid.
  { name: 'cyl', faces: FACES.cyl, top: 'matrix(0.8 0 0 0.36 31 7.5)', left: 'matrix(0.78 0 0 0.78 14 42)', right: 'matrix(0.78 0 0 0.78 53 42)' },
  // AI: a sphere.
  {
    name: 'ball',
    sphere: true,
    wrap: 'translate(8 11) scale(0.84)',
    faces: [
      ['r', 'M5 51A45 45 0 1 0 95 51A45 45 0 1 0 5 51z'],
      ['t', 'M10.2 30A45 45 0 0 1 89.8 30A52 16 0 0 1 10.2 30z'],
    ],
    lines: 'M5 51A45 14 0 0 0 95 51M50 6A20 45 0 0 0 50 96M50 6A20 45 0 0 1 50 96',
    top: 'matrix(0.62 0 0 0.62 35.5 6)',
    left: 'matrix(0.68 0 0 0.68 18 37)',
    right: 'matrix(0.68 0 0 0.68 53 37)',
  },
];

/**
 * The big cube beside the tabs. Its left face names the selected service and
 * lists what is in it; its right face carries a small drawing of the work.
 */
/**
 * The hero cube. Its left face names the selected service and lists what is in
 * it; its right face carries a small drawing of the work. The hero's service strip and the
 * Services section share the same tab, so they stay in step, and each
 * change gives the cube a small tumble.
 */
export const HeroCube = component$(() => {
  const tab = useContext(ServiceTabContext);
  const active = tab.value ?? 0;
  /* In light motion the solid only moves while it is "awake": for a few
     seconds after the page loads or a tab is picked (and while hovered, in CSS). */
  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(({ track, cleanup }) => {
    track(() => tab.value);
    const hero = document.querySelector('.wd-hero');
    if (!hero) return;
    hero.classList.add('is-awake');
    const t = setTimeout(() => hero.classList.remove('is-awake'), 6000);
    cleanup(() => clearTimeout(t));
  });
  return (
    <div class="wd-hero-cubewrap">
      <svg viewBox="0 0 100 102" class={`wd-solid wd-solid--cube wd-hero-cube is-r${active}`} aria-hidden="true">
        {SERVICES.map((s, i) => {
          const b = BODIES[i] ?? BODIES[0];
          return (
          <g key={s.name} class={['wd-body', `wd-body--${b.name}`, active === i && 'is-on']}>
          <g transform={b.wrap}>
          <g class="wd-body__faces">
            {b.sphere ? (
              <g class="wd-sphere">
                <circle class="wd-sphere__body" cx="50" cy="51" r="45" />
                <g mask="url(#wdm-ball)" clip-path="url(#wdc-ball)">
                  <rect class="wd-sphere__dots" x="-5" y="0" width="110" height="102" />
                </g>
                <g clip-path="url(#wdc-ball)">
                  <g class="wd-sphere__spin">
                    <path class="lat" d="M5 51A45 13 0 0 0 95 51M11 29A39 11 0 0 0 89 29M11 73A39 11 0 0 0 89 73" />
                    {MERIDIANS.map((v) => (
                      <path key={v} class="mer" d="M50 6A45 45 0 0 1 50 96" style={v} />
                    ))}
                  </g>
                </g>
                <circle class="wd-sphere__shine" cx="50" cy="51" r="45" />
                <circle class="wd-sphere__rim" cx="50" cy="51" r="45" />
              </g>
            ) : (
              b.faces.map(([face, d]) =>
                face === 'bk' ? <path key={face + d} class="wd-body__back" d={d} /> : <Face key={face + d} face={face} d={d} />,
              )
            )}
            {b.extra && (
              <g transform={b.extra}>
                {FACES.cube.map(([face, d]) => (
                  <Face key={face} face={face} d={d} />
                ))}
              </g>
            )}
            {b.lines && !b.sphere && <path class="wd-body__line" d={b.lines} />}
          </g>
          <g class={['wd-face', active === i && 'is-on']}>
            {/* Top face: who the service suits, over a faint plotted grid. */}
            <g class="wd-turn wd-turn--t">
            <g transform={b.top} class="wd-face__top">
              <path class="grid" d="M8 0v48M16 0v48M24 0v48M32 0v48M40 0v48M0 8h48M0 16h48M0 24h48M0 32h48M0 40h48" />
              <rect class="cellhi" x={8 + ((i * 2) % 4) * 8} y={8 + (i % 3) * 8} width="8" height="8" />
              <rect class="cellhi2" x={24 - ((i * 3) % 3) * 8} y={32 - (i % 2) * 8} width="8" height="8" />
              <text class="wd-face__kicker" x="5" y="22" style="--i:0;--n:8">
                Good for
              </text>
              {(() => {
                const words = s.fits.split(' ');
                const cut = Math.ceil(words.length / 2);
                return [words.slice(0, cut).join(' '), words.slice(cut).join(' ')].map((line, n) => (
                  <text key={n} class="wd-face__fits" x="5" y={27.5 + n * 4.6} style={`--i:${n + 1};--n:${line.length}`}>
                    {line}
                  </text>
                ));
              })()}
            </g>
            </g>
            <g class={['wd-turn', i === 0 ? 'wd-turn--r' : 'wd-turn--l']}>
            <g transform={i === 0 ? b.right : b.left}>
              <path class="tickmarks" d="M1.5 5V1.5H5M38 1.5h3.5V5M1.5 43v3.5H5M38 46.5h3.5V43" />
              <path class="rule" d="M4 13.6h35" />
              <text class="wd-face__title" x="4" y="11" style="--i:0;--n:12">
                {s.name}
              </text>
              {/* The count shares the title's line, so it steps aside for a long name. */}
              {s.name.length < 10 && (
                <text class="wd-face__count" x="39" y="11" text-anchor="end" style="--i:0;--n:6">
                  {`0${i + 1} / 05`}
                </text>
              )}
              {s.items.slice(0, 4).map(([title], n) => (
                <g key={title}>
                  <rect class="wd-face__tick" x="4" y={17.5 + n * 6.2} width="1" height="2.2" />
                  <text class="wd-face__item" x="6.6" y={19.6 + n * 6.2} style={`--i:${n + 1};--n:${title.length}`}>
                    {title}
                  </text>
                  {n < 3 && <path class="rule" d={`M4 ${22.2 + n * 6.2}h35`} />}
                </g>
              ))}
              <path class="rule" d="M4 41.4h35" />
              {SERVICES.map((_, n) => (
                <rect key={n} class={n === i ? 'wd-face__pip is-on' : 'wd-face__pip'} x={4 + n * 2.6} y="43.2" width="1.7" height="1.7" />
              ))}
              <text class="wd-face__count" x="39" y="44.8" text-anchor="end" style="--i:5;--n:10">
                webdev.ca
              </text>
            </g>
            </g>
            <g class={['wd-turn', i === 0 ? 'wd-turn--l' : 'wd-turn--r']}>
            <g transform={i === 0 ? b.left : b.right}>
              <path class="tickmarks" d="M1.5 5V1.5H5M38 1.5h3.5V5M1.5 43v3.5H5M38 46.5h3.5V43" />
              <path class="grid" d="M0 12h43M0 24h43M0 36h43M10.75 0v48M21.5 0v48M32.25 0v48" />
              <g class="wd-face__art">
                <FaceArt i={i} />
              </g>
            </g>
            </g>
          </g>
          </g>
          </g>
          );
        })}
      </svg>
    </div>
  );
});
