import { component$, useVisibleTask$ } from '@builder.io/qwik';

/**
 * A test aid: a small list, pinned under the header on the right, of the
 * animations running right now, grouped by where they are. It re-reads the
 * page once a second and only touches the DOM when the list has changed, so
 * it adds next to nothing to the load it reports.
 */
export const MotionList = component$(() => {
  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(
    ({ cleanup }) => {
      const box = document.querySelector<HTMLElement>('.wd-motionlist');
      if (!box) return;
      const NAMES: [RegExp, string][] = [
        [/^wd-turn-/, 'solid turning'],
        [/^wd-ball-/, 'sphere turning'],
        [/^wd-fa-/, 'drawing'],
        [/^wd-w-/, 'headline effect'],
        [/^wd-(settle|tumble|headin|face-in)/, 'change-over'],
      ];
      const where = (el: Element) =>
        el.closest('.wd-hero-cubewrap') ? 'Hero solid'
        : el.closest('.wd-hero__title') ? 'Hero headline'
        : el.closest('.wd-svcpage') ? 'Service page'
        : el.closest('header') ? 'Header'
        : el.closest('footer') ? 'Footer'
        : (el.closest('section')?.id ?? 'Other').replace(/^./, (c) => c.toUpperCase());
      let last = '';
      const read = () => {
        const vh = window.innerHeight;
        const rows = new Map<string, number>();
        let total = 0;
        for (const a of document.getAnimations()) {
          if (a.playState !== 'running') continue;
          const el = (a.effect as KeyframeEffect | null)?.target;
          if (!el || box.contains(el)) continue;
          const name = (a as CSSAnimation).animationName ?? 'transition';
          const label = NAMES.find(([re]) => re.test(name))?.[1] ?? name;
          const r = el.getBoundingClientRect();
          const off = r.top > vh || r.bottom < 0 ? ' (out of view)' : '';
          const key = `${where(el)}: ${label}${off}`;
          rows.set(key, (rows.get(key) ?? 0) + 1);
          total++;
        }
        const lite = document.documentElement.classList.contains('wd-lite');
        const lines = [...rows].sort().map(([k, n]) => `<li><span>${k}</span><b>${n}</b></li>`).join('');
        const html = `<p>${total} running · ${lite ? 'light' : 'full'} motion</p><ul>${lines || '<li><span>Nothing is animating</span></li>'}</ul>`;
        if (html !== last) {
          last = html;
          box.innerHTML = html;
        }
      };
      read();
      const t = setInterval(read, 1000);
      cleanup(() => clearInterval(t));
    },
    { strategy: 'document-ready' },
  );
  return <div class="wd-motionlist" aria-hidden="true" />;
});
