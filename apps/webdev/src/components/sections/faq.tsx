import { component$ } from '@builder.io/qwik';
import { Wave } from '../wave';
import { Link } from '@builder.io/qwik-city';
import { Shapes } from '../shapes';
import { FacePic } from '../service-cube';
import { Accordion } from '@qwik-ui/styled';

/* Questions grouped by discipline. Each group is a tab; each tab shows its
   questions in two columns. */
const RAW: { name: string; qs: [string, string][] }[] = [
  {
    name: 'General',
    qs: [
      ['How long does a website take?', 'A company website usually takes a few weeks from the first call. Stores, portals and anything with sign-in take longer, and the written scope gives you dates before we start.'],
      ['What does it cost?', 'Every project gets a fixed price based on its scope. Use the project brief below and we will reply with a range before anyone commits to anything.'],
      ['Do you only work with Canadian businesses?', 'Most of our clients are in Canada and we build for Canadian needs first: English and French, Canadian taxes and Canadian payment options. We take on other work when it is a good fit.'],
      ['Who owns the site when it is finished?', 'You do. The design, content and code for your site are yours, and you can move it to another host at any time.'],
    ],
  },
  {
    name: 'Design',
    qs: [
      ['We already have a logo. Do you start again?', 'No. We start from what you have and only redraw what does not hold up on a screen, such as a mark that blurs at small sizes.'],
      ['Will I see the design before it is built?', 'Yes. You see the key pages for phone and desktop as real screens, and we build once you have approved them.'],
      ['Can you design a whole brand, not only a website?', 'Yes. A wordmark, colours, type and the rules for using them, delivered as files you can hand to a printer or another supplier.'],
      ['How many rounds of changes do we get?', 'The scope names the number of rounds for each stage, so both sides know where they stand. Small corrections along the way do not count as a round.'],
    ],
  },
  {
    name: 'Development',
    qs: [
      ['Can I edit the site myself?', 'Yes. We set up editing for the parts you change often, such as products, pages and news, and we handle the rest under a care plan.'],
      ['We already have a site. Can you make it faster?', 'Often, yes. We look at what is slowing it down and tell you whether it needs tuning or a rebuild.'],
      ['Can it connect to the tools we already use?', 'Usually. Payments, accounting, shipping and email tools mostly have ways to connect, and we check yours before quoting.'],
      ['What is it built with?', 'Qwik, TypeScript and Tailwind CSS, the same tools as this site. They are open source, so another developer can pick the work up.'],
    ],
  },
  {
    name: 'Marketing',
    qs: [
      ['Will the site show up in search?', 'We set up the parts search engines read: titles, descriptions, structured data and a sitemap. Where you rank also depends on your content and your competition, so we do not promise positions.'],
      ['Do you write the content?', 'We can. We write service pages, landing pages and articles from a conversation with you, and you approve everything before it goes live.'],
      ['How will I know if it is working?', 'You get a plain monthly summary of visits, enquiries and sales, measured without tracking people across other sites.'],
      ['Can you send our emails too?', 'Yes. Order, welcome and follow-up emails designed to match the site, sent through a provider that you hold the account for.'],
    ],
  },
  {
    name: 'Hosting',
    qs: [
      ['Where is the site hosted?', 'On a global network that serves each page from a data centre near the visitor. If your data has to stay in Canada, tell us and we will plan for it.'],
      ['What happens if something breaks?', 'We watch the site and fix problems under the care plan. Your content and data are backed up on a schedule and can be restored.'],
      ['Can we keep our domain and email?', 'Yes. Your domain stays registered to you, and moving the website does not have to touch your email.'],
      ['Can we leave later?', 'Yes. The site and its data are yours, and we hand over everything another host would need.'],
    ],
  },
  {
    name: 'AI',
    qs: [
      ['What would we use AI for?', 'Jobs with a clear shape: answering common questions from your own pages, sorting enquiries, drafting product copy for someone to approve.'],
      ['Will it make things up?', 'It can, which is why we limit what it answers from and keep a person in charge of anything that matters, such as prices and policies.'],
      ['What does it see of our data?', 'Only what the job needs. We set the limits with you in writing before anything is switched on.'],
      ['Do we have to use it?', 'No. Most sites do not need it, and we will say so when that is the case.'],
    ],
  },
];

/* Split each group's questions into the two columns once, up front. */
const GROUPS = RAW.map((g) => ({
  name: g.name,
  cols: [g.qs.filter((_, i) => i % 2 === 0), g.qs.filter((_, i) => i % 2 === 1)],
}));

/**
 * One tab's questions: two columns, each its own accordion, so opening an
 * answer only lengthens its own column. It is a component of its own because
 * it keeps each group's two accordions together.
 */
