import { component$, useContext } from '@builder.io/qwik';
import { BrandCube, Shapes } from '../shapes';
import { ServiceTabContext } from '../service-tab';
import { SERVICES, ServicePanel } from './services';
import { buttonVariants } from '@qwik-ui/styled';
import { cn } from '@qwik-ui/utils';
import { HeroCube } from '../service-cube';

/** What this site itself is built with; each one explains why it is here. */
/* Fixed star positions (percent of the hero box) so the sky is the same on
   every render and nothing shifts on load. */
const STARS = [
  [6, 18, 2], [14, 62, 1], [22, 30, 1], [31, 78, 2], [38, 12, 1], [47, 52, 1],
  [53, 24, 2], [58, 84, 1], [64, 40, 1], [71, 14, 1], [76, 66, 2], [83, 32, 1],
  [88, 76, 1], [93, 20, 2], [97, 54, 1], [44, 90, 1], [10, 88, 1], [68, 94, 1],
];

/* A few yellow four-point sparks among the stars. */
const SPARKS = [[49, 9, 14], [94, 55, 11], [60, 70, 9]];

/* One short line under each service name in the hero strip. */
const SUBS = [
  'Brand, pages, tokens',
  'Sites, stores, portals',
  'Search, content, email',
  'Edge, domains, backups',
  'Assistants, with limits',
];

/* One four-word headline per service. Each word takes the look that suits it:
   form is plain and solid, light glows, depth is extruded, motion leans. */
const HEADLINES: [string, 'form' | 'light' | 'depth' | 'motion'][][] = [
  [['Form', 'form'], ['light', 'light'], ['depth', 'depth'], ['motion', 'motion']],
  [['Structure', 'depth'], ['logic', 'form'], ['speed', 'motion'], ['polish', 'light']],
  [['Search', 'light'], ['words', 'form'], ['proof', 'depth'], ['reach', 'motion']],
  [['Edge', 'form'], ['speed', 'motion'], ['backups', 'depth'], ['care', 'light']],
  [['Ask', 'motion'], ['answer', 'light'], ['limit', 'form'], ['review', 'depth']],
];

/* The bold line under the headline, one per service. Kept short enough to stay on one line. */
const SUBTITLES = [
  'Brands and pages people enjoy using.',
  'Sites, stores and tools, built to last.',
  'The right visitors, found and kept.',
  'Fast, backed up and looked after.',
  'Assistants that help, within limits.',
];

export const Hero = component$(() => {
  const tab = useContext(ServiceTabContext);
  return (
    <section class="wd-hero relative overflow-x-clip border-b">
      <Shapes items={[
        { k: 'sq', t: 'soft', s: { right: '0', top: '0', width: '30%', height: '100%' } },
        { k: 'sq', t: 'fade-u', s: { left: '0', bottom: '0', width: '24%', height: '42%' } },
        { k: 'rule', s: { left: '70%', top: '74%', width: '1px', height: '26%' } },
        { k: 'oct', s: { left: 'calc(24% - 3.5rem)', bottom: '-3.6rem', width: '7rem' } },
      ]} />
      <BrandCube style={{ left: 'calc(70% - 6rem)', bottom: '-6.5rem', width: '12rem' }} />
      <div class="wd-sky" aria-hidden="true">
        {STARS.map(([x, y, s], i) => (
          <i key={i} style={{ left: `${x}%`, top: `${y}%`, width: `${s}px`, height: `${s}px` }} />
        ))}
        {SPARKS.map(([x, y, s], i) => (
          <i key={`s${i}`} class="wd-spark" style={{ left: `${x}%`, top: `${y}%`, width: `${s}px`, height: `${s}px` }} />
        ))}
      </div>

      <div class="wd-wrap relative grid items-center gap-6 py-10 md:grid-cols-[1.15fr_0.85fr] md:py-16">
        <div>
          {/* Each word is set the way it reads: solid, lit, extruded, moving. */}
          <h1 data-lines="2" class={`wd-display wd-hero__title is-r${tab.value ?? 0} text-[2.6rem] sm:text-6xl lg:text-7xl`}>
            {(HEADLINES[tab.value ?? 0] ?? HEADLINES[0]).map(([word, look], n) => (
              <>
                <span key={word} class={`wd-w wd-w--${look}`}>
                  {word}
                  {n < 3 ? ',' : '.'}
                </span>{' '}
              </>
            ))}
          </h1>
          <p data-lines="1" class="wd-hero__sub mt-6 max-w-xl text-lg">
            <strong>{SUBTITLES[tab.value ?? 0] ?? SUBTITLES[0]}</strong>
          </p>
          <div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#start" class={cn(buttonVariants({ look: 'primary', size: 'lg' }), 'wd-cta px-7')}>
              Start a project
            </a>
          </div>

        </div>

        {/* The hero picture: the services cube, with its tabs. */}
        <HeroCube />

        {/* The services, as the hero's control strip. They are tabs: the page for the
            selected one fills the slot under them, and the cube turns to match. */}
        <div id="services" class="wd-box wd-svcbox md:col-span-2">
        <div class="wd-cells wd-svcstrip grid" role="group" aria-label="Services">
          {SERVICES.map((sv, i) => (
            <button
              key={sv.name}
              type="button"
              class="wd-svc"
              aria-pressed={(tab.value ?? 0) === i}
              onClick$={() => (tab.value = i)}
              onPointerEnter$={(e) => {
                // Hover is enough on a mouse; touch keeps to taps.
                if (e.pointerType === 'mouse') tab.value = i;
              }}
              onFocus$={() => (tab.value = i)}
            >
              <span data-lines="1" class="wd-svc__name">
                <span class="wd-tick" aria-hidden="true" />
                {sv.name}
              </span>
              <span class="wd-svc__sub">{SUBS[i]}</span>
            </button>
          ))}
        </div>
        <ServicePanel active={tab.value ?? 0} />
        </div>
      </div>
    </section>
  );
});
