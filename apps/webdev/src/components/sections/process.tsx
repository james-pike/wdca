import { component$ } from '@builder.io/qwik';
import { Wave } from '../wave';
import { Shapes } from '../shapes';
import { Rig } from '../rigs';

const STEPS = [
  ['Listen', 'A call about your business, your customers and what the site has to do. You get a written scope and a fixed price.'],
  ['Sketch', 'Wordmark, colours and the key pages designed for phone and desktop. You see real screens, not mood boards.'],
  ['Build', 'We write the site and share a private link that updates as we go, so you can click through it early.'],
  ['Launch and look after', 'We move your domain over, watch the first days closely, then keep the site updated and backed up.'],
];

/* One shape per step: a conversation, a sketch, built blocks, the launch dot. */
const GLYPHS = ['wd-glyph--ci', 'wd-glyph--tri', 'wd-glyph--bars', 'wd-glyph--ci is-ca'];

export const Process = component$(() => {
  return (
    <section id="process" class="wd-section border-b bg-muted/40">
      <Shapes items={[
        { k: 'sq', t: 'fade-d', s: { left: '50%', top: '0', width: '20%', height: '50%' } },
        { k: 'sq', t: 'fade-u', s: { left: '0', bottom: '0', width: '50%', height: '58%' } },
        { k: 'rule', s: { left: '50%', top: '0', width: '1px', height: '100%' } },
        { k: 'tube', s: { left: 'calc(70% - 10rem)', bottom: '-8rem', width: '20rem' } },
        { k: 'cone', t: 'zap', h: 1, s: { left: 'calc(var(--edge) - 15.4rem)', top: '6rem', width: '21rem' } },
      ]} />
      <Rig k="stairs" side="right" />
      <div class="wd-wrap">
        <h2 class="wd-h2">From first call to launch</h2>
        <p class="wd-lead">Four steps, in this order, with something to look at after each one.</p>
        <ol class="wd-box wd-cells mt-5 grid sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <li key={title} class="wd-wavehost p-5">
              <div class="flex items-start justify-between">
                <span class={['wd-num', i === 2 && 'wd-num--zap', i === 3 && 'wd-num--ca']} aria-hidden="true">
                  {i + 1}
                </span>
                <i class={['wd-glyph', GLYPHS[i]]} aria-hidden="true" />
              </div>
              <Wave k={[2, 10, 11, 8][i]} c={i} mode="strip" />
              <h3 class="mt-3 text-lg font-bold">{title}</h3>
              <p class="mt-1 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
});
