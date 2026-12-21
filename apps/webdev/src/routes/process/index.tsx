import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { Cells, PageEnd, PageTop } from '../../components/page';
import { Process } from '../../components/sections/process';

/* The fuller version of the section the home page shows. */
export default component$(() => (
  <>
    <PageTop words={[['Listen,', 'form'], ['sketch,', 'light'], ['build,', 'depth'], ['launch.', 'motion']]}>
      <strong>Four steps, in this order.</strong> Each one ends with something you can hold.
    </PageTop>
    <Process />
    <Cells
      title="What you have after each step"
      cols={2}
      items={[
        ['After Listen', 'A written scope and a fixed price.'],
        ['After Sketch', 'The wordmark, colours and key pages, shown as real screens for phone and desktop.'],
        ['After Build', 'A private link to the working site, which you have been able to click through as it grew.'],
        ['After Launch', 'Your domain pointing at the new site, which we keep updated and backed up.'],
      ]}
    />
    <PageEnd title="Tell us what you are building." href="/#start" action="Start a project" />
  </>
));

export const head: DocumentHead = {
  title: 'Process — webdev.ca',
  meta: [{ name: 'description', content: 'The four steps of a webdev.ca project, from the first call to launch, and what you have after each.' }],
};
