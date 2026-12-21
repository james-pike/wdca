import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { Cells, PageEnd, PageTop } from '../../components/page';
import { Faq } from '../../components/sections/faq';

/* The fuller version of the section the home page shows. */
export default component$(() => (
  <>
    <PageTop words={[['Asked', 'form'], ['often,', 'light'], ['answered', 'depth'], ['plainly.', 'motion']]}>
      <strong>Every question, in six groups.</strong> If yours is not here, put it in the project brief.
    </PageTop>
    <Faq full />
    <PageEnd title="Tell us what you are building." href="/#start" action="Start a project" />
  </>
));

export const head: DocumentHead = {
  title: 'Questions — webdev.ca',
  meta: [{ name: 'description', content: 'Answers to the questions people ask webdev.ca first, in six groups: general, design, development, marketing, hosting and AI.' }],
};
