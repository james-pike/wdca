import { component$, useContext, useSignal, useTask$, useVisibleTask$, type JSXOutput, type Signal } from '@builder.io/qwik';
import {
  SiAstro,
  SiCss3,
  SiDjango,
  SiGo,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiPhp,
  SiPython,
  SiReact,
  SiRust,
  SiSvelte,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from '@qwikest/icons/simpleicons';
import { SERVICES } from './sections/services';
import { ServiceTabContext } from './service-tab';
import { FACES, Face } from './shapes';

/* Where the cube's faces sit in its 100-unit drawing, as transforms that lay
   flat artwork onto each face (u runs 0 to 43 across, v 0 to 48 down). */
const ON_LEFT = 'matrix(1 0.3140 0 1.1250 7 24)';
const ON_RIGHT = 'matrix(1 -0.3140 0 1.1250 50 37.5)';
/* The top face, as a 48-unit square read from its back corner. */
const ON_TOP = 'matrix(0.8958 0.2812 -0.8958 0.2812 50 10.5)';

/** How many drawings the Design face's graph panel cycles through. */
export const GRAPHS = 5;

/**
 * The graph in the panel under the type specimen (box 4,28 to 39,43). A click on
 * it in the hero moves to the next one; keyed so each draws itself in again.
 */
export const FaceGraph = ({ g }: { g: number }) => {
  const n = ((g % GRAPHS) + GRAPHS) % GRAPHS;
  return (
    <g key={n} class="fa-graph">
      {n === 0 && (
        <>
          {/* pen-tool curve with its two handles */}
          <path class="fa-h fa-sway" d="M7 40L14 30M36 31L29 41" />
          <path class="fa-m fa-s-web fa-draw" pathLength="1" d="M7 40C14 30 29 41 36 31" />
          <path class="fa-flow" pathLength="1" d="M7 40C14 30 29 41 36 31" />
          <rect class="fa-fg" x="6.3" y="39.3" width="1.4" height="1.4" />
          <rect class="fa-fg" x="35.3" y="30.3" width="1.4" height="1.4" />
          <circle class="fa-zap fa-pulse" cx="14" cy="30" r="0.6" />
          <circle class="fa-zap fa-pulse" cx="29" cy="41" r="0.6" style="--d:0.8s" />
        </>
      )}
      {n === 1 && (
        <>
          {/* sine wave on its axis */}
          <path class="fa-h fa-dash" d="M6 35.5h31" />
          <path class="fa-h" d="M11.5 34.9v1.2M20.5 34.9v1.2M29.5 34.9v1.2" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M7 35.5C8.5 31 10 31 11.5 35.5S14.5 40 16 35.5S19 31 20.5 35.5S23.5 40 25 35.5S28 31 29.5 35.5S32.5 40 34 35.5S35.5 32.8 36 32.4" />
          <path class="fa-flow" pathLength="1" d="M7 35.5C8.5 31 10 31 11.5 35.5S14.5 40 16 35.5S19 31 20.5 35.5S23.5 40 25 35.5S28 31 29.5 35.5S32.5 40 34 35.5S35.5 32.8 36 32.4" />
          <circle class="fa-zap fa-pulse" cx="9.25" cy="32.1" r="0.6" />
          <circle class="fa-zap fa-pulse" cx="27.25" cy="32.1" r="0.6" style="--d:0.8s" />
        </>
      )}
      {n === 2 && (
        <>
          {/* stepped line climbing to the right */}
          <path class="fa-h fa-dash" d="M7 41h29" />
          <path class="fa-m fa-s-zap fa-draw" pathLength="1" d="M7 40.5h5v-2.4h5v-1.6h5v-2.6h5v-1.4h5v-2.2h4" />
          <path class="fa-flow" pathLength="1" d="M7 40.5h5v-2.4h5v-1.6h5v-2.6h5v-1.4h5v-2.2h4" />
          <rect class="fa-fg" x="11.3" y="37.4" width="1.4" height="1.4" />
          <rect class="fa-fg" x="21.3" y="33.2" width="1.4" height="1.4" />
          <rect class="fa-fg" x="31.3" y="29.6" width="1.4" height="1.4" />
        </>
      )}
      {n === 3 && (
        <>
          {/* area chart with plotted points */}
          <path class="fa-area fa-sway" d="M7 39L12 36.2L17 37.4L22 33.4L27 34.4L32 30.8L36 31.4V41.5H7Z" />
          <path class="fa-m fa-s-go fa-draw" pathLength="1" d="M7 39L12 36.2L17 37.4L22 33.4L27 34.4L32 30.8L36 31.4" />
          <path class="fa-flow" pathLength="1" d="M7 39L12 36.2L17 37.4L22 33.4L27 34.4L32 30.8L36 31.4" />
          <circle class="fa-zap fa-pulse" cx="22" cy="33.4" r="0.6" />
          <circle class="fa-zap fa-pulse" cx="32" cy="30.8" r="0.6" style="--d:0.8s" />
        </>
      )}
      {n === 4 && (
        <>
          {/* bars over a baseline, in the four palette colours */}
          <path class="fa-h" d="M6 41.2h31" />
          {[4.5, 7.5, 5.5, 9.5, 7, 11, 8.5].map((h, k) => (
            <rect key={k} class={['fa-bar', ['fa-web', 'fa-go', 'fa-zap', 'fa-ca'][k % 4]]} x={7.6 + k * 4.2} y={41.2 - h} width="2.2" height={h} style={`--k:${k}`} />
          ))}
        </>
      )}
    </g>
  );
};

/** How long the hero's graph panel shows each drawing before moving to the next. */
const GRAPH_HOLD = 4200;

/**
 * The hero's graph panel as a carousel: it steps through the drawings by itself,
 * a click moves it on at once, and a row of marks shows which one is up. It is a
 * component of its own so a step redraws this panel and nothing else on the cube.
 */
export const LiveGraph = component$<{ sig: Signal<number> }>(({ sig }) => {
  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(
    ({ cleanup }) => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const timer = setInterval(() => {
        const el = document.querySelector('.wd-hero-cube .fa-carousel');
        // only while the Design solid is showing, on screen, in a visible tab
        if (document.hidden || !el?.closest('.wd-body.is-on') || el.closest('.wd-off')) return;
        sig.value++;
      }, GRAPH_HOLD);
      cleanup(() => clearInterval(timer));
    },
    { strategy: 'document-ready' },
  );
  const n = ((sig.value % GRAPHS) + GRAPHS) % GRAPHS;
  return (
    <g class="fa-carousel">
      <FaceGraph g={n} />
      {Array.from({ length: GRAPHS }, (_, k) => (
        <rect key={k} class={['fa-page', k === n && 'is-on']} x={17.9 + k * 1.6} y="44.7" width="1" height="0.5" />
      ))}
    </g>
  );
});

/**
 * The line drawing for one service (0 to 4, in the order of the tabs), or the
 * schedule (5). Drawn in a 43 by 48 box. Shared by the hero cube's right face,
 * the service pages and the questions.
 */
