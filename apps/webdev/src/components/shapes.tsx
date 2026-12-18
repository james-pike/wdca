import { component$ } from '@builder.io/qwik';
import { CubeFaces } from './logo';

/**
 * Background shapes for a section.
 *
 * Flat pieces: `sq` is a tinted band on the page's shared column lines and
 * `rule` is a hairline of the route that wires the sections together.
 *
 * Solid pieces (`cube`, `slab`, `pyr`, `cyl`, `ball`) are drawn in isometric
 * view with a lit top, a mid left face and a dark right face. That is all the
 * "3D" there is: three flat polygons, or one gradient for the ball. No canvas,
 * no WebGL and no images, so it costs nothing to load.
 *
 * `t` is the tone, `s` the box (solids take a width; height follows), and
 * `f` makes a small solid drift up and down.
 */
export type Shape = {
  k: 'sq' | 'rule' | 'ring' | 'cube' | 'col' | 'hex' | 'oct' | 'wedge' | 'tube' | 'cone' | 'slab' | 'pyr' | 'cyl' | 'ball';
  t?: 'web' | 'zap' | 'ca' | 'soft' | 'fade-d' | 'fade-u' | 'jog';
  f?: 1 | 2 | 3;
  /** Live: lifted above the page so its faces can be hovered. */
  h?: 1;
  s: Record<string, string>;
};

const BOX: Record<string, string> = {
  cube: '0 0 100 102',
  hex: '0 0 100 96',
  oct: '0 0 100 100',
  wedge: '0 0 100 102',
  tube: '0 0 100 70',
  cone: '0 0 100 96',
  col: '0 0 100 150',
  slab: '0 0 100 66',
  pyr: '0 0 100 100',
  cyl: '0 0 100 100',
};

/** Face outlines per solid: t is the lit top, l the left side, r the dark right. */
export const FACES: Record<string, [string, string][]> = {
  // Six-sided prism: three walls show, lit from the left.
  hex: [
    ['t', 'M92 22L71 40.2H29L8 22 29 3.8H71z'],
    ['l', 'M8 22L29 40.2V92L8 73.8z'],
    ['f', 'M29 40.2H71V92H29z'],
    ['r', 'M71 40.2L92 22V73.8L71 92z'],
  ],
  // Octahedron: two pyramids base to base.
  oct: [
    ['t', 'M50 4L8 50 50 62z'],
    ['l', 'M50 4L92 50 50 62z'],
    ['f', 'M8 50L50 62V96z'],
    ['r', 'M92 50L50 62V96z'],
  ],
  // Wedge: a cube cut along its diagonal, leaving one long slope.
  wedge: [
    ['t', 'M7 27L50 5 93 75 50 97z'],
    ['l', 'M7 27L50 97 7 75z'],
  ],
  // Tube: a short hollow cylinder. The top is a ring; the bore is in shadow.
  tube: [
    ['r', 'M26 20A24 8 0 0 0 74 20A24 8 0 0 0 26 20z'],
    ['t', 'M8 20A42 14 0 0 0 92 20A42 14 0 0 0 8 20zM26 20A24 8 0 0 1 74 20A24 8 0 0 1 26 20z'],
    ['l', 'M8 20V50A42 14 0 0 0 50 64V34A42 14 0 0 1 8 20z'],
    ['f', 'M92 20V50A42 14 0 0 1 50 64V34A42 14 0 0 0 92 20z'],
  ],
  cone: [
    ['l', 'M50 5L8 80A42 14 0 0 0 50 94z'],
    ['r', 'M50 5L92 80A42 14 0 0 1 50 94z'],
  ],
  col: [
    ['t', 'M50 5L93 27 50 49 7 27z'],
    ['l', 'M7 27L50 49V145L7 123z'],
    ['r', 'M93 27V123L50 145V49z'],
  ],
  cube: [
    ['t', 'M50 5L93 27 50 49 7 27z'],
    ['l', 'M7 27L50 49V97L7 75z'],
    ['r', 'M93 27V75L50 97V49z'],
  ],
  slab: [
    ['t', 'M50 5L93 27 50 49 7 27z'],
    ['l', 'M7 27L50 49V63L7 41z'],
    ['r', 'M93 27V41L50 63V49z'],
  ],
  pyr: [
    ['l', 'M50 5L7 72 50 96z'],
    ['r', 'M50 5L93 72 50 96z'],
  ],
  cyl: [
    ['l', 'M8 20V80A42 14 0 0 0 50 94V34A42 14 0 0 1 8 20z'],
    ['r', 'M50 34A42 14 0 0 0 92 20V80A42 14 0 0 1 50 94z'],
    ['t', 'M8 20A42 14 0 1 0 92 20A42 14 0 1 0 8 20z'],
  ],
};

