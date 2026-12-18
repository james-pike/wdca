import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { Cells, PageEnd, PageTop } from '../../components/page';

export default component$(() => (
  <>
    <PageTop
      words={[['A', 'form'], ['fixed', 'depth'], ['price,', 'form'], ['in', 'form'], ['writing.', 'light']]}
      solids={[
        { k: 'hex', h: 1, s: { right: 'calc(var(--edge) + 3rem)', top: '2.5rem', width: '14rem' } },
        { k: 'cone', t: 'zap', s: { right: 'calc(var(--edge) + 17rem)', bottom: '-3rem', width: '8rem' } },
      ]}
    >
      <strong>Every project is priced from its scope.</strong> You get the scope and the price in
      writing before anything starts, so the number does not move while we work.
    </PageTop>
    <Cells
      title="What you pay for"
      lead="There are three parts, and only the first applies to every project."
      items={[
        ['The project', 'Design and build, for one fixed price. The written scope lists every page type and feature it covers.'],
        ['A care plan', 'Hosting, updates, backups and small changes each month, for as long as you want us to look after the site.'],
        ['Extras', 'Things you add when you need them, such as a logo, copywriting, a second language or an assistant.'],
      ]}
    />
    <Cells
      title="What moves the price"
      lead="These are the questions we ask before quoting."
      items={[
        ['How many kinds of page', 'Ten pages that share a layout cost less than four that are each different.'],
        ['Selling or signing in', 'A store, a portal or anything with accounts is more work than pages to read.'],
        ['Languages', 'English and French together need a plan for every page, label and email.'],
        ['Connections', 'Payments, accounting, shipping and other tools each have to be wired in and tested.'],
        ['Who writes the words', 'Copy you supply is quicker than copy we write from interviews.'],
        ['The date', 'A fixed launch date can mean more people on the job at once.'],
      ]}
    />
    <PageEnd title="Answer four questions and we will reply with a range." href="/#start" action="Fill in the brief" />
  </>
));

export const head: DocumentHead = {
  title: 'Pricing — webdev.ca',
  meta: [{ name: 'description', content: 'How webdev.ca prices a project: a fixed price from a written scope, an optional care plan, and extras.' }],
};
