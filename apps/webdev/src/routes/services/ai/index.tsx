import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { ServicePage } from '../../../components/service-page';

export default component$(() => <ServicePage i={4} />);

export const head: DocumentHead = {
  title: 'AI — webdev.ca',
  meta: [{ name: 'description', content: 'AI assistants with limits, built by webdev.ca.' }],
};
