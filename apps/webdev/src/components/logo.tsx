import { component$, type PropsOf } from '@builder.io/qwik';
import { cn } from '@qwik-ui/utils';

/**
 * webdev.ca identity.
 *
 * The logo is the ice pop laid on its side: three blocks in a row, blue for
 * "web", white for "dev" and red for ".ca", each word sitting in its own
 * block. The "w" is still the lightning bolt: a flag stroke leading in from
 * the left, two straight zigzags, and a last stroke that thins to a point.
 * The other letters are Poppins Bold converted to outlines (x-height 324
 * units, baseline y=594), so the logo needs no web font.
 *
 * The colours are fixed, not themed: the logo looks the same on dark and
 * light pages (see .wd-logo in global.css).
 */
export const BOLT_W =
  'M0 374 L173.2 374 L252.1 594 L337 594 L390 447.8 L448.1 594 L511.7 594 L652.8 121 L647.2 119 L483.6 446.6 L390 188.2 L297.7 420.4 L246.8 270 L0 270 Z';

/** Tight box around the bolt alone (for the mark and the favicon). */
export const BOLT_BOX = { x: 0, y: 119, w: 653, h: 475 };

/* Block geometry, in the same units as the letter outlines. Each block is
   its word plus 110 units of padding either side. */
const BLOCK = { y: 30, h: 660 };
const BLOCK_WEB = 'M50 30H1608V690H50Q0 690 0 640V80Q0 30 50 30Z';
const BLOCK_DEV = { x: 1608, w: 1325.5 };
const BLOCK_CA = 'M2933.5 30H3965.5Q4015.5 30 4015.5 80V640Q4015.5 690 3965.5 690H2933.5Z';
/** Where each word's outlines are moved to, so they sit centred in their block. */
const SHIFT: Record<string, number> = { 'wd-web': 150, 'wd-dev': 331.5, 'wd-ca': 516.5 };

