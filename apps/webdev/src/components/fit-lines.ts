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
