import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { buttonVariants } from '@qwik-ui/styled';
import { cn } from '@qwik-ui/utils';

export default component$(() => {
  return (
    <section class="wd-wrap py-20">
      <h1 class="wd-display text-5xl">That page has vanished.</h1>
      <p class="wd-lead">The address may be old or mistyped. The home page has everything.</p>
      <a href="/" class={cn(buttonVariants({ look: 'primary', size: 'md' }), 'mt-6 px-5')}>
        Go to the home page
      </a>
    </section>
  );
});

export const head: DocumentHead = { title: 'Page not found — webdev.ca' };
