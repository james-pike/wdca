import { component$, Slot, useContextProvider, useSignal, useVisibleTask$ } from '@builder.io/qwik';
import { useLocation } from '@builder.io/qwik-city';
import { watchHeader, watchLineCaps, watchSpeed, watchWaves } from '../components/fit-lines';
import { Footer } from '../components/footer';
import { Header } from '../components/header';
import { MotionList } from '../components/motion-list';
import { ServiceTabContext } from '../components/service-tab';
import { SolidDefs } from '../components/shapes';

export default component$(() => {
  const serviceTab = useSignal<number | undefined>(0);
  useContextProvider(ServiceTabContext, serviceTab);

  // Sections that are off screen get `wd-off`, which pauses every animation in
  // them, so only what is in view costs anything to draw.
  const loc = useLocation();
  // eslint-disable-next-line qwik/no-use-visible-task
  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(
    ({ cleanup }) => {
      const stops = [watchLineCaps(), watchSpeed(), watchHeader(), watchWaves()];
      cleanup(() => stops.forEach((stop) => stop()));
    },
    { strategy: 'document-ready' },
  );
  useVisibleTask$(
    ({ track, cleanup }) => {
      track(() => loc.url.pathname);
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.target.classList.toggle('wd-off', !e.isIntersecting)),
        { rootMargin: '80px' },
      );
      document.querySelectorAll('main section, main > div, footer, .wd-svcpage__art, .wd-hero-cubewrap').forEach((el) => io.observe(el));
      cleanup(() => io.disconnect());
    },
    { strategy: 'document-ready' },
  );

  // A bordered box inside a cell carries its own grid. Slide that grid so its lines continue
  // the cell's pattern, as if both were cut from one sheet, wherever the box happens to sit.
  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(
    ({ track, cleanup }) => {
      track(() => loc.url.pathname);
      const register = () => {
        const pitch = parseFloat(getComputedStyle(document.documentElement).fontSize) * 0.75;
        document.querySelectorAll<HTMLElement>('.wd-cells > :not(.wd-cells) :is(.wd-facepic, .wd-faqgroup, pre.wd-code)').forEach((box) => {
          const cell = box.closest<HTMLElement>('.wd-cells > :not(.wd-cells)');
          if (!cell) return;
          const b = box.getBoundingClientRect();
          const c = cell.getBoundingClientRect();
          const dx = b.left + box.clientLeft - (c.left + cell.clientLeft);
          const dy = b.top + box.clientTop - (c.top + cell.clientTop);
          box.style.setProperty('--gx', `${(-(((dx % pitch) + pitch) % pitch)).toFixed(2)}px`);
          box.style.setProperty('--gy', `${(-(((dy % pitch) + pitch) % pitch)).toFixed(2)}px`);
        });
      };
      register();
      const ro = new ResizeObserver(register);
      ro.observe(document.body);
      // tabs and accordions redraw or move the boxes
      const later = () => setTimeout(register, 700);
      document.addEventListener('click', later);
      cleanup(() => {
        ro.disconnect();
        document.removeEventListener('click', later);
      });
    },
    { strategy: 'document-ready' },
  );

  return (
    <>
      <a href="#main" class="wd-skip">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Slot />
      </main>
      <Footer />
      <SolidDefs />
      <MotionList />
    </>
  );
});
