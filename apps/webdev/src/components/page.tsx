import { Slot, component$ } from '@builder.io/qwik';
import { Wave } from './wave';
import { Shapes, type Shape } from './shapes';

type Look = 'form' | 'light' | 'depth' | 'motion';

/**
 * The top of a page that is not the home page: a headline whose words take the
 * same four looks as the hero's, a lead paragraph, and solids in the margins.
 */
export const PageTop = component$<{ words: [string, Look][]; solids?: Shape[] }>(({ words, solids }) => (
  <section class="wd-section wd-pagetop border-b">
    <Shapes
      items={[
        { k: 'sq', t: 'fade-d', s: { right: '0', top: '0', width: '34%', height: '100%' } },
        { k: 'rule', s: { left: '50%', top: '0', width: '1px', height: '100%' } },
        ...(solids ?? []),
      ]}
    />
    <div class="wd-wrap">
      <h1 class="wd-display wd-hero__title text-[2.6rem] sm:text-6xl lg:text-7xl">
        {words.map(([word, look]) => (
          <>
            <span key={word} class={`wd-w wd-w--${look}`}>
              {word}
            </span>{' '}
          </>
        ))}
      </h1>
      <div class="wd-hero__sub mt-6 max-w-2xl text-lg">
        <Slot />
      </div>
    </div>
  </section>
));

/** A titled panel of cells, used for the body of each page. */
export const Cells = component$<{ title: string; lead?: string; items: [string, string][]; cols?: 2 | 3 }>(
  ({ title, lead, items, cols = 3 }) => (
    <section class="wd-section border-b">
      <div class="wd-wrap">
        <h2 class="wd-h2">{title}</h2>
        {lead && <p class="wd-lead">{lead}</p>}
        <ul class={['wd-box wd-cells wd-cycle wd-pagecells mt-5 grid sm:grid-cols-2', cols === 3 && 'lg:grid-cols-3']}>
          {items.map(([name, text], n) => (
            <li key={name} class="wd-wavehost p-5 lg:p-7">
              <Wave k={[9, 6, 11, 1, 7, 5][n % 6] + (title.length % 3)} c={n} mode="side" />
              <h3 class="flex items-center gap-2">
                <span class="wd-tick" aria-hidden="true" />
                {name}
              </h3>
              <p class="mt-2 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  ),
);

/** The closing band: one line and the way on. */
export const PageEnd = component$<{ title: string; href: string; action: string }>(({ title, href, action }) => (
  <section class="wd-section">
    <div class="wd-wrap wd-wavehost flex flex-wrap items-center justify-between gap-5">
      <Wave k={7} c={1} mode="side" />
      <h2 class="wd-h2 max-w-2xl">{title}</h2>
      <a href={href} class="wd-pageend__cta">
        {action}
      </a>
    </div>
  </section>
));
