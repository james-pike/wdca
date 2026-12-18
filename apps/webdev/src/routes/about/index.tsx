import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { Cells, PageEnd, PageTop } from '../../components/page';

export default component$(() => (
  <>
    <PageTop
      words={[['One', 'form'], ['team,', 'depth'], ['start', 'light'], ['to', 'form'], ['finish.', 'motion']]}
      solids={[
        { k: 'cube', h: 1, s: { right: 'calc(var(--edge) + 2rem)', top: '3rem', width: '15rem' } },
        { k: 'oct', t: 'ca', s: { right: 'calc(var(--edge) + 16rem)', bottom: '-4rem', width: '9rem' } },
      ]}
    >
      <strong>webdev.ca is a design studio for the web.</strong> The people who draw your site are the
      people who code it, host it and answer when you write.
    </PageTop>
    <Cells
      title="What we hold to"
      lead="Four habits shape every project."
      cols={2}
      items={[
        ['One team for the whole job', 'Design, code, hosting and care are done by the same people, so nothing is lost between a designer and a developer.'],
        ['Built by hand', 'Each site is written for the business it serves. We do not start from a bought theme and bend it to fit.'],
        ['Fast as a rule', 'Speed is part of the design from the first sketch. It is not a round of fixes at the end.'],
        ['Yours to keep', 'The design, content and code are yours, and you can move the site to another host at any time.'],
      ]}
    />
    <Cells
      title="Who we work with"
      items={[
        ['Canadian businesses', 'English and French, Canadian taxes and Canadian payment options are part of the plan from the start.'],
        ['Shops and suppliers', 'Stores, staff ordering portals and the admin screens that run behind them.'],
        ['Teams without a web team', 'We act as yours: one address to write to for changes, questions and new ideas.'],
      ]}
    />
    <PageEnd title="Tell us what you are building." href="/#start" action="Start a project" />
  </>
));

export const head: DocumentHead = {
  title: 'About — webdev.ca',
  meta: [{ name: 'description', content: 'webdev.ca is a Canadian design studio for the web. One team designs, builds and hosts every site.' }],
};
