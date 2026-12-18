import { component$ } from '@builder.io/qwik';
import { Tooltip } from '@qwik-ui/styled';
import { FACES, Face } from './shapes';

/* What this site is built with, and a few lines of each to type out. */
const STACK = [
  { name: 'Qwik', code: ['export default', 'component$(() => {', '  return <Hero />;', '});'], why: 'Pages arrive as finished HTML and load code only for what you touch.' },
  { name: 'Qwik UI', code: ['<Tabs.Root>', '  <Tabs.List />', '  <Tabs.Panel />', '</Tabs.Root>'], why: 'Accessible menus, tabs, dialogs and carousels, styled to your brand.' },
  { name: 'Tailwind CSS', code: ['<div class="', '  grid gap-3', '  bg-card p-4', '  md:grid-cols-2">'], why: 'One small stylesheet for the whole site, driven by brand tokens.' },
  { name: 'TypeScript', code: ['type Brief = {', '  name: string;', '  budget?: Range;', '};'], why: 'Mistakes are caught while we build, not after you launch.' },
  { name: 'Edge hosting', code: ['/build/*', '  Cache-Control:', '  max-age=31536000,', '  immutable'], why: 'Your pages are served from a data centre near each visitor.' },
];

/** The strip of tools. Hovering one types its code onto the pyramid behind. */
export const BuiltWith = component$(() => {
  return (
    <ul class="wd-box wd-cells wd-cycle grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
      <li class="flex items-center p-3 text-sm text-muted-foreground">This site is built with</li>
      {STACK.map((t, i) => (
        <li key={t.name} data-k={i}>
          <Tooltip.Root gutter={6} flip>
            <Tooltip.Trigger class="flex w-full cursor-help items-center gap-2 p-3 text-left text-sm font-bold">
              <span class="wd-tick" aria-hidden="true" />
              {t.name}
            </Tooltip.Trigger>
            <Tooltip.Panel class="max-w-60 text-sm">{t.why}</Tooltip.Panel>
          </Tooltip.Root>
        </li>
      ))}
    </ul>
  );
});

/** The big pyramid behind the strip; its right face is the screen. */
export const CodePyramid = component$(() => {
  return (
    <div class="wd-shapes" aria-hidden="true">
      <svg viewBox="0 0 100 100" class="wd-solid wd-solid--pyr wd-hero-pyr">
        {FACES.pyr.map(([face, d]) => (
          <Face key={face} face={face} d={d} />
        ))}
        {STACK.map((t, i) => (
          <g key={t.name} class={`wd-code wd-code-${i}`} transform="matrix(1 -0.558 0 1 53.5 0)">
            {t.code.map((line, n) => (
              <text key={n} x="0" y={62 + n * 3.9} style={`--i:${n};--n:${line.length}`} xml:space="preserve">
                {line}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
});
