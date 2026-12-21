import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { ServicePage } from '../../../components/service-page';

export default component$(() => <ServicePage i={1} />);

export const head: DocumentHead = {
  title: 'Development — webdev.ca',
  meta: [{ name: 'description', content: 'Websites, stores and portals built by webdev.ca.' }],
};