const REST: { c: string; d: string }[] = [
  { c: 'wd-web', d: 'M947.8 426.8Q947.8 440.7 946 455.8L721.3 455.8Q723.6 486 740.8 502Q757.9 517.9 782.9 517.9Q820 517.9 834.5 486.6L940.2 486.6Q932.1 518.5 910.9 544.1Q889.7 569.6 857.8 584.1Q825.8 598.7 786.3 598.7Q738.7 598.7 701.6 578.3Q664.4 558 643.5 520.3Q622.6 482.5 622.6 432Q622.6 381.5 643.2 343.7Q663.8 306 701 285.7Q738.1 265.4 786.3 265.4Q833.4 265.4 870 285.1Q906.5 304.8 927.1 341.4Q947.8 378 947.8 426.8ZM846.1 400.7Q846.1 375.1 828.7 360Q811.3 344.9 785.2 344.9Q760.2 344.9 743.1 359.4Q726 373.9 721.9 400.7Z' },
  { c: 'wd-web', d: 'M1105.3 315.9Q1119.2 293.2 1145.4 279.3Q1171.5 265.4 1205.2 265.4Q1245.2 265.4 1277.8 285.7Q1310.3 306 1329.1 343.7Q1348 381.5 1348 431.4Q1348 481.4 1329.1 519.4Q1310.3 557.4 1277.8 578Q1245.2 598.7 1205.2 598.7Q1170.9 598.7 1145.4 585Q1119.8 571.4 1105.3 548.7L1105.3 594L1006 594L1006 164.3L1105.3 164.3L1105.3 315.9ZM1247 431.4Q1247 394.3 1226.4 373.1Q1205.8 351.9 1175.6 351.9Q1146 351.9 1125.3 373.4Q1104.7 394.8 1104.7 432Q1104.7 469.2 1125.3 490.7Q1146 512.1 1175.6 512.1Q1205.2 512.1 1226.1 490.4Q1247 468.6 1247 431.4Z' },
  { c: 'wd-dev', d: 'M1386.5 431.4Q1386.5 381.5 1405.4 343.7Q1424.3 306 1456.8 285.7Q1489.3 265.4 1529.4 265.4Q1561.3 265.4 1587.7 278.7Q1614.1 292.1 1629.2 314.7L1629.2 164.3L1728.5 164.3L1728.5 594L1629.2 594L1629.2 547.6Q1615.3 570.8 1589.5 584.7Q1563.6 598.7 1529.4 598.7Q1489.3 598.7 1456.8 578Q1424.3 557.4 1405.4 519.4Q1386.5 481.4 1386.5 431.4ZM1629.2 432Q1629.2 394.8 1608.6 373.4Q1588 351.9 1558.4 351.9Q1528.8 351.9 1508.2 373.1Q1487.6 394.3 1487.6 431.4Q1487.6 468.6 1508.2 490.4Q1528.8 512.1 1558.4 512.1Q1588 512.1 1608.6 490.7Q1629.2 469.2 1629.2 432Z' },
  { c: 'wd-dev', d: 'M2112 426.8Q2112 440.7 2110.2 455.8L1885.5 455.8Q1887.8 486 1905 502Q1922.1 517.9 1947.1 517.9Q1984.2 517.9 1998.7 486.6L2104.4 486.6Q2096.3 518.5 2075.1 544.1Q2053.9 569.6 2022 584.1Q1990 598.7 1950.5 598.7Q1902.9 598.7 1865.8 578.3Q1828.6 558 1807.7 520.3Q1786.8 482.5 1786.8 432Q1786.8 381.5 1807.4 343.7Q1828 306 1865.2 285.7Q1902.3 265.4 1950.5 265.4Q1997.6 265.4 2034.1 285.1Q2070.7 304.8 2091.3 341.4Q2112 378 2112 426.8ZM2010.3 400.7Q2010.3 375.1 1992.9 360Q1975.5 344.9 1949.4 344.9Q1924.4 344.9 1907.3 359.4Q1890.1 373.9 1886.1 400.7Z' },
  { c: 'wd-dev', d: 'M2316 501.1L2386.2 270L2491.9 270L2376.9 594L2254.4 594L2139.4 270L2245.7 270Z' },
  { c: 'wd-ca', d: 'M2586.1 598.7Q2560 598.7 2543.5 583.3Q2526.9 567.9 2526.9 545.2Q2526.9 522 2543.5 506.3Q2560 490.7 2586.1 490.7Q2611.7 490.7 2628.2 506.3Q2644.8 522 2644.8 545.2Q2644.8 567.9 2628.2 583.3Q2611.7 598.7 2586.1 598.7Z' },
  { c: 'wd-ca', d: 'M2689.7 432Q2689.7 381.5 2710.3 343.7Q2730.9 306 2767.8 285.7Q2804.7 265.4 2852.3 265.4Q2913.2 265.4 2954.2 297.3Q2995.1 329.2 3007.9 387.3L2902.2 387.3Q2888.9 350.1 2850.5 350.1Q2823.2 350.1 2807 371.3Q2790.7 392.5 2790.7 432Q2790.7 471.5 2807 492.7Q2823.2 513.9 2850.5 513.9Q2888.9 513.9 2902.2 476.7L3007.9 476.7Q2995.1 533.6 2953.9 566.1Q2912.7 598.7 2852.3 598.7Q2804.7 598.7 2767.8 578.3Q2730.9 558 2710.3 520.3Q2689.7 482.5 2689.7 432Z' },
  { c: 'wd-ca', d: 'M3047 431.4Q3047 381.5 3065.9 343.7Q3084.7 306 3117.2 285.7Q3149.8 265.4 3189.8 265.4Q3224.1 265.4 3249.9 279.3Q3275.8 293.2 3289.7 315.9L3289.7 270L3389 270L3389 594L3289.7 594L3289.7 548.1Q3275.2 570.8 3249.3 584.7Q3223.5 598.7 3189.2 598.7Q3149.8 598.7 3117.2 578Q3084.7 557.4 3065.9 519.4Q3047 481.4 3047 431.4ZM3289.7 432Q3289.7 394.8 3269.1 373.4Q3248.5 351.9 3218.9 351.9Q3189.2 351.9 3168.6 373.1Q3148 394.3 3148 431.4Q3148 468.6 3168.6 490.4Q3189.2 512.1 3218.9 512.1Q3248.5 512.1 3269.1 490.7Q3289.7 469.2 3289.7 432Z' },
];

