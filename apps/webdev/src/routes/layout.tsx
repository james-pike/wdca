import { component$, Slot, useContextProvider, useSignal, useVisibleTask$ } from '@builder.io/qwik';
import { useLocation } from '@builder.io/qwik-city';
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
  useVisibleTask$(
    ({ track, cleanup }) => {
      track(() => loc.url.pathname);
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.target.classList.toggle('wd-off', !e.isIntersecting)),
        { rootMargin: '80px' },
      );
      document.querySelectorAll('main section, main > div, footer').forEach((el) => io.observe(el));
      cleanup(() => io.disconnect());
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
      {/* A blank stretch below the footer for checking load: nothing here moves. */}
      <div class="wd-quiet" aria-hidden="true">
        <p>Quiet zone: nothing on screen is animating here.</p>
      </div>
      <SolidDefs />
      <MotionList />
    </>
  );
});
