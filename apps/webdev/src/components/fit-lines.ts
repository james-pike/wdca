/**
 * Line caps. An element marked `data-lines="2"` may run to two lines and no more. Its normal
 * size comes from the stylesheet; when a font, text size, letter spacing or case option (or a
 * narrow screen) pushes it past its cap, the text is stepped down in size until it fits.
 * Nothing changes while the text is within its cap, which is always the case with the site's
 * own settings.
 */
const MIN_SCALE = 0.6;
const STEP = 0.03;

const lineCount = (el: HTMLElement) => {
  const cs = getComputedStyle(el);
  const size = parseFloat(cs.fontSize);
  const lh = parseFloat(cs.lineHeight) || size * 1.2;
  return Math.round(el.getBoundingClientRect().height / lh);
};

const fitOne = (el: HTMLElement) => {
  const cap = Number(el.dataset.lines) || 1;
  el.style.fontSize = '';
  if (lineCount(el) <= cap) return;
  const base = parseFloat(getComputedStyle(el).fontSize);
  for (let k = 1 - STEP; k >= MIN_SCALE - 0.001; k -= STEP) {
    el.style.fontSize = `${(base * k).toFixed(2)}px`;
    if (lineCount(el) <= cap) return;
  }
};

/** Keeps every capped element within its lines. Returns a function that stops it. */
export const watchLineCaps = (): (() => void) => {
  let queued = 0;
  const run = () => {
    queued = 0;
    document.querySelectorAll<HTMLElement>('[data-lines]').forEach(fitOne);
  };
  const queue = () => {
    if (!queued) queued = requestAnimationFrame(run);
  };
  // the text itself changing (a tab switch), or the settings on <html>
  const seen = new MutationObserver((list) => {
    if (list.some((m) => m.type !== 'attributes' || m.target === document.documentElement || m.attributeName === 'class')) queue();
  });
  seen.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tt', 'class'] });
  seen.observe(document.body, { childList: true, characterData: true, subtree: true });
  addEventListener('resize', queue);
  document.fonts?.ready.then(queue);
  run();
  return () => {
    seen.disconnect();
    removeEventListener('resize', queue);
    cancelAnimationFrame(queued);
  };
};

/**
 * The speed tokens. CSS cannot scale every animation's duration at once, so the rate is set
 * on the animations themselves: on those running now, and on each new one as it starts.
 */
export const watchSpeed = (): (() => void) => {
  const rate = () => {
    const tt = document.documentElement.getAttribute('data-tt') ?? '';
    return /\bspeed-slow\b/.test(tt) ? 0.5 : /\bspeed-fast\b/.test(tt) ? 1.75 : 1;
  };
  let last = 1;
  const all = () => {
    const r = rate();
    if (r === 1 && last === 1) return;
    last = r;
    for (const a of document.getAnimations()) if (a.playbackRate !== r) a.playbackRate = r;
  };
  const one = (e: AnimationEvent) => {
    const r = rate();
    if (r === 1 || !(e.target instanceof Element)) return;
    for (const a of e.target.getAnimations()) if (a.playbackRate !== r) a.playbackRate = r;
  };
  const seen = new MutationObserver(all);
  seen.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tt'] });
  document.addEventListener('animationstart', one, true);
  all();
  return () => {
    seen.disconnect();
    document.removeEventListener('animationstart', one, true);
  };
};

/** The header follows the page. It marks the link of the section being read (`is-here`),
    names that section beside the logo where the links are hidden, fills a thin line along
    its lower edge as the page is read, and takes `is-scrolled` once the page has left the
    top. Returns a function that stops it. */
export function watchHeader(): () => void {
  const header = document.querySelector<HTMLElement>('.wd-header');
  if (!header) return () => {};
  const IDS = ['services', 'work', 'speed', 'process', 'questions', 'start'];
  let queued = false;
  const run = () => {
    queued = false;
    const y = window.scrollY;
    const room = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('is-scrolled', y > 8);
    header.style.setProperty('--read', room > 0 ? Math.min(1, y / room).toFixed(4) : '0');
    /* the section under a line a third of the way down the window */
    const line = header.offsetHeight + window.innerHeight * 0.33;
    let here = '';
    for (const id of IDS) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= line) here = id;
    }
    let label = '';
    for (const link of header.querySelectorAll<HTMLElement>('[data-spy]')) {
      const on = link.dataset.spy === here;
      link.classList.toggle('is-here', on);
      if (on && !label) label = link.dataset.spyLabel ?? '';
    }
    const now = header.querySelector<HTMLElement>('.wd-headnow');
    if (now && now.textContent !== label) now.textContent = label;
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(run);
    }
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  run();
  return () => {
    window.removeEventListener('scroll', queue);
    window.removeEventListener('resize', queue);
  };
}

/** Wave patterns rest while they are off screen: each `.wd-wave` gets `is-out` when it
    leaves the window, and global.css pauses it. Patterns added later (a tab opening, a
    page change) are picked up as they arrive. Returns a function that stops it. */
export function watchWaves(): () => void {
  if (!('IntersectionObserver' in window)) return () => {};
  const seen = new WeakSet<Element>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.target.classList.toggle('is-out', !e.isIntersecting);
    },
    { rootMargin: '80px' },
  );
  const scan = () => {
    for (const el of document.querySelectorAll('.wd-wave')) {
      if (!seen.has(el)) {
        seen.add(el);
        io.observe(el);
      }
    }
  };
  let queued = false;
  const mo = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    setTimeout(() => {
      queued = false;
      scan();
    }, 300);
  });
  mo.observe(document.body, { childList: true, subtree: true });
  scan();
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}