const FaqCols = component$<{ group: number }>(({ group }) => {
  const g = GROUPS[group];
  return (
    <div class="wd-faq__cols grid md:grid-cols-2">
      <Accordion.Root class="px-5 [&>*:last-child]:border-b-0">
        {g.cols[0].map(([q, a]) => (
          <Accordion.Item key={q} class="wd-faq-item">
            <Accordion.Trigger class="py-4 text-left text-base font-bold lg:text-lg">{q}</Accordion.Trigger>
            <Accordion.Content class="text-base text-muted-foreground">{a}</Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
      <Accordion.Root class="px-5 [&>*:last-child]:border-b-0">
        {g.cols[1].map(([q, a]) => (
          <Accordion.Item key={q} class="wd-faq-item">
            <Accordion.Trigger class="py-4 text-left text-base font-bold lg:text-lg">{q}</Accordion.Trigger>
            <Accordion.Content class="text-base text-muted-foreground">{a}</Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
});

/** `full` is the Questions page, with every group. The home page shows the first three
    and links to the rest. */
export const Faq = component$<{ full?: boolean }>(({ full }) => {
  const shown = full ? GROUPS.length : 3;
  const total = GROUPS.reduce((n, g) => n + g.cols.flat().length, 0);
  return (
    <section id="questions" class="wd-section border-b">
      <Shapes items={[
        { k: 'sq', t: 'soft', s: { right: '0', top: '0', width: '30%', height: '100%' } },
        { k: 'sq', t: 'fade-d', s: { left: '0', top: '0', width: '24%', height: '60%' } },
        { k: 'rule', s: { left: '50%', top: '0', width: '1px', height: '100%' } },
        { k: 'rule', t: 'jog', s: { left: '50%', bottom: '-1px', width: '20%', height: '2px' } },
        { k: 'ball', t: 'zap', s: { left: 'calc(50% - 0.45rem)', bottom: '-0.45rem', width: '0.9rem' } },
        { k: 'ball', t: 'ca', s: { left: 'calc(70% - 0.45rem)', bottom: '-0.45rem', width: '0.9rem' } },
        { k: 'ball', s: { left: 'calc(24% - 6rem)', bottom: '-6rem', width: '12rem' } },
        { k: 'hex', h: 1, s: { right: 'calc(var(--edge) - 15.4rem)', top: '2rem', width: '21rem' } },
        { k: 'ball', t: 'ca', h: 1, s: { left: 'calc(var(--edge) - 12.6rem)', top: '16rem', width: '16.8rem' } },
      ]} />
      <div class="wd-wrap">
        <div class="wd-box wd-acc-ca wd-cells grid lg:grid-cols-[0.5fr_1.5fr]">
          {/* Heading in the left column, with the drawing for the open tab under it. */}
          <div class="wd-faqside p-5 lg:p-6">
            <div class="wd-faqside__in flex flex-col">
            <h2 class="wd-h2">Questions people ask first</h2>
            <p class="wd-lead">
              Not here? Put it in the project brief and we will answer it with the reply.
            </p>
              {/* The groups, as a list to jump from. */}
              <ul class="wd-faqnav">
                {GROUPS.map((g, gi) => (
                  <li key={g.name}>
                    <a href={`${gi < shown ? '' : '/questions/'}#faq-${g.name.toLowerCase()}`} class={`wd-faqnav__a is-g${gi % 4}`}>
                      <span class="wd-faqnav__n">{String(gi + 1).padStart(2, '0')}</span>
                      {g.name}
                      <span class="wd-faqnav__count">{g.cols.flat().length}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div class="wd-artstack wd-facestack wd-arts--faqt" aria-hidden="true">
                {[5, 0, 1, 2, 3, 4].map((i, n) => (
                  <FacePic key={i} i={i} class={`wd-art a-${n}`} />
                ))}
              </div>
              <Wave k={19} c={1} mode="strip" />
            </div>
          </div>

          {/* Every group is on the page, one under another, each with its title. */}
          <div class="wd-faq min-w-0">
            {GROUPS.slice(0, shown).map((g, gi) => (
              <div key={g.name} id={`faq-${g.name.toLowerCase()}`} class={`wd-faqgroup is-g${gi % 4}`}>
                <div class="wd-faqgroup__head">
                  <span class="wd-faqgroup__n" aria-hidden="true">{String(gi + 1).padStart(2, '0')}</span>
                  <h3 class="wd-faqgroup__title">{g.name}</h3>
                  <Wave k={[2, 8, 10, 7, 3, 0][gi % 6]} c={gi} mode="inline" />
                  <span class="wd-faqgroup__count">{g.cols.flat().length} questions</span>
                </div>
                <FaqCols group={gi} />
              </div>
            ))}
            {!full && (
              <Link href="/questions/" class="wd-more wd-more--cell">
                All {total} questions, in {GROUPS.length} groups <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
});
