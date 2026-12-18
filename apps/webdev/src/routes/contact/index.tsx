import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { Cells, PageTop } from '../../components/page';
import { SITE } from '../../site';

export default component$(() => (
  <>
    <PageTop
      words={[['Write', 'motion'], ['to', 'form'], ['us.', 'light']]}
      solids={[
        { k: 'tube', h: 1, s: { right: 'calc(var(--edge) + 3rem)', top: '3rem', width: '14rem' } },
        { k: 'ball', t: 'ca', s: { right: 'calc(var(--edge) + 17rem)', bottom: '-3.5rem', width: '8rem' } },
      ]}
    >
      <strong>Email is the quickest way to reach us.</strong> A person on the team reads every
      message and replies.
    </PageTop>
    <section class="wd-section border-b">
      <div class="wd-wrap">
        <div class="wd-box wd-cells wd-contact grid lg:grid-cols-2">
          <div class="p-6 lg:p-9">
            <h2 class="wd-h2">By email</h2>
            <a href={`mailto:${SITE.email}`} class="wd-contact__mail">
              {SITE.email}
            </a>
            <p class="mt-4 max-w-md text-muted-foreground">
              For a question, a problem with a site we look after, or anything that does not fit a form.
            </p>
          </div>
          <div class="p-6 lg:p-9">
            <h2 class="wd-h2">With a brief</h2>
            <p class="mt-3 max-w-md text-muted-foreground">
              For a new project. Four quick choices on the home page make a brief we can price, and it
              opens in your own email app.
            </p>
            <a href="/#start" class="wd-pageend__cta mt-6">
              Fill in the brief
            </a>
          </div>
        </div>
      </div>
    </section>
    <Cells
      title="What helps us reply well"
      items={[
        ['What you need', 'A new site, a redesign, a store, a portal, or a fix to something that exists.'],
        ['Where it is now', 'The address of your current site, if you have one, and what bothers you about it.'],
        ['When you need it', 'A date if there is one. No date is a fine answer too.'],
      ]}
    />
  </>
));

export const head: DocumentHead = {
  title: 'Contact — webdev.ca',
  meta: [{ name: 'description', content: 'Write to webdev.ca by email, or fill in the short project brief.' }],
};
