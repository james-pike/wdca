import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { ServicePage } from '../../../components/service-page';

export default component$(() => <ServicePage i={2} />);

export const head: DocumentHead = {
  title: 'Marketing — webdev.ca',
  meta: [{ name: 'description', content: 'Search, content and email from webdev.ca.' }],
};