/**
 * `mode` turns the layer into a scene: one of several illustrations stacked in
 * the same place, of which only the one marked "scene-on" is shown.
 */
export const Shapes = component$<{ items: Shape[]; mode?: 'scene' | 'scene-on' }>(({ items, mode }) => {
  return (
    <div class={['wd-shapes', mode && 'wd-scene', mode === 'scene-on' && 'is-on']} aria-hidden="true">
      {items.map((x, i) => {
        const cls = [x.t && `is-${x.t}`, x.f && `wd-float-${x.f}`, x.h && 'wd-solid--live'];
        if (x.k === 'sq' || x.k === 'rule' || x.k === 'ring') {
          return <i key={i} class={['wd-sh', `wd-sh--${x.k}`, ...cls]} style={x.s} />;
        }
        if (x.k === 'ball') {
          return <i key={i} class={['wd-solid', 'wd-solid--ball', ...cls]} style={x.s} />;
        }
        return (
          <svg key={i} viewBox={BOX[x.k]} class={['wd-solid', `wd-solid--${x.k}`, ...cls]} style={x.s}>
            {FACES[x.k].map(([face, d]) => (
              <>
                <path class={face} d={d} />
                {/* The same face again, carrying its dot screen. */}
                <path class={`${face} o`} d={d} />
                {/* And once more for the coloured screen, which fades in on hover. */}
                <path class={`${face} on`} d={d} />
              </>
            ))}
          </svg>
        );
      })}
    </div>
  );
});

/**
 * Dot screens for the faces of the solids, defined once per page. Each one is
 * skewed to lie along its face, so the dots follow the solid's perspective:
 * an offset grid on top, a fine square grid on the left, tight rows on the
 * right. The "-on" set is what a face shows while the pointer is on it.
 */
