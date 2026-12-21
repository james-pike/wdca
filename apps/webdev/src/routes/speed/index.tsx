import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { Cells, PageEnd, PageTop } from '../../components/page';
import { Speed } from '../../components/sections/speed';

/* The fuller version of the section the home page shows. */
export default component$(() => (
  <>
    <PageTop words={[['Fast', 'form'], ['by', 'light'], ['design,', 'depth'], ['always.', 'motion']]}>
      <strong>Speed is planned, not patched.</strong> It comes from how the site is built and how it is served.
    </PageTop>
    <Speed />
    <Cells
      title="What that means for a visitor"
      items={[
        ['The page answers at once', 'Nothing is rebuilt in the browser first, so a button works as soon as it is on the screen.'],
        ['The second visit is quicker', 'Scripts and styles are kept by the browser, so a returning visitor downloads very little.'],
        ['Distance matters less', 'Pages are served from a data centre near each visitor, not from one server far away.'],
      ]}
    />
    <PageEnd title="Tell us what you are building." href="/#start" action="Start a project" />
  </>
));

export const head: DocumentHead = {
  title: 'How it stays fast — webdev.ca',
  meta: [{ name: 'description', content: 'How webdev.ca keeps every site fast: resumability, two caching rules and delivery from the edge.' }],
};