const VIEW = { x: 0, y: 30, w: 4015.5, h: 660 };

/* The cube's three faces, seen from underneath: blue wall "web", white wall
   "dev", red floor ".ca". Shared by the logo and the large brand cube. */
export const CubeFaces = component$(() => {
  return (
    <>
      <path class="bw" d="M7 27L50 5V53L7 75z" />
      <path class="bd" d="M50 5L93 27V75L50 53z" />
      <path class="bc" d="M7 75L50 53 93 75 50 97z" />
      <path class="sheen" d="M7 27L50 5 93 27V75L50 97 7 75z" />
      <text transform="matrix(1 -0.5116 0 1 7 27)" x="21.5" y="30">
        web
      </text>
      <text class="ink" transform="matrix(1 0.5116 0 1 50 5)" x="21.5" y="30">
        dev
      </text>
      <text transform="matrix(0.896 0.458 -0.896 0.458 50 53)" x="24" y="29">
        .ca
      </text>
    </>
  );
});

/**
 * The logo: the palette's four blocks and the name. Three blocks lead, the red block ends the
 * name and holds ".ca". `height` is the height of the lettering's line; `mark` gives the four
 * blocks alone.
 */
export const Logo = component$<{ height?: number; class?: string; mark?: boolean; variant?: 'blocks' | 'pairs' }>(
  ({ height = 32, mark, variant = 'blocks', ...props }) => {
    // A second drawing of the same idea: the name itself is cut into the four blocks, two
    // letters to a colour, with the red block again holding ".ca".
    if (variant === 'pairs') {
      return (
        <span class={cn('wd-logo wd-logo--pairs', props.class)} role="img" aria-label="webdev.ca" style={{ fontSize: `${Math.round(height * 0.6)}px` }}>
          {(mark ? ['w', 'd', '', 'ca'] : ['we', 'bd', 'ev', '.ca']).map((pair, n) => (
            <span key={n} class={`wd-logo__pair is-${n}`} aria-hidden="true">
              <span>{pair}</span>
            </span>
          ))}
        </span>
      );
    }
    // The four palette blocks, as on the design card: blue, teal and yellow lead the name,
    // and the red one closes it, carrying ".ca".
    const size = Math.round(height * 0.66);
    return (
      <span class={cn('wd-logo wd-logo--blocks', props.class)} role="img" aria-label="webdev.ca" style={{ fontSize: `${size}px` }}>
        <span class="wd-logo__swatches" aria-hidden="true">
          <i class="is-web" />
          <i class="is-go" />
          <i class="is-zap" />
          {mark && <i class="is-ca" />}
        </span>
        {!mark && (
          <>
            <span class="wd-logo__word" aria-hidden="true">
              webdev
            </span>
            <span class="wd-logo__ca" aria-hidden="true">
              <span>.ca</span>
            </span>
          </>
        )}
      </span>
    );
  },
);

export const BlockLogo = component$<PropsOf<'svg'> & { height?: number }>(
  ({ height = 32, ...props }) => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
        width={Math.round((height * VIEW.w) / VIEW.h)}
        height={height}
        role="img"
        aria-label="webdev.ca"
        {...props}
        class={cn('wd-logo', props.class as string)}
      >
        <path class="wd-blk-web" d={BLOCK_WEB} />
        <rect class="wd-blk-dev" x={BLOCK_DEV.x} y={BLOCK.y} width={BLOCK_DEV.w} height={BLOCK.h} />
        <path class="wd-blk-ca" d={BLOCK_CA} />
        <path class="wd-web" transform={`translate(${SHIFT['wd-web'] - 40} 0)`} d={BOLT_W} />
        {REST.map((g, i) => (
          <path key={i} class={g.c} transform={`translate(${SHIFT[g.c]} 0)`} d={g.d} />
        ))}
      </svg>
    );
  },
);

/** The bolt on its own. */
export const BoltMark = component$<PropsOf<'svg'>>((props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`${BOLT_BOX.x} ${BOLT_BOX.y} ${BOLT_BOX.w} ${BOLT_BOX.h}`}
      aria-hidden="true"
      {...props}
    >
      <path d={BOLT_W} fill="currentColor" />
    </svg>
  );
});
