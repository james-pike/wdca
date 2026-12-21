import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { Cells, PageEnd, PageTop } from '../../components/page';
import { Work } from '../../components/sections/work';

/* The fuller version of the section the home page shows. */
export default component$(() => (
  <>
    <PageTop words={[['Sites,', 'form'], ['stores,', 'light'], ['portals,', 'depth'], ['more.', 'motion']]}>
      <strong>Fifteen kinds of project in five areas.</strong> Every one is written for the business it serves.
    </PageTop>
    <Work full />
    <PageEnd title="Tell us what you are building." href="/#start" action="Start a project" />
  </>
));

export const head: DocumentHead = {
  title: 'What we build — webdev.ca',
  meta: [{ name: 'description', content: 'Marketing sites, stores, portals, 3D and AI: every kind of project webdev.ca builds, with what each includes.' }],
};
