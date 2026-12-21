import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { ServicePage } from '../../../components/service-page';

export default component$(() => <ServicePage i={0} />);

export const head: DocumentHead = {
  title: 'Design — webdev.ca',
  meta: [{ name: 'description', content: 'Brand and page design from webdev.ca: logos, pages, design tokens and accessibility.' }],
};
