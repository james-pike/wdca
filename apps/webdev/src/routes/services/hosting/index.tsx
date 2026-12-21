import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { ServicePage } from '../../../components/service-page';

export default component$(() => <ServicePage i={3} />);

export const head: DocumentHead = {
  title: 'Hosting — webdev.ca',
  meta: [{ name: 'description', content: 'Edge hosting, domains and backups from webdev.ca.' }],
};