const DEFS = `<radialGradient id="wdg-ball" cx="0.36" cy="0.3" r="0.8"><stop offset="0" style="stop-color:var(--pg1)"/><stop offset="0.5" style="stop-color:var(--pg2)"/><stop offset="1" style="stop-color:var(--nb10)"/></radialGradient>
<radialGradient id="wdg-ballshade" cx="0.36" cy="0.3" r="0.78"><stop offset="0.55" style="stop-color:var(--nb39)" stop-opacity="0"/><stop offset="1" style="stop-color:var(--nb39)" stop-opacity="0.72"/></radialGradient>
<radialGradient id="wdg-ballrim" cx="0.5" cy="0.5" r="0.5"><stop offset="0.86" style="stop-color:var(--pg3)" stop-opacity="0"/><stop offset="1" style="stop-color:var(--pg3)" stop-opacity="0.38"/></radialGradient>
<radialGradient id="wdg-ballshine" cx="0.3" cy="0.22" r="0.26"><stop offset="0" stop-color="#dfe8ff" stop-opacity="0.34"/><stop offset="1" stop-color="#dfe8ff" stop-opacity="0"/></radialGradient>
<radialGradient id="wdg-ballfade" cx="0.36" cy="0.3" r="0.8"><stop offset="0.2" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0.15"/></radialGradient>
<mask id="wdm-ball"><circle cx="50" cy="51" r="45" fill="url(#wdg-ballfade)"/></mask>
<clipPath id="wdc-ball"><circle cx="50" cy="51" r="45"/></clipPath>
<pattern id="wdd-ball" width="0.53" height="0.53" patternUnits="userSpaceOnUse"><circle cx="0.265" cy="0.265" r="0.08" style="fill:var(--pgdot)"/></pattern>
<linearGradient id="wdg-bw" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" style="stop-color:var(--pg4)"/><stop offset="1" style="stop-color:var(--pg5)"/></linearGradient>
<linearGradient id="wdg-bd" x1="1" y1="0" x2="0.65" y2="1"><stop offset="0" stop-color="#d7dff8"/><stop offset="1" stop-color="#aab7e2"/></linearGradient>
<linearGradient id="wdg-bc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bb2e3c"/><stop offset="1" stop-color="#8f1f2e"/></linearGradient>
<linearGradient id="wdg-brand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.22"/><stop offset="0.55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.28"/></linearGradient>
<linearGradient id="wdg-t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="wdgs-t1"/><stop offset="1" class="wdgs-t2"/></linearGradient>
<linearGradient id="wdg-l" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" class="wdgs-l1"/><stop offset="1" class="wdgs-l2"/></linearGradient>
<linearGradient id="wdg-r" x1="0" y1="0" x2="-0.25" y2="1"><stop offset="0" class="wdgs-r1"/><stop offset="1" class="wdgs-r2"/></linearGradient>
<pattern id="wdd-ct" width="1.5" height="1.5" patternUnits="userSpaceOnUse" patternTransform="matrix(0.896 0.458 -0.896 0.458 50 5)"><circle cx="0.75" cy="0.75" r="0.3" style="fill:var(--pgdot)"/></pattern>
<pattern id="wdd-cl" width="1.5" height="1.5" patternUnits="userSpaceOnUse" patternTransform="matrix(1 0.5116 0 1 7 27)"><circle cx="0.75" cy="0.75" r="0.24" style="fill:var(--pgdot)"/></pattern>
<pattern id="wdd-cr" width="1.5" height="1.5" patternUnits="userSpaceOnUse" patternTransform="matrix(1 -0.5116 0 1 50 49)"><circle cx="0.75" cy="0.75" r="0.24" style="fill:var(--pgdot)"/></pattern>
<linearGradient id="wdg-xt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--pg6)"/><stop offset="0.55" style="stop-color:var(--pg7)"/><stop offset="1" style="stop-color:var(--pg8)"/></linearGradient>
<linearGradient id="wdg-xl" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" style="stop-color:var(--pg9)"/><stop offset="1" style="stop-color:var(--nb40)"/></linearGradient>
<linearGradient id="wdg-xf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--pg10)"/><stop offset="1" style="stop-color:var(--nb41)"/></linearGradient>
<linearGradient id="wdg-xr" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" style="stop-color:var(--pg11)"/><stop offset="1" style="stop-color:var(--nb42)"/></linearGradient>
<linearGradient id="wdg-xa0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2b53a" stop-opacity="0.75"/><stop offset="1" stop-color="#f2b53a" stop-opacity="0.2"/></linearGradient>
<linearGradient id="wdg-xa1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--pg12)" stop-opacity="0.85"/><stop offset="1" style="stop-color:var(--pg12)" stop-opacity="0.25"/></linearGradient>
<linearGradient id="wdg-xa2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3fd0c4" stop-opacity="0.7"/><stop offset="1" stop-color="#3fd0c4" stop-opacity="0.18"/></linearGradient>
<pattern id="wdd-ct2" width="0.53" height="0.53" patternUnits="userSpaceOnUse" patternTransform="matrix(0.8958 0.2812 -0.8958 0.2812 50 10.5)"><circle cx="0.265" cy="0.265" r="0.09" style="fill:var(--pgdot)"/></pattern>
<pattern id="wdd-cl2" width="0.53" height="0.53" patternUnits="userSpaceOnUse" patternTransform="matrix(1 0.3140 0 1 0 0)"><circle cx="0.265" cy="0.265" r="0.075" style="fill:var(--pgdot)"/></pattern>
<pattern id="wdd-cr2" width="0.53" height="0.53" patternUnits="userSpaceOnUse" patternTransform="matrix(1 -0.3140 0 1 0 0)"><circle cx="0.265" cy="0.265" r="0.075" style="fill:var(--pgdot)"/></pattern>
<pattern id="wdd-hl" width="0.53" height="0.53" patternUnits="userSpaceOnUse" patternTransform="matrix(1 0.8667 0 1 0 0)"><circle cx="0.265" cy="0.265" r="0.08" style="fill:var(--pgdot)"/></pattern>
<pattern id="wdd-hr" width="0.53" height="0.53" patternUnits="userSpaceOnUse" patternTransform="matrix(1 -0.8667 0 1 0 0)"><circle cx="0.265" cy="0.265" r="0.08" style="fill:var(--pgdot)"/></pattern>
<pattern id="wdd-t" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="matrix(0.89 0.455 -0.89 0.455 0 0)"><circle cx="0.5" cy="0.5" r="0.28" class="wdd-1"/><circle cx="1.5" cy="1.5" r="0.28" class="wdd-1"/></pattern>
<pattern id="wdd-l" width="1.3" height="1.3" patternUnits="userSpaceOnUse" patternTransform="matrix(0.89 0.455 0 1 0 0)"><circle cx="0.65" cy="0.65" r="0.235" class="wdd-2"/></pattern>
<pattern id="wdd-r" width="1.7" height="0.95" patternUnits="userSpaceOnUse" patternTransform="matrix(0.89 -0.455 0 1 0 0)"><circle cx="0.45" cy="0.475" r="0.224" class="wdd-3"/></pattern>
<pattern id="wdd-t-on" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="matrix(0.89 0.455 -0.89 0.455 0 0)"><circle cx="0.5" cy="0.5" r="0.403" class="wdd-zap"/><circle cx="1.5" cy="1.5" r="0.403" class="wdd-zap"/><animateTransform attributeName="patternTransform" type="translate" from="0 0" to="2 0" dur="7s" repeatCount="indefinite" additive="sum"/></pattern>
<pattern id="wdd-l-on" width="1.3" height="1.3" patternUnits="userSpaceOnUse" patternTransform="matrix(0.89 0.455 0 1 0 0)"><circle cx="0.65" cy="0.65" r="0.336" class="wdd-web"/><animateTransform attributeName="patternTransform" type="translate" from="0 0" to="0 1.3" dur="6s" repeatCount="indefinite" additive="sum"/></pattern>
<pattern id="wdd-r-on" width="1.7" height="0.95" patternUnits="userSpaceOnUse" patternTransform="matrix(0.89 -0.455 0 1 0 0)"><circle cx="0.45" cy="0.475" r="0.325" class="wdd-ca"/><animateTransform attributeName="patternTransform" type="translate" from="0 0" to="1.7 0" dur="8s" repeatCount="indefinite" additive="sum"/></pattern>`;

export const SolidDefs = component$(() => {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      style={{ position: 'absolute' }}
      dangerouslySetInnerHTML={`<defs>${DEFS}</defs>`}
    />
  );
});

/** The three layers of one face: its tint, its resting dot screen and the coloured one. */
export const Face = component$<{ face: string; d: string }>(({ face, d }) => {
  return (
    <>
      <path class={face} d={d} />
      <path class={`${face} o`} d={d} />
      <path class={`${face} on`} d={d} />
    </>
  );
});

/**
 * The brand cube: a cube seen from underneath, so its two walls sit on top
 * and its floor below. Blue wall "web", white wall "dev", red floor ".ca".
 */
export const BrandCube = component$<{ style?: Record<string, string> }>(({ style }) => {
  return (
    <div class="wd-shapes" aria-hidden="true">
      <svg viewBox="0 0 100 102" class="wd-brandcube" style={style}>
        <CubeFaces />
      </svg>
    </div>
  );
});
