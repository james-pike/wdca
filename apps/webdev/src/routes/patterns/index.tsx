import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { Wave, WAVE_NAMES } from '../../components/wave';

/* Every wave pattern on one page, numbered, for choosing which to keep. Not linked from
   the site and kept out of search. */
export default component$(() => (
  <section class="wd-section">
    <div class="wd-wrap">
      <h1 class="wd-h2">Wave patterns</h1>
      <p class="wd-lead">All {WAVE_NAMES.length} kinds. The number is the one to quote; each is shown in the four accent colours in turn.</p>
      <ul class="wd-patterns mt-5">
        {WAVE_NAMES.map((name, k) => (
          <li key={name} class="wd-pattern">
            <Wave k={k} c={k} />
            <b>{String(k).padStart(2, '0')}</b>
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
));

export const head: DocumentHead = {
  title: 'Wave patterns — webdev.ca',
  meta: [{ name: 'robots', content: 'noindex' }],
};