export const FaceArt = ({ i, graph }: { i: number; graph?: JSXOutput }) => (
  <>
    {i === 0 && (
      <>
        {/* Swatches, a big type specimen, and a pen-tool curve under them. */}
        <rect class="fa-web fa-hop" x="4" y="5" width="4" height="4" style="--k:0" />
        <rect class="fa-go fa-hop" x="9" y="5" width="4" height="4" style="--k:1" />
        <rect class="fa-zap fa-hop" x="14" y="5" width="4" height="4" style="--k:2" />
        <rect class="fa-ca fa-hop" x="19" y="5" width="4" height="4" style="--k:3" />
        <path class="fa-h" d="M27 6h12M27 8.4h7" />
        <path class="fa-h fa-dash" d="M4 13.2h35M4 24h35" />
        <text class="wd-face__big" x="4" y="24">
          Aa
        </text>
        <path class="fa-h" d="M27 17h12M27 19.6h12M27 22.2h8" />
        {/* a skeleton shimmer running along each placeholder line */}
        {['M27 6h12', 'M27 8.4h7', 'M27 17h12', 'M27 19.6h12', 'M27 22.2h8'].map((d, n) => (
          <path key={d} class="fa-shim" pathLength="1" d={d} style={`--k:${n}`} />
        ))}
        <rect class="fa-h" x="4" y="28" width="35" height="15" />
        {graph ?? <FaceGraph g={0} />}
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
export const FacePic = ({ i, class: cls, art }: { i: number; class?: string; art?: JSXOutput }) => (
  <svg viewBox="0 0 43 48" class={['wd-facepic wd-face is-on', cls]} aria-hidden="true">
    <path class="tickmarks" d="M1.5 5V1.5H5M38 1.5h3.5V5M1.5 43v3.5H5M38 46.5h3.5V43" />
    <g class="wd-face__art">
      {art ?? <FaceArt i={i} />}
    </g>
  </svg>
);

/** The list face: service name, one page of four items, and a square for each page. */
const ListFace = ({ i, bare, page = 0 }: { i: number; bare?: boolean; page?: number }) => {
  const s = SERVICES[i];
  // four items to a page; clicking the face turns to the next page
  const pages = Math.ceil(s.items.length / 4);
  const at = page % pages;
  return (
    <>
              {!bare && <path class="tickmarks" d="M1.5 5V1.5H5M38 1.5h3.5V5M1.5 43v3.5H5M38 46.5h3.5V43" />}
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
              <g key={at} class="wd-face__page">
              {s.items.slice(at * 4, at * 4 + 4).map(([title], n) => (
                <g key={title} style={`--k:${n}`}>
                  <rect class="wd-face__tick" x="4" y={17.5 + n * 6.2} width="1" height="2.2" />
                  <text class="wd-face__item" x="6.6" y={19.6 + n * 6.2} style={`--i:${n + 1};--n:${title.length}`}>
                    {title}
                  </text>
                  {n < 3 && <path class="rule" d={`M4 ${22.2 + n * 6.2}h35`} />}
                </g>
              ))}
              </g>
              <path class="rule" d="M4 41.4h35" />
              {/* one square per page of the list */}
              {Array.from({ length: pages }, (_, n) => (
                <rect key={n} class={n === at ? 'wd-face__pip is-on' : 'wd-face__pip'} x={4 + n * 2.6} y="43.2" width="1.7" height="1.7" />
              ))}
              <text class="wd-face__count" x="39" y="44.8" text-anchor="end" style="--i:5;--n:10">
                webdev.ca
              </text>
    </>
  );
};

/**
 * One solid per service. Each has its faces, and where the three pieces of
 * content sit on it: `left` takes the list, `right` the drawing (Design swaps
 * the two, so its drawing faces left), `top` the
 * "Good for" line (or nothing, where the solid has no room for it).
 */
const NONE = 'scale(0)';

/** Development: one hexagonal layer; the body stacks three, turning in alternate directions. */
const HEX_H = 27;
const HEX_GAP = 2.5;
/** The Qwik mark, in one colour (the simple-icons set has none). */
const QwikMark = () => (
  <svg viewBox="0 0 500 506" width="24" height="24">
    <path d="M250 449.707L431.102 505.511L343.037 423.652L129.174 224.859L179.178 174.86L156.157 16.117L8.34822 193.702C-2.78296 212.982 -2.78273 236.736 8.34883 256.016L102.191 418.551C113.323 437.831 133.894 449.707 156.156 449.707L250 449.707Z" fill="currentColor" opacity="0.7" />
    <path d="M343.843 0L156.157 1.74069e-05C133.894 1.94717e-05 113.323 11.8771 102.192 31.1573L8.34822 193.702L156.157 16.117L370.826 224.859L330.828 264.86L343.037 423.652L431.102 505.511C436.18 507.075 440.635 501.755 438.204 497.031L397.809 418.551L491.651 256.016C502.783 236.736 502.783 212.982 491.652 193.702L397.808 31.1572C386.677 11.8771 366.106 -2.06475e-06 343.843 0Z" fill="currentColor" />
  </svg>
);
/** A few lines in each technology, shown on the stack's top face when its label is picked. */
const TECH_CODE: Record<string, { file: string; lines: string[] }> = {
  React: { file: 'Counter.jsx', lines: ['function Counter() {', '  const [n, setN] = useState(0);', '  return <button onClick={() => setN(n + 1)}>', '    {n}', '  </button>;', '}'] },
  Vue: { file: 'Counter.vue', lines: ['<script setup>', "import { ref } from 'vue';", 'const n = ref(0);', '</script>', '<template>', '  <button @click="n++">{{ n }}</button>', '</template>'] },
  Svelte: { file: 'Counter.svelte', lines: ['<script>', '  let n = $state(0);', '</script>', '<button onclick={() => n++}>', '  {n}', '</button>'] },
  Astro: { file: 'index.astro', lines: ['---', "const posts = await getCollection('blog');", '---', '<ul>', '  {posts.map((p) => <li>{p.data.title}</li>)}', '</ul>'] },
  'Next.js': { file: 'page.tsx', lines: ['export default async function Page() {', '  const posts = await getPosts();', '  return <List items={posts} />;', '}'] },
  Express: { file: 'app.js', lines: ['const app = express();', "app.get('/health', (req, res) => {", "  res.json({ ok: true });", '});', 'app.listen(3000);'] },
  Django: { file: 'views.py', lines: ['def orders(request):', '    rows = Order.objects.filter(', '        paid=True)', '    return render(request,', '        "orders.html", {"rows": rows})'] },
  Laravel: { file: 'web.php', lines: ["Route::get('/orders', function () {", '    return view("orders", [', '        "rows" => Order::paid()->get(),', '    ]);', '});'] },
  Rails: { file: 'orders_controller.rb', lines: ['class OrdersController < ApplicationController', '  def index', '    @orders = Order.where(paid: true)', '  end', 'end'] },
  Flutter: { file: 'main.dart', lines: ['class Home extends StatelessWidget {', '  Widget build(BuildContext context) {', '    return const Center(', '      child: Text("webdev.ca"));', '  }', '}'] },
  PHP: { file: 'index.php', lines: ['<?php', '$rows = $db->query(', '    "SELECT name FROM pages");', 'foreach ($rows as $r) {', '    echo $r["name"];', '}'] },
  Ruby: { file: 'report.rb', lines: ['pages.sort_by(&:views)', '     .last(5)', '     .each do |p|', '  puts "#{p.title}: #{p.views}"', 'end'] },
  Swift: { file: 'Page.swift', lines: ['struct Page: Codable {', '    let title: String', '    var views = 0', '}', 'let top = pages.max { $0.views < $1.views }'] },
  Kotlin: { file: 'Page.kt', lines: ['data class Page(', '    val title: String,', '    val views: Int = 0,', ')', 'val top = pages.maxBy { it.views }'] },
  Bash: { file: 'deploy.sh', lines: ['#!/usr/bin/env bash', 'set -euo pipefail', 'pnpm build', 'rsync -a dist/ "$HOST:/srv/site"'] },
  Qwik: { file: 'counter.tsx', lines: ['const n = useSignal(0);', 'return (', '  <b onClick$={() => n.value++}>', '    {n.value}', '  </b>', ');'] },
  Tailwind: { file: 'button.html', lines: ['<a class="rounded-md bg-blue-600', '  px-4 py-2 text-white', '  hover:bg-blue-500">', '  Start a project', '</a>'] },
  TypeScript: { file: 'service.ts', lines: ['type Service = {', '  name: string;', '  items: string[];', '};', 'const s: Service = load();'] },
  Vite: { file: 'vite.config.ts', lines: ['export default defineConfig({', '  plugins: [qwikVite()],', "  build: { target: 'es2022' },", '});'] },
  Rust: { file: 'main.rs', lines: ['fn main() {', '    let sites = load()?;', '    for s in &sites {', '        println!("{}", s.name);', '    }', '}'] },
  Python: { file: 'report.py', lines: ['def top(pages, n=5):', '    ranked = sorted(pages,', '        key=lambda p: p.views)', '    return ranked[-n:]'] },
  'Node.js': { file: 'server.js', lines: ["import http from 'node:http';", 'http.createServer((req, res) => {', "  res.end('ok');", '}).listen(3000);'] },
  Docker: { file: 'Dockerfile', lines: ['FROM node:22-slim', 'WORKDIR /app', 'COPY . .', 'RUN pnpm install && pnpm build', 'CMD ["node", "server"]'] },
  PostgreSQL: { file: 'orders.sql', lines: ['SELECT name, count(*) AS orders', 'FROM customers c', 'JOIN orders o ON o.cust = c.id', 'GROUP BY name', 'ORDER BY orders DESC;'] },
  SQLite: { file: 'schema.sql', lines: ['CREATE TABLE notes (', '  id INTEGER PRIMARY KEY,', '  body TEXT NOT NULL', ');'] },
  Redis: { file: 'cache.redis', lines: ['SET page:home "<html>" EX 600', 'GET page:home', 'INCR visits:today', 'EXPIRE visits:today 86400'] },
  HTML: { file: 'index.html', lines: ['<main>', '  <h1>Websites, built in Canada</h1>', '  <a href="/contact">Start a project</a>', '</main>'] },
  CSS: { file: 'site.css', lines: ['.card {', '  display: grid;', '  gap: 1rem;', '  border: 1px solid var(--line);', '}'] },
  JavaScript: { file: 'menu.js', lines: ["const menu = document.querySelector('nav');", "button.addEventListener('click', () => {", "  menu.toggleAttribute('open');", '});'] },
  Playwright: { file: 'home.spec.ts', lines: ["test('home loads', async ({ page }) => {", "  await page.goto('/');", '  await expect(page.locator("h1"))', '    .toBeVisible();', '});'] },
  Go: { file: 'main.go', lines: ['func main() {', '  http.HandleFunc("/health", ok)', '  log.Fatal(', '    http.ListenAndServe(":8080", nil))', '}'] },
  GraphQL: { file: 'orders.graphql', lines: ['query Orders($first: Int!) {', '  orders(first: $first) {', '    id', '    total', '  }', '}'] },
  Stripe: { file: 'checkout.ts', lines: ['const session = await', '  stripe.checkout.sessions.create({', "    mode: 'payment',", '    line_items: cart,', '  });'] },
  Git: { file: 'terminal', lines: ['git switch -c new-pricing-page', 'git add src/routes/pricing', 'git commit -m "Add pricing page"', 'git push origin HEAD'] },
  Vercel: { file: 'vercel.json', lines: ['{', '  "buildCommand": "pnpm build",', '  "outputDirectory": "dist",', '  "cleanUrls": true', '}'] },
  Nginx: { file: 'site.conf', lines: ['server {', '  listen 443 ssl;', '  server_name example.ca;', '  root /var/www/site;', '}'] },
  Linux: { file: 'terminal', lines: ['systemctl status site', 'journalctl -u site --since today', 'df -h /var/www', 'uptime'] },
  GitHub: { file: 'deploy.yml', lines: ['on: { push: { branches: [main] } }', 'jobs:', '  deploy:', '    runs-on: ubuntu-latest', '    steps: [{ run: pnpm build }]'] },
  Cloudflare: { file: 'worker.js', lines: ['export default {', '  fetch: (req, env) =>', '    env.ASSETS.fetch(req),', '};'] },
};
/** One line of code: leading spaces become an indent, quoted strings take the accent colour. */
const CodeLine = ({ text, y }: { text: string; y: number }) => {
  const indent = text.length - text.trimStart().length;
  const parts = text.trimStart().split(/("[^"]*"|'[^']*')/);
  return (
    <text class="wd-code__line" x={4.4 + indent * 1.26} y={y} style={`--y:${y}`}>
      {parts.map((part, n) => (n % 2 ? <tspan key={n} class="wd-code__str">{part}</tspan> : part))}
    </text>
  );
};
/** What each layer is made of, top layer first: three on the left wall, three on the right. */
const STACK_TECH = [
  // top slab: frameworks
  [
    [['Qwik', QwikMark], ['React', SiReact], ['Vue', SiVuedotjs]],
    [['Astro', SiAstro], ['Next.js', SiNextdotjs], ['Tailwind', SiTailwindcss]],
  ],
  // bottom slab: the languages they are written in
  [
    [['TypeScript', SiTypescript], ['HTML', SiHtml5], ['CSS', SiCss3]],
    [['Python', SiPython], ['Rust', SiRust], ['Go', SiGo]],
  ],
] as const;
/** The title each slab carries on its left wall, as the cube's list face carries its service. */
const STACK_NAMES = ['Frameworks', 'Languages'];
/** One wall holds three tiles side by side under its heading; this is a tile's width. */
const TILE_W = 41 / 3;
/** The hero cube's faces. Kept apart from the small cube used elsewhere on the site, so the
 * hero's viewing angle can change without redrawing those. */
const HERO_CUBE: [string, string][] = [
  ['t', 'M50 10.5L93 24L50 37.5L7 24z'],
  ['l', 'M7 24L50 37.5L50 91.5L7 78z'],
  ['r', 'M50 37.5L93 24L93 78L50 91.5z'],
];
const HEX_LAYER: [string, string][] = [
  ['t', 'M50 10.5L93 24L50 37.5L7 24z'],
  ['l', `M7 24L50 37.5V${37.5 + HEX_H}L7 ${24 + HEX_H}z`],
  ['r', `M50 37.5L93 24V${24 + HEX_H}L50 ${37.5 + HEX_H}z`],
];
/** Marketing: three separate long blocks side by side, each taller than the one in front, like bars in a chart. */
const STAIRS: [string, string, string, string?][] = [
  ['t', 'wd-st wd-mk--t0', 'M50 46.5L93 60L50 73.5L7 60z'],
  ['l', 'wd-st wd-mk--l0', 'M7 60L50 73.5L50 91.5L7 78z'],
  ['r', 'wd-st wd-mk--r0', 'M50 73.5L93 60L93 78L50 91.5z'],
  ['t', 'wd-st wd-mk--t1', 'M50 38.58L57.31 40.88L47.85 43.84L40.54 41.55z', 'wd-mk__cap is-0'],
  ['l', 'wd-st wd-mk--l1', 'M40.54 41.55L47.85 43.84L47.85 53.93L40.54 51.63z'],
  ['r', 'wd-st wd-mk--r1', 'M47.85 43.84L57.31 40.88L57.31 50.96L47.85 53.93z'],
  ['t', 'wd-st wd-mk--t2', 'M59.89 34.12L67.2 36.42L57.74 39.39L50.43 37.09z', 'wd-mk__cap is-1'],
  ['l', 'wd-st wd-mk--l1', 'M50.43 37.09L57.74 39.39L57.74 57.03L50.43 54.74z'],
  ['r', 'wd-st wd-mk--r2', 'M57.74 39.39L67.2 36.42L67.2 54.06L57.74 57.03z'],
  ['t', 'wd-st wd-mk--t3', 'M69.78 28.59L77.09 30.89L67.63 33.86L60.32 31.56z', 'wd-mk__cap is-2'],
  ['l', 'wd-st wd-mk--l1', 'M60.32 31.56L67.63 33.86L67.63 60.14L60.32 57.84z'],
  ['r', 'wd-st wd-mk--r3', 'M67.63 33.86L77.09 30.89L77.09 57.17L67.63 60.14z'],
  ['t', 'wd-st wd-mk--t4', 'M79.67 21.98L86.98 24.27L77.52 27.24L70.21 24.95z', 'wd-mk__cap is-3'],
  ['l', 'wd-st wd-mk--l1', 'M70.21 24.95L77.52 27.24L77.52 63.24L70.21 60.95z'],
  ['r', 'wd-st wd-mk--r4', 'M77.52 27.24L86.98 24.27L86.98 60.27L77.52 63.24z'],
];
/** Hosting: nodes on the globe, the routes between them, no words. [x, y] and path. */
/** Two orbits round the globe: [rx, ry, tilt]. */
const ORBITS: [number, number, number][] = [[49, 11, -20], [48.5, 8, 26]];
const PING_HUB = [46, 45];
const PING_NODES: [number, number][] = [[26, 33], [52, 17], [72, 29], [80, 55], [62, 77], [31, 70], [15, 52]];
const PING_LINKS = ['M46 45Q32.1 35.7 26 33', 'M46 45Q48.7 24.7 52 17', 'M46 45Q62.6 31.4 72 29', 'M46 45Q70.8 49.4 80 55', 'M46 45Q56.9 68.3 62 77', 'M46 45Q32.9 60.7 31 70', 'M46 45Q23.6 47.6 15 52', 'M26 33Q37.6 21.6 52 17', 'M72 29Q79.1 40.9 80 55', 'M62 77Q45.9 77.3 31 70', 'M31 70Q20.3 62.0 15 52'];
/** Marketing's chart set: where its slab's top and walls and its standing graph sit. */
const MK = { top: 'matrix(0.8958 0.2812 -0.8958 0.2812 50.00 46.50)', left: 'matrix(1 0.3140 0 1.1250 7.00 60.00)', right: 'matrix(1 -0.3140 0 1.1250 50.00 73.50)', panel: 'matrix(1 -0.3140 0 1.1250 13.88 35.34)', panelW: 22.36, panelH: 22.40 };
/** Services beyond the four listed, so the tallest block reads as the full set. */
const MARKETING_EXTRAS = ['Ads', 'Social'];
/** Hosting: a graphics card on its long edge. Fans on the big side, name on top, ports on the end. */
const GPU: [string, string, string][] = [
  ['t', 'wd-gp wd-gp--t', 'M37.1 16.4L80.1 38.4L62.9 47.2L19.9 25.2z'],
  ['l', 'wd-gp wd-gp--l', 'M19.9 25.2L62.9 47.2L62.9 85.6L19.9 63.6z'],
  ['r', 'wd-gp wd-gp--r', 'M62.9 47.2L80.1 38.4L80.1 76.8L62.9 85.6z'],
];
const GPU_L = 'matrix(1 0.5116 0 1 19.90 25.20)';
const GPU_T = 'matrix(0.896 0.458 -0.896 0.458 37.10 16.40)';
const GPU_R = 'matrix(1 -0.5116 0 1 62.90 47.20)';
const FAN_BLADES = 'M1.90 0.00Q3.80 3.54 7.14 2.61 M1.18 1.49Q-0.40 5.18 2.41 7.21 M-0.42 1.85Q-4.30 2.92 -4.13 6.38 M-1.71 0.82Q-4.97 -1.54 -7.56 0.75 M-1.71 -0.82Q-1.89 -4.84 -5.30 -5.45 M-0.42 -1.85Q2.61 -4.50 0.95 -7.54 M1.18 -1.49Q5.14 -0.76 6.49 -3.96';
/** Hosting, in the abstract: a hub with four nodes on a ring around it, one per service.
 * `a`/`b` place a node relative to the turning axis; `u`/`w` are the same point on the ring's plane. */
const NET_NODES = [
  { item: 0, a: -0.541, b: -0.379, u: 1.94, w: 27.89, sx: 26.75, sy: 42.67, front: false },
  { item: 1, a: 0.541, b: -0.379, u: 27.89, w: 1.94, sx: 73.25, sy: 42.67, front: false },
  { item: 2, a: -0.541, b: 0.379, u: 20.11, w: 46.06, sx: 26.75, sy: 59.33, front: true },
  { item: 3, a: 0.541, b: 0.379, u: 46.06, w: 20.11, sx: 73.25, sy: 59.33, front: true },
];
const NET_RING = 22.40;
const NET_FRONT_ARC = 'M39.84 8.16A22.40 22.40 0 0 1 8.16 39.84';
/** The cube cut into two slabs, lowest first: shown for a moment when Design gives way to
 * Development. Each slab is drawn with six corners (two pairs lying on top of each other) and a
 * front wall of no width, so its outline can narrow into the stack's six-sided layer.
 * [slab, how far down its top is, top (drawn at the cube's top), left, front, right]. */
const CUBE_SLABS: [number, number, string, string, string, string][] = [
  [0, 27, 'M93 24L50 37.5L50 37.5L7 24L50 10.5L50 10.5z', 'M7 51L50 64.5L50 91.5L7 78z', 'M50 64.5L50 64.5L50 91.5L50 91.5z', 'M50 64.5L93 51L93 78L50 91.5z'],
  [1, 0, 'M93 24L50 37.5L50 37.5L7 24L50 10.5L50 10.5z', 'M7 24L50 37.5L50 64.5L7 51z', 'M50 37.5L50 37.5L50 64.5L50 64.5z', 'M50 37.5L93 24L93 51L50 64.5z'],
];
const CUBE_CUT_L = 'M7 51L50 64.5';
const CUBE_CUT_R = 'M50 64.5L93 51';
/** The AI grids have their own, steeper view than the cube (they would be slivers otherwise). */
const MX_TOP = 'matrix(0.896 0.458 -0.896 0.458 50 5)';
const MX_SHEET = 'M50 5L93 27L50 49L7 27z';
const MX_SHADOW = 'M50 9L93 31L50 53L7 31z';
/** AI: a tensor. Three grids of cells, one above the other, like the layers of a model.
 * Some cells fire: each lifts off its grid and glows, a little later on each layer down.
 * [cell 0-35, colour 0-2, delay in seconds] per layer, top layer first. */
const MATRIX_LIT: [number, number, number][][] = [
  [[1, 0, 0.31], [3, 1, 0.25], [4, 0, 1.98], [6, 0, 2.98], [9, 0, 3.41], [11, 2, 3.41], [16, 2, 2.11], [17, 0, 3.51], [18, 0, 2.0], [20, 0, 1.04], [25, 0, 1.95], [26, 2, 1.11], [32, 0, 0.37]],
  [[3, 1, 2.56], [4, 1, 1.75], [6, 0, 3.31], [10, 0, 0.74], [12, 0, 2.34], [13, 0, 3.08], [15, 0, 2.64], [17, 0, 0.88], [19, 1, 1.04], [21, 0, 1.0], [23, 1, 1.97], [24, 0, 3.2], [33, 2, 3.29]],
  [[2, 0, 3.53], [8, 0, 3.23], [15, 1, 1.92], [20, 1, 4.09], [21, 0, 0.98], [22, 1, 2.18], [26, 2, 1.32], [28, 0, 1.69], [29, 0, 1.37], [30, 0, 2.33], [31, 1, 1.19], [33, 1, 2.35], [34, 0, 4.08]],
];
/** The cube's wall details at slab height (a wall is 43 wide, a slab 24 tall): crop marks in
 * the four corners, and the same ruled lines the cube's walls carry. */
const SLAB_TICKS = 'M1.5 5V1.5H5M38 1.5h3.5V5M1.5 19v3.5H5M38 22.5h3.5V19';
/* a rule under the heading, and one between each pair of tiles */
const SLAB_RULES = `M1.5 6.4h40M${(1 + TILE_W).toFixed(2)} 7.6v14M${(1 + TILE_W * 2).toFixed(2)} 7.6v14`;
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
  /** Draw the faces this many times, as layers one above the other. */
  stack?: number;
  /** Drawn as the staircase, with the list cut across its risers. */
  stairs?: boolean;
  /** Drawn as the graphics card. */
  gpu?: boolean;
  /** Drawn as the network on its plate. */
  net?: boolean;
  /** Drawn as a round plate carrying the gradient-descent path. */
  zeta?: boolean;
}[] = [
  // Design: the cube.
  { name: 'cube', faces: HERO_CUBE, top: ON_TOP, left: ON_LEFT, right: ON_RIGHT },
  // Development: the cube cut into two slabs. Every wall carries technologies; the drawing or code lies on top.
  { name: 'hex', faces: HEX_LAYER, stack: 2, wrap: 'translate(0 -1.25)', top: NONE, left: NONE, right: ON_TOP },
  // Marketing: three blocks rising like the bars of a chart. The list runs along their sides.
  { name: 'stairs', stairs: true, faces: [], top: NONE, left: NONE, right: NONE },
  // Hosting: a globe.
  {
    name: 'ball',
    sphere: true,
    wrap: 'translate(2.25 5.13) scale(0.955)',
    faces: [
      ['r', 'M5 51A45 45 0 1 0 95 51A45 45 0 1 0 5 51z'],
      ['t', 'M10.2 30A45 45 0 0 1 89.8 30A52 16 0 0 1 10.2 30z'],
    ],
    lines: 'M5 51A45 14 0 0 0 95 51M50 6A20 45 0 0 0 50 96M50 6A20 45 0 0 1 50 96',
    top: 'matrix(0.62 0 0 0.62 35.5 6)',
    left: 'matrix(0.68 0 0 0.68 18 37)',
    right: 'matrix(0.68 0 0 0.68 53 37)',
  },
  // AI: a tensor of three grids whose cells fire. No text on it.
  {
    name: 'zeta',
    zeta: true,
    faces: [],
    top: NONE,
    left: NONE,
    right: NONE,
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
  /* The technology picked on the Development stack; its code shows on the top face. */
  const tech = useSignal('');
  /* Which page of its list the solid is showing; a click on the list face turns the page. */
  const page = useSignal(0);
  /* Which graph the Design face shows; a click on the graph moves to the next. */
  const graph = useSignal(0);
  /* Which solid was showing before this one, so a change can be drawn as a hand-over. */
  const from = useSignal(-1);
  const last = useSignal(tab.value ?? 0);
  useTask$(({ track }) => {
    const now = track(() => tab.value) ?? 0;
    page.value = 0;
    // Design to Development: the cube is sliced where it stands. Note the pose it has at this
    // moment; the stylesheet holds the cube in it and gives it to the cuts and slabs drawn over it.
    if (typeof document !== 'undefined' && last.value === 0 && now === 1) {
      const svg = document.querySelector<SVGElement>('.wd-hero-cube');
      for (const face of ['t', 'l', 'r']) {
        const el = document.querySelector(`.wd-hero-cube .wd-body--cube .wd-body__faces > .${face}`);
        svg?.style.setProperty(`--p${face}`, el ? getComputedStyle(el).transform : 'none');
      }
    }
    from.value = last.value;
    last.value = now;
  });
  /* In light motion the solid only moves while it is "awake": for a few
     seconds after the page loads or a tab is picked (and while hovered, in CSS). */
  // eslint-disable-next-line qwik/no-use-visible-task
  /* Every face of a solid turns on its own animation, and they only agree because
     they start together. A click that redraws part of a solid restarts those parts'
     animations, so put every turning piece back on the oldest clock of its solid. */
  useVisibleTask$(({ cleanup }) => {
    const root = document.querySelector('.wd-hero-cube');
    if (!root) return;
    const sync = () => {
      for (const body of root.querySelectorAll('.wd-body.is-on')) {
        const turns = body.getAnimations({ subtree: true }).filter((a) => /turn/.test((a as CSSAnimation).animationName ?? ''));
        const t0 = Math.min(...turns.map((a) => (typeof a.startTime === 'number' ? a.startTime : Infinity)));
        if (!isFinite(t0)) continue;
        for (const a of turns) if (a.startTime !== t0) a.startTime = t0;
      }
    };
    const seen = new MutationObserver(sync);
    seen.observe(root, { childList: true, subtree: true });
    cleanup(() => seen.disconnect());
  });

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
      <svg viewBox="0 0 100 102" class={`wd-solid wd-solid--cube wd-hero-cube is-r${active} from-${from.value}`} aria-hidden="true">
        {SERVICES.map((s, i) => {
          const b = BODIES[i] ?? BODIES[0];
          return (
          <g key={s.name} class={['wd-body', `wd-body--${b.name}`, active === i && 'is-on']}>
          <g transform={b.wrap}>
          <g class="wd-body__faces">
            {b.sphere ? (
              <g class="wd-sphere">
                <ellipse class="wd-sphere__shadow" cx="50" cy="98" rx="34" ry="4" />
                {/* the far halves of the orbits, behind the globe */}
                {ORBITS.map(([rx, ry, rot], n) => (
                  <path key={n} class="wd-ping__orbit is-far" transform={`translate(50 51) rotate(${rot})`} d={`M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0`} />
                ))}
                <circle class="wd-sphere__body" cx="50" cy="51" r="45" />
                <g mask="url(#wdm-ball)" clip-path="url(#wdc-ball)">
                  <rect class="wd-sphere__dots" x="-5" y="0" width="110" height="102" />
                </g>
                {/* A globe's grid, seen from a little above: latitudes stay put,
                    meridians are great circles that turn with --yaw. */}
                <g clip-path="url(#wdc-ball)" class="wd-sphere__grid">
                  <ellipse class="lat" cx="50" cy="87.13" rx="22.50" ry="8.43" />
                  <ellipse class="lat" cx="50" cy="71.86" rx="38.97" ry="14.60" />
                  <ellipse class="lat" cx="50" cy="51.00" rx="45.00" ry="16.86" />
                  <ellipse class="lat" cx="50" cy="30.14" rx="38.97" ry="14.60" />
                  <ellipse class="lat" cx="50" cy="14.87" rx="22.50" ry="8.43" />
                  {[0, 30, 60, 90, 120, 150].map((l) => (
                    <circle key={l} class="mer" r="1" style={`--l:${l}deg`} />
                  ))}
                </g>
                <circle class="wd-sphere__shade" cx="50" cy="51" r="45" />
                {/* nodes and the routes between them: each route carries a pulse, each node answers with a ping */}
                <g class="wd-ping">
                  {/* a scan ring sweeping down the globe, and graduations inside the rim */}
                  <g clip-path="url(#wdc-ball)">
                    <g class="wd-ping__scan">
                      <ellipse class="wd-ping__scanglow" cx="50" cy="0" rx="46" ry="15" />
                      <ellipse class="wd-ping__scanline" cx="50" cy="0" rx="46" ry="15" />
                    </g>
                  </g>
                  <circle class="wd-ping__grad" cx="50" cy="51" r="42.6" />
                  {PING_LINKS.map((d, n) => (
                    <g key={d}>
                      <path class="wd-ping__route" d={d} />
                      <path class={`wd-ping__trail is-${n % 4}`} pathLength="1" d={d} style={`--k:${n}`} />
                      <path class="wd-ping__pulse" pathLength="1" d={d} style={`--k:${n}`} />
                    </g>
                  ))}
                  {PING_NODES.map(([x, y], n) => (
                    <g key={n} transform={`translate(${x} ${y})`} class={`wd-ping__n is-${n % 4}`}>
                      <circle class="wd-ping__halo" r="4.2" />
                      <circle class="wd-ping__halo" r="2.5" />
                      <circle class="wd-ping__ring" r="3.6" style={`--k:${n}`} />
                      <path class="wd-ping__brk" d="M-2.6 -1.2V-2.6H-1.2M1.2 -2.6H2.6V-1.2M2.6 1.2V2.6H1.2M-1.2 2.6H-2.6V1.2" />
                      <circle class="wd-ping__node" r="1.05" />
                    </g>
                  ))}
                  <g transform={`translate(${PING_HUB[0]} ${PING_HUB[1]})`} class="wd-ping__hubg">
                    <circle class="wd-ping__halo is-hub" r="9" />
                    <circle class="wd-ping__halo is-hub" r="5.5" />
                    <circle class="wd-ping__ring is-hub" r="7" style="--k:0" />
                    <circle class="wd-ping__ring is-hub" r="7" style="--k:3.5" />
                    <circle class="wd-ping__ret is-a" r="5.2" />
                    <circle class="wd-ping__ret is-b" r="7.4" />
                    <path class="wd-ping__cross" d="M-9.4 0h-2.2M9.4 0h2.2M0 -9.4v-2.2M0 9.4v2.2" />
                    <path class="wd-ping__hub" d="M0 -2.6L2.25 -1.3V1.3L0 2.6L-2.25 1.3V-1.3z" />
                    <circle class="wd-ping__core" r="0.95" />
                  </g>
                </g>
                <circle class="wd-sphere__shine" cx="50" cy="51" r="45" />
                <circle class="wd-sphere__rim" cx="50" cy="51" r="45" />
                {/* instrument rings outside the rim, and the near halves of two orbits with their craft */}
                <circle class="wd-ping__hud is-a" cx="50" cy="51" r="47.2" />
                <circle class="wd-ping__hud is-b" cx="50" cy="51" r="48.8" />
                {ORBITS.map(([rx, ry, rot], n) => (
                  <g key={n} transform={`translate(50 51) rotate(${rot})`}>
                    <path class="wd-ping__orbit" d={`M${-rx} 0A${rx} ${ry} 0 0 0 ${rx} 0`} />
                    <g class={`wd-ping__craft is-${n}`} style={`offset-path:path('M${-rx} 0A${rx} ${ry} 0 0 0 ${rx} 0A${rx} ${ry} 0 0 0 ${-rx} 0')`}>
                      <circle class="wd-ping__halo" r="2.6" />
                      <circle class="wd-ping__craftdot" r="0.95" />
                    </g>
                  </g>
                ))}
              </g>
            ) : b.zeta ? (
              // lowest grid first, so the ones above overlap it
              [2, 1, 0].map((k) => (
                <g key={k} transform={`translate(0 ${8 + k * 13})`}>
                  <g class="wd-mx__plane">
                    <path class="wd-mx__shadow" d={MX_SHADOW} />
                    <path class="wd-mx__sheet" d={MX_SHEET} />
                    <g transform={MX_TOP}>
                      {Array.from({ length: 36 }, (_, c) => (
                        <rect key={c} class="wd-mx__cell" x={(c % 6) * 8 + 0.9} y={Math.floor(c / 6) * 8 + 0.9} width="6.2" height="6.2" />
                      ))}
                      {MATRIX_LIT[k].map(([c, tone, delay]) => (
                        <rect
                          key={c}
                          class={`wd-mx__fire is-${tone}`}
                          x={(c % 6) * 8 + 0.9}
                          y={Math.floor(c / 6) * 8 + 0.9}
                          width="6.2"
                          height="6.2"
                          style={`animation-delay:${-delay}s`}
                        />
                      ))}
                    </g>
                  </g>
                </g>
              ))
            ) : b.net ? (
              <>
                {/* behind the hub: the whole ring and the far spokes */}
                <g transform="translate(0 24)">
                  <g class="wd-nt wd-nt--top">
                    <g transform={ON_TOP}>
                      <circle class="wd-nt__ring" cx="24" cy="24" r={NET_RING} />
                      <circle class="wd-nt__ring wd-nt__ring--in" cx="24" cy="24" r={NET_RING * 0.62} />
                      {NET_NODES.filter((n) => !n.front).map((n) => (
                        <path key={n.item} class="wd-nt__link" d={`M24 24L${n.u} ${n.w}`} />
                      ))}
                    </g>
                  </g>
                </g>
                {NET_NODES.filter((n) => !n.front).map((n) => (
                  <g key={n.item} class="wd-nt__orbit" style={`--a:${n.a};--b:${n.b}`}>
                    <circle class="wd-sphere__body" cx={n.sx} cy={n.sy} r="5" />
                    <circle class={`wd-nt__rim is-${n.item}`} cx={n.sx} cy={n.sy} r="5" />
                  </g>
                ))}
                <circle class="wd-sphere__body" cx="50" cy="51" r="15" />
                <circle class="wd-sphere__shade" cx="50" cy="51" r="15" />
                <circle class="wd-sphere__shine" cx="50" cy="51" r="15" />
                <circle class="wd-sphere__rim" cx="50" cy="51" r="15" />
                {/* in front of the hub: the near half of the ring, near spokes and their pulses */}
                <g transform="translate(0 24)">
                  <g class="wd-nt wd-nt--top">
                    <g transform={ON_TOP}>
                      <path class="wd-nt__ring" d={NET_FRONT_ARC} />
                      {NET_NODES.filter((n) => n.front).map((n) => (
                        <path key={n.item} class="wd-nt__link" d={`M24 24L${n.u} ${n.w}`} />
                      ))}
                      {NET_NODES.map((n) => (
                        <path key={n.item} class={`wd-nt__pulse is-${n.item}`} d={`M24 24L${n.u} ${n.w}`} pathLength="1" />
                      ))}
                    </g>
                  </g>
                </g>
                {NET_NODES.filter((n) => n.front).map((n) => (
                  <g key={n.item} class="wd-nt__orbit" style={`--a:${n.a};--b:${n.b}`}>
                    <circle class="wd-sphere__body" cx={n.sx} cy={n.sy} r="5" />
                    <circle class={`wd-nt__rim is-${n.item}`} cx={n.sx} cy={n.sy} r="5" />
                  </g>
                ))}
              </>
            ) : b.gpu ? (
              <>
                {GPU.map(([face, cls, d]) => (
                  <g key={cls} class={cls}>
                    <Face face={face} d={d} />
                  </g>
                ))}
                <g class="wd-gp wd-gp--l">
                  <g transform={GPU_L}>
                    <rect class="wd-gp__shroud" x="1.2" y="1.2" width="40.6" height="19" rx="1" />
                    {[11.5, 31.5].map((cx) => (
                      <g key={cx} transform={`translate(${cx} 10.7)`}>
                        <circle class="wd-gp__ring" r="8.6" />
                        <g class="wd-gp__fan">
                          <path class="wd-gp__blade" d={FAN_BLADES} />
                        </g>
                        <circle class="wd-gp__hub" r="1.9" />
                      </g>
                    ))}
                    <rect class="wd-gp__gold" x="5" y="36.4" width="22" height="2" />
                    <path class="wd-gp__notch" d="M11 36.4v2M13 36.4v2M15 36.4v2M17 36.4v2M19 36.4v2M21 36.4v2M23 36.4v2" />
                  </g>
                </g>
                <g class="wd-gp wd-gp--r">
                  <g transform={GPU_R}>
                    <rect class="wd-gp__shroud" x="1.6" y="2" width="14" height="34.4" />
                    {[6, 13, 20].map((y) => (
                      <rect key={y} class="wd-gp__port" x="4" y={y} width="9.2" height="4.2" rx="0.5" />
                    ))}
                    <path class="wd-gp__notch" d="M4 29h9.2M4 31h9.2M4 33h9.2" />
                  </g>
                </g>
              </>
            ) : b.stairs ? (
              STAIRS.map(([face, cls, d, cap]) => (
                <g key={cls + d} class={cls}>
                  <path class="wd-body__back" d={d} />
                  <Face face={face} d={d} />
                  {cap && <path class={cap} d={d} />}
                </g>
              ))
            ) : b.stack ? (
              // lowest layer first; each face is backed so the layer below does not show through
              Array.from({ length: b.stack }, (_, n) => b.stack! - 1 - n).map((n) => (
                <g key={n} class={n % 2 ? 'wd-layer' : 'wd-layer wd-layer--back'} transform={`translate(0 ${(n * (HEX_H + HEX_GAP)).toFixed(1)})`}>
                  {/* the layer's underside, and the shadow it throws on whatever is beneath it */}
                  <g transform={`translate(0 ${HEX_H + HEX_GAP})`}>
                    <path class="wd-layer__shadow t" d={b.faces[0][1]} />
                  </g>
                  <g transform={`translate(0 ${HEX_H})`}>
                    <path class="wd-layer__under t" d={b.faces[0][1]} />
                  </g>
                  {b.faces.map(([face, d]) => (
                    <path key={face} class={`wd-body__back ${face}`} d={d} />
                  ))}
                  {b.faces.map(([face, d]) => (
                    <Face key={face} face={face} d={d} />
                  ))}
                  {/* Six technologies on each wall, two across and three down; they ride the wall. */}
                  {(['l', 'r'] as const).map((side, c) => (
                    <g key={side} class={side}>
                      <g transform={side === 'l' ? ON_LEFT : ON_RIGHT}>
                        {/* the cube's corner marks and ruled lines, cut to the slab's height */}
                        <path class="wd-slabmark wd-slabmark--tick" d={SLAB_TICKS} />
                        <path class="wd-slabmark wd-slabmark--rule" d={SLAB_RULES} />
                        {/* the slab's heading, set like the cube's: its name on one wall, its place on the other */}
                        {side === 'l' ? (
                          <text class="wd-stack__head" x="3.4" y="4.9">
                            {STACK_NAMES[n]}
                          </text>
                        ) : (
                          <text class="wd-face__count" x="39.6" y="4.7" text-anchor="end">
                            {`0${n + 1} / 0${b.stack}`}
                          </text>
                        )}
                        {(STACK_TECH[n]?.[c] ?? []).map(([name, Logo], r) => {
                          const x = 1 + r * TILE_W;
                          return (
                            <g key={name} class={['wd-stack__tech', tech.value === name && 'is-on']}>
                              <rect
                                class="wd-stack__hit"
                                x={x + 0.6}
                                y="7.2"
                                width={TILE_W - 1.2}
                                height="14.9"
                                onPointerEnter$={() => (tech.value = name)}
                                onClick$={() => (tech.value = name)}
                              />
                              <svg class={`wd-stack__logo is-${(n * 2 + c + r) % 4}`} x={x + TILE_W / 2 - 4.1} y="8.2" width="8.2" height="8.2" viewBox="0 0 24 24">
                                <Logo />
                              </svg>
                              <text class="wd-stack__label" x={x + TILE_W / 2} y="20.3" text-anchor="middle">
                                {name}
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    </g>
                  ))}
                </g>
              ))
            ) : (
              <>
                {/* a solid backing under each face, so the page's grid cannot show through */}
                {b.faces.map(([face, d]) => (
                  <path key={`b${face}${d}`} class={`wd-body__back ${face}`} d={d} />
                ))}
                {b.faces.map(([face, d]) => (
                  <Face key={face + d} face={face} d={d} />
                ))}
              </>
            )}
            {b.extra && (
              <g transform={b.extra}>
                {FACES.cube.map(([face, d]) => (
                  <Face key={face} face={face} d={d} />
                ))}
              </g>
            )}
            {b.lines && !b.sphere && <path class="wd-body__line" d={b.lines} />}
            {b.stack && (
              <g class="wd-slice">
                {CUBE_SLABS.map(([k, o, t, l, f, r]) => (
                  <g key={k} class={`wd-slice__slab is-${k}`}>
                    {/* each wall sits in a group that holds the cube's pose on that plane */}
                    <g transform={`translate(0 ${o})`}>
                      <g class="wd-slice__pose is-t">
                        <path class="wd-body__back t" d={t} />
                        <Face face="t" d={t} />
                      </g>
                    </g>
                    <g class="wd-slice__pose is-l">
                      <path class="wd-body__back l" d={l} />
                      <Face face="l" d={l} />
                      <g transform={`translate(0 ${o}) ${ON_LEFT}`}>
                        <path class="wd-slabmark wd-slabmark--tick" d={SLAB_TICKS} />
                        <path class="wd-slabmark wd-slabmark--rule" d={SLAB_RULES} />
                      </g>
                    </g>
                    <g class="wd-slice__pose is-r">
                      <path class="wd-body__back f" d={f} />
                      <path class="wd-body__back r" d={r} />
                      <Face face="f" d={f} />
                      <Face face="r" d={r} />
                      <g transform={`translate(0 ${o}) ${ON_RIGHT}`}>
                        <path class="wd-slabmark wd-slabmark--tick" d={SLAB_TICKS} />
                        <path class="wd-slabmark wd-slabmark--rule" d={SLAB_RULES} />
                      </g>
                    </g>
                  </g>
                ))}
                <path class="wd-slice__cut wd-slice__cut--l" d={CUBE_CUT_L} pathLength="1" />
                <path class="wd-slice__cut wd-slice__cut--r" d={CUBE_CUT_R} pathLength="1" />
              </g>
            )}
          </g>
          <g class={['wd-face', active === i && 'is-on']}>
            {b.net && (
              <>
                <text class="wd-face__title" x="8" y="93" style="--i:0;--n:12">
                  {s.name}
                </text>
                <text class="wd-face__count" x="8" y="97.5" style="--i:0;--n:6">
                  {`0${i + 1} / 05`}
                </text>
                {NET_NODES.map((n) => (
                  <g key={n.item} class="wd-nt__orbit" style={`--a:${n.a};--b:${n.b}`}>
                    <text
                      class="wd-face__item wd-nt__name"
                      x={n.sx}
                      y={n.front ? n.sy + 9.4 : n.sy - 7}
                      text-anchor="middle"
                      style={`--i:${n.item + 1};--n:${s.items[n.item][0].length}`}
                    >
                      {s.items[n.item][0]}
                    </text>
                  </g>
                ))}
              </>
            )}
            {b.gpu && (
              <>
                <g class="wd-gp wd-gp--t">
                  <g transform={GPU_T}>
                    <text class="wd-face__title" x="3" y="12.5" style="--i:0;--n:12">
                      {s.name}
                    </text>
                    <text class="wd-face__count" x="45" y="12.5" text-anchor="end" style="--i:0;--n:6">
                      {`0${i + 1} / 05`}
                    </text>
                  </g>
                </g>
                <g class="wd-gp wd-gp--l">
                  <g transform={GPU_L}>
                    {s.items.slice(0, 4).map(([title], n) => (
                      <g key={title}>
                        <rect class="wd-face__tick" x={3 + (n % 2) * 20} y={24.4 + Math.floor(n / 2) * 5.4} width="1" height="2.2" />
                        <text class="wd-face__item" x={5.4 + (n % 2) * 20} y={26.5 + Math.floor(n / 2) * 5.4} style={`--i:${n + 1};--n:${title.length}`}>
                          {title}
                        </text>
                      </g>
                    ))}
                  </g>
                </g>
              </>
            )}
            {b.stairs && (
              <>
                {/* A chart set: bars rising from a slab, a line graph standing on it, a ring chart lying on it. */}
                <g class="wd-st wd-mk--t0">
                  <g transform={MK.top}>
                    <path class="wd-slabmark wd-slabmark--tick" d="M1.5 43v3.5H5M43 46.5h3.5V43" />
                    <circle class="wd-mk__ring is-base" cx="30" cy="31.5" r="9.4" />
                    {[[45, 0, 0], [30, 45, 1], [17, 75, 2]].map(([len, at, tone]) => (
                      <circle key={tone} class={`wd-mk__ring is-${tone}`} cx="30" cy="31.5" r="9.4" pathLength="100" stroke-dasharray={`${len} ${100 - len}`} stroke-dashoffset={-at} style={`--len:${len};--k:${tone}`} />
                    ))}
                  </g>
                </g>
                <g class="wd-st wd-mk--r5">
                  <g transform={MK.panel}>
                    <rect class="wd-mk__panel" x="0" y="0" width={MK.panelW} height={MK.panelH} />
                    <path class="wd-mk__grid" d={[1, 2, 3].map((n) => `M0 ${((MK.panelH * n) / 4).toFixed(2)}h${MK.panelW}`).join('')} />
                    <path class="wd-mk__area" d={`M1.5 17.5L5.5 15L9 16L13 10.5L16.5 11.5L20.8 4.5V${MK.panelH}H1.5z`} />
                    <path class="wd-mk__line" pathLength="1" d="M1.5 17.5L5.5 15L9 16L13 10.5L16.5 11.5L20.8 4.5" />
                    {[[5.5, 15], [13, 10.5], [20.8, 4.5]].map(([x, y]) => (
                      <circle key={x} class="wd-mk__dot" cx={x} cy={y} r="0.8" />
                    ))}
                  </g>
                </g>
                <g class="wd-st wd-mk--l0">
                  <g transform={MK.left}>
                    <text class="wd-face__title wd-mk__title" x="3" y="7.4" style="--i:0;--n:12">
                      {s.name}
                    </text>
                    <text class="wd-face__count" x="3.1" y="12.8" style="--i:0;--n:6">
                      {`0${i + 1} / 05`}
                    </text>
                    {[3, 4.5, 4, 6.5, 8, 10].map((h, n) => (
                      <rect key={n} class={`wd-mk__col is-${n % 4}`} x={25 + n * 2.6} y={13 - h} width="1.6" height={h} style={`--k:${n}`} />
                    ))}
                    <path class="wd-slab__seam" d="M24 13h17" />
                  </g>
                </g>
                <g class="wd-st wd-mk--r0">
                  <g transform={MK.right}>
                    {[...s.items.slice(0, 4).map(([t]) => t), ...MARKETING_EXTRAS].map((name, n) => (
                      <g key={name}>
                        <rect class={`wd-face__tick is-${n % 4}`} x={3 + (n % 2) * 20.5} y={2.4 + Math.floor(n / 2) * 4.5} width="0.8" height="2.2" />
                        <text class="wd-face__item wd-slab__name" x={5.2 + (n % 2) * 20.5} y={4.5 + Math.floor(n / 2) * 4.5} style={`--i:${n + 1};--n:${name.length}`}>
                          {name}
                        </text>
                      </g>
                    ))}
                  </g>
                </g>
              </>
            )}
            {/* Top face: who the service suits, over a faint plotted grid. */}
            <g class="wd-turn wd-turn--t">
            <g transform={b.top} class="wd-face__top">
              <path class="grid" d="M8 0v48M16 0v48M24 0v48M32 0v48M40 0v48M0 8h48M0 16h48M0 24h48M0 32h48M0 40h48" />
              {/* One square per grid cell: each lights under the pointer and fades after it. */}
              {Array.from({ length: 36 }, (_, c) => (
                <rect key={c} class="wd-face__cell" x={(c % 6) * 8} y={Math.floor(c / 6) * 8} width="8" height="8" />
              ))}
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
              <ListFace i={i} page={page.value} />
              <rect class="wd-face__hit" x="0" y="0" width="43" height="48" onClick$={() => page.value++} />
            </g>
            </g>
            <g class={['wd-turn', i === 0 ? 'wd-turn--l' : 'wd-turn--r']}>
            <g transform={i === 0 ? b.left : b.right}>
              <path class="tickmarks" d="M1.5 5V1.5H5M38 1.5h3.5V5M1.5 43v3.5H5M38 46.5h3.5V43" />
              <path class="grid" d="M0 12h43M0 24h43M0 36h43M10.75 0v48M21.5 0v48M32.25 0v48" />
              {b.stack && TECH_CODE[tech.value] ? (
                <g key={tech.value} class="wd-code">
                  <rect class="wd-code__win" x="1.5" y="3" width="40" height="42" />
                  <path class="wd-code__bar" d="M1.5 9.4h40" />
                  <text class="wd-code__file" x="4.4" y="7.6">
                    {TECH_CODE[tech.value].file}
                  </text>
                  <text class="wd-code__file" x="39" y="7.6" text-anchor="end">
                    {tech.value}
                  </text>
                  {TECH_CODE[tech.value].lines.map((line, n) => (
                    <CodeLine key={n} text={line} y={15.4 + n * 5} />
                  ))}
                </g>
              ) : (
                <g class="wd-face__art">
                  <FaceArt i={i} graph={i === 0 ? <LiveGraph sig={graph} /> : undefined} />
                </g>
              )}
              {i === 0 && <rect class="wd-face__hit" x="4" y="28" width="35" height="15" onClick$={() => graph.value++} />}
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
