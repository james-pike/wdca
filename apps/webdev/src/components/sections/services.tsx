import { component$, useContext, useSignal } from '@builder.io/qwik';
import { Wave } from '../wave';
import { Shapes } from '../shapes';
import { Badge, Tabs, buttonVariants } from '@qwik-ui/styled';
import { cn } from '@qwik-ui/utils';
import { ServiceTabContext } from '../service-tab';
import { FacePic } from '../service-cube';
import { ThemeCells } from '../theme-tokens';

export const SERVICES = [
  {
    name: 'Design',
    lead: 'Your own look, on pages people can use.',
    body: 'We start from your brand, or build one with you, and turn it into a set of colours, type and components that every page shares.',
    items: [
      ['Brand and logo', 'Wordmarks, icons and colour systems drawn as clean vector paths.'],
      ['Page design', 'Layouts for phone, tablet and desktop, designed together.'],
      ['Design tokens', 'Colours, type and spacing kept in one place, so a rebrand is a small change.'],
      ['Accessibility', 'Readable contrast, keyboard access and clear focus on every control.'],
      ['Components', 'Buttons, forms, cards and menus drawn once and reused on every page.'],
      ['Motion', 'Small movements that show what changed, and stay out of the way.'],
    ],
    fits: 'New brands and tired websites',
  },
  {
    name: 'Development',
    lead: 'Hand-built sites that open instantly.',
    body: 'We write the site in Qwik, so visitors get a finished page first and the code for a menu or a cart only when they reach for it.',
    items: [
      ['Marketing sites', 'Pages you can edit, that stay fast as they grow.'],
      ['Online stores', 'Catalogue, cart, checkout and order emails.'],
      ['Portals and admin', 'Staff ordering, approvals, invoicing and reports behind a sign-in.'],
      ['Integrations', 'Payments, accounting, shipping and the tools you already run on.'],
      ['Booking sites', 'Dates, places and deposits, with confirmations by email.'],
      ['English and French', 'One site in both languages, with a switch that keeps your place.'],
    ],
    fits: 'Stores, portals and custom tools',
    /* One per item: what the left column shows while that cell is selected. */
    details: [
      {
        lead: 'Pages you can edit, that stay fast.',
        body: 'Your team changes text and images without a developer, and the site stays quick as pages are added, because each one is built ahead of time.',
        points: ['Edit text and images yourself', 'New pages from ready-made sections', 'Built ahead of time, so it opens fast'],
      },
      {
        lead: 'A store built around your catalogue.',
        body: 'Catalogue, cart and checkout are made for what you sell, and each order sends the right emails to you and to your customer.',
        points: ['Catalogue with variants and stock', 'Cart, checkout and payment', 'Order emails for you and the customer'],
      },
      {
        lead: 'The back office, behind a sign-in.',
        body: 'Staff order, approve, invoice and report in one place, and each person sees only what their role allows.',
        points: ['Roles and permissions', 'Ordering, approvals and invoicing', 'Reports you can export'],
      },
      {
        lead: 'Connected to the tools you run on.',
        body: 'We link the site to payments, accounting and shipping, so an order or a booking is entered once and turns up everywhere it is needed.',
        points: ['Payments and accounting', 'Shipping and inventory', 'Your existing tools, through their APIs'],
      },
      {
        lead: 'Dates, places and deposits, sorted.',
        body: 'Visitors pick a date and a place, pay a deposit and get a confirmation by email, and you see every booking on one calendar.',
        points: ['Live availability', 'Deposits and payments', 'Confirmations and reminders by email'],
      },
      {
        lead: 'One site, both languages.',
        body: 'Every page exists in English and French, and the switch keeps the visitor on the page they were reading.',
        points: ['A language switch that keeps your place', 'Addresses and search set up for each language', 'One place to edit both versions'],
      },
    ],
    feature: {
      title: 'The stack',
      detail: {
        lead: 'Tools picked to suit the job.',
        body: 'These are the ones we reach for most, from the page in the browser down to the database and the services behind it.',
        points: ['Qwik and TypeScript in the browser', 'PostgreSQL, SQLite and Redis for data', 'Rust, Node.js and Python behind it'],
      },
      text: 'We pick the tools to suit the job. These are the ones we reach for most, from the page in the browser down to the database and the services behind it.',
      specs: [
        ['Front end', 'Qwik, Qwik City, TypeScript, Tailwind CSS'],
        ['Data', 'PostgreSQL, SQLite, Redis'],
        ['Services', 'Rust, Node.js, Python'],
        ['Hosting', 'Cloudflare, Vercel, Docker'],
      ],
    },
  },
  {
    name: 'Marketing',
    lead: 'Get found, then make the visit count.',
    body: 'A fast page is the start. We set up the parts that bring people in and show you what they do once they arrive.',
    items: [
      ['Search / SEO', 'Titles, descriptions, structured data and a sitemap on every page.'],
      ['Content', 'Service pages, landing pages and articles written for your customers.'],
      ['Email', 'Order, welcome and follow-up emails that match your brand.'],
      ['Measurement', 'Privacy-friendly analytics and a plain monthly summary.'],
    ],
    fits: 'Sites that need more of the right visitors',
    /* One per item: what the left column shows while that cell is selected. */
    details: [
      {
        lead: 'Be the answer when people search.',
        body: 'Every page gets a clear title, a description and structured data, so search engines know what it is and show it properly. A fast, well-built page does the rest.',
        points: ['Titles and descriptions written page by page', 'Structured data for richer search results', 'A sitemap that keeps itself up to date'],
      },
      {
        lead: 'Words written for your customers.',
        body: 'We write around the questions your customers ask, in plain language, so a visitor finds the answer and knows what to do next.',
        points: ['Service and landing pages', 'Articles that answer real questions', 'One voice across the whole site'],
      },
      {
        lead: 'Emails that sound like you.',
        body: 'Order confirmations, welcomes and follow-ups are designed with the site, so they match your brand and arrive when they are useful.',
        points: ['Order and receipt emails', 'Welcome and follow-up messages', 'Checked in the common mail apps'],
      },
      {
        lead: 'Know what each visit led to.',
        body: 'Privacy-friendly analytics show which pages bring people in and what they do next, without following individuals around the web.',
        points: ['Goals for calls, forms and sales', 'Which pages and searches bring visitors', 'A plain summary every month'],
      },
    ],
  },
  {
    name: 'Hosting',
    lead: 'Hosted at the edge, run by its builders.',
    body: 'Your site is published to a global network and cached close to each visitor. We watch it, update it and keep the backups.',
    items: [
      ['Edge delivery', 'Pages and images cached in data centres near your visitors.'],
      ['Domains and SSL', 'Your domain, certificates and redirects, set up and renewed.'],
      ['Updates', 'Content changes and dependency updates without downtime.'],
      ['Backups', 'Your content and data copied on a schedule, ready to restore.'],
    ],
    fits: 'Anyone who would rather not run servers',
    /* One per item: what the left column shows while that cell is selected. */
    details: [
      {
        lead: 'Close to every visitor.',
        body: 'Pages and images are cached in data centres around the world, so each visitor is served from one nearby.',
        points: ['Cached in data centres near your visitors', 'Images sized for each screen', 'Holds up when traffic spikes'],
      },
      {
        lead: 'Your name, kept secure.',
        body: 'We set up your domain, its certificates and its redirects, and renew them so nothing lapses.',
        points: ['Domain and DNS set up for you', 'Certificates renewed before they expire', 'Redirects from your old addresses'],
      },
      {
        lead: 'Changes without downtime.',
        body: 'Content changes and software updates go out as a new version beside the old one, and visitors move over only once it is ready.',
        points: ['Content changes published for you', 'Dependencies kept up to date', 'A quick way back to the previous version'],
      },
      {
        lead: 'A copy ready to restore.',
        body: 'Your content and data are copied on a schedule and kept apart from the live site, so a mistake or a failure can be undone.',
        points: ['Copies made on a schedule', 'Stored apart from the live site', 'Restored when you ask'],
      },
    ],
  },
  {
    name: 'AI',
    lead: 'Automation where it saves real time.',
    body: 'We add AI to a site or an internal tool when there is a clear job for it, and keep a person in charge of anything that matters.',
    items: [
      ['Site assistants', 'Answers drawn from your own pages, products and policies.'],
      ['Content help', 'First drafts of product copy and translations for you to approve.'],
      ['Back-office tasks', 'Sorting enquiries, matching orders and filling in the boring fields.'],
      ['Guardrails', 'Clear limits on what the assistant can see and do.'],
    ],
    fits: 'Teams with repetitive work',
    /* One per item: what the left column shows while that cell is selected. */
    details: [
      {
        lead: 'Answers from your own pages.',
        body: 'The assistant answers visitors from your pages, products and policies, and says so when it does not know.',
        points: ['Answers drawn from your content', 'Links back to the source page', 'Hands over to a person when needed'],
      },
      {
        lead: 'First drafts, for you to approve.',
        body: 'AI writes first drafts of product copy and translations. Nothing is published until someone on your team approves it.',
        points: ['Product descriptions drafted', 'English and French translations', 'A person approves every change'],
      },
      {
        lead: 'The boring fields, filled in.',
        body: 'Enquiries are sorted, orders matched and routine fields filled in, so your staff spend their time on the cases that need them.',
        points: ['Enquiries sorted by topic', 'Orders matched to records', 'Unclear cases left for a person'],
      },
      {
        lead: 'Clear limits on what it can do.',
        body: 'Each assistant has a fixed list of what it can see and do, and anything outside that list is refused.',
        points: ['Access limited to what the job needs', 'Actions that matter need a person', 'A record of what it did'],
      },
    ],
    feature: {
      title: 'Private inference',
      detail: {
        lead: 'Your data stays on our rig.',
        body: 'For sensitive business data, the model runs on our own machine in Canada. Your documents and prompts never go to an outside AI provider.',
        points: ['Two GPUs chained to work as one, with 96 GB of memory', 'Open-weight models, run locally', 'Nothing sent to an outside provider'],
      },
      text: 'For sensitive business data, the model runs on our own machine in Canada. Your documents and prompts never go to an outside AI provider.',
      specs: [
        ['GPU', '2 × NVIDIA RTX 6000 Ada'],
        ['VRAM', '96 GB'],
        ['Models', 'Open weights, run locally'],
        ['Data', 'Stays on the rig'],
      ],
    },
  },
];

export const Services = component$(() => {
  const tab = useContext(ServiceTabContext);

  return (
    <section id="services" class="wd-section border-b">
      <Shapes items={[
        { k: 'sq', t: 'soft', s: { left: '0', top: '0', width: '24%', height: '100%' } },
        { k: 'sq', t: 'fade-d', s: { right: '0', top: '0', width: '30%', height: '62%' } },
        { k: 'rule', s: { left: '70%', top: '0', width: '1px', height: '100%' } },
        { k: 'rule', t: 'jog', s: { left: '50%', bottom: '-1px', width: '20%', height: '2px' } },
        { k: 'ball', t: 'zap', s: { left: 'calc(70% - 0.45rem)', bottom: '-0.45rem', width: '0.9rem' } },
        { k: 'ball', t: 'web', s: { left: 'calc(50% - 0.45rem)', bottom: '-0.45rem', width: '0.9rem' } },
        { k: 'ball', s: { left: 'calc(24% - 7rem)', bottom: '-7rem', width: '14rem' } },
        { k: 'oct', h: 1, s: { right: 'calc(var(--edge) - 15rem)', top: '3rem', width: '20rem' } },
        { k: 'tube', t: 'web', h: 1, s: { left: 'calc(var(--edge) - 15rem)', top: '17rem', width: '19rem' } },
      ]} />
      <div class="wd-wrap">
        {/* The heading follows the selected service, so the hero strip above
            (or the tabs below) rewrites this whole area. */}
        <div class={`wd-svchead is-r${tab.value ?? 0}`}>
          <h2 class="wd-h2">{SERVICES[tab.value ?? 0].lead}</h2>
          <p class="wd-lead">{SERVICES[tab.value ?? 0].body}</p>
        </div>

        <Tabs.Root bind:selectedIndex={tab} class="wd-box mt-5">
          <Tabs.List class="wd-tabs flex h-auto w-full justify-start overflow-x-auto rounded-none border-b pt-2.5">
            {SERVICES.map((s) => (
              <Tabs.Tab key={s.name} class="rounded-xs px-4 py-1.5 text-sm sm:text-base">
                {s.name}
              </Tabs.Tab>
            ))}
          </Tabs.List>

          {SERVICES.map((s) => (
            <Tabs.Panel key={s.name} class="mt-0">
              <div class="wd-cells grid lg:grid-cols-[0.8fr_1.2fr]">
                <div class="flex flex-col p-5">
                  <h3 class="text-2xl leading-tight font-bold tracking-tight">
                    {s.name}, from the team that does the rest too.
                  </h3>
                  <p class="mt-2 flex-1 text-muted-foreground">
                    One team for the whole job: design, code, marketing and hosting under one
                    roof, so nothing gets lost between suppliers.
                  </p>
                  <div class="mt-4 flex flex-wrap items-center gap-2">
                    <a href="#start" class={cn(buttonVariants({ look: 'primary', size: 'sm' }), 'px-3')}>
                      Ask about {s.name === 'AI' ? 'AI' : s.name.toLowerCase()}
                    </a>
                    <Badge look="outline" class="font-medium">
                      Good for: {s.fits}
                    </Badge>
                  </div>
                </div>

                <ul class="wd-cells wd-cycle grid sm:grid-cols-2">
                  {s.items.map(([title, text]) => (
                    <li key={title} class="p-5">
                      <h4 class="flex items-center gap-2 font-bold">
                        <span class="wd-tick" aria-hidden="true" />
                        {title}
                      </h4>
                      <p class="mt-1 text-sm text-muted-foreground">{text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
});

/**
 * The page that belongs to a service tab. The hero's strip is the row of
 * tabs; this fills the slot directly under it.
 */
const CELL_SOLIDS = ['cube', 'oct', 'hex', 'tube', 'pyr', 'cyl', 'cone', 'wedge'] as const;

export const ServicePanel = component$<{ active: number }>(({ active }) => {
  const s = SERVICES[active] ?? SERVICES[0];
  /* Which cell is selected, remembered per service; the first one until a cell is picked. */
  const pick = useSignal({ tab: -1, n: 0 });
  const picked = pick.value.tab === active ? pick.value.n : 0;
  /* A service with details gives its left column to the selected cell's topic. */
  /* The wide cell under the items can be picked too; it comes after the last item. */
  const onFeature = !!s.feature && picked === s.items.length;
  const detail = onFeature ? s.feature?.detail : s.details?.[picked];
  return (
    <div class={`wd-svcpage wd-cells grid lg:grid-cols-[0.85fr_1.15fr] is-r${active}`} role="region" aria-label={s.name}>
      <div class="flex flex-col p-5 lg:p-6">
        {detail ? (
          <div key={picked} class="wd-svcpage__detail" aria-live="polite">
            <p class="wd-svcpage__topic">
              <span class="wd-tick" aria-hidden="true" />
              {onFeature ? s.feature?.title : s.items[picked][0]}
            </p>
            <h2 data-lines="2" class="wd-svcpage__lead">{detail.lead}</h2>
            <p class="wd-svcpage__body mt-3 text-muted-foreground">{detail.body}</p>
            <ul class="wd-svcpage__points">
              {detail.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <h2 data-lines="2" class="wd-svcpage__lead">{s.lead}</h2>
            <p class="wd-svcpage__body mt-3 text-muted-foreground">{s.body}</p>
          </>
        )}
        {/* The service's topics, to move between, and where to read more. */}
        <div class="wd-svcpage__more">
          <p class="wd-svcpage__morehead">In {s.name === 'AI' ? 'AI' : s.name.toLowerCase()}</p>
          <ul class="wd-svcpage__index">
            {s.items.map(([title, text], n) => (
              <li key={title}>
                <button type="button" aria-pressed={!!s.details && picked === n} onClick$={() => (pick.value = { tab: active, n })}>
                  <b>{String(n + 1).padStart(2, '0')}</b>
                  {title}
                  <span>{text.split(/[,.]/)[0]}</span>
                </button>
              </li>
            ))}
          </ul>
          <p class="wd-svcpage__links">
            <a href="/work/">See what we build →</a>
            <a href="/process/">How a project runs →</a>
            <a href="/questions/">Questions →</a>
          </p>
        </div>
        <div class="mt-4 flex flex-wrap items-center gap-2">
          <a href="#start" class={cn(buttonVariants({ look: 'primary', size: 'md' }), 'px-5')}>
            Ask about {s.name === 'AI' ? 'AI' : s.name.toLowerCase()}
          </a>
          <Badge look="outline" class="font-medium">
            Good for: {s.fits}
          </Badge>
        </div>
        {/* Whatever room is left under the words. */}
        <Wave k={12 + active * 2 + (picked % 3)} c={active} mode="rest" />
      </div>
      <ul class={['wd-svcpage__items wd-cells wd-cycle grid sm:grid-cols-2', s.items.length > 4 && 'is-many']}>
        {/* Design: the cells hold the page's own theme string and its settings. */}
        {active === 0 && <ThemeCells key="theme" />}
        {active !== 0 && s.items.map(([title, text], n) => (
          <li
            key={title}
            class={['p-5 lg:p-7', s.details && 'is-pick', s.details && picked === n && 'is-on']}
            tabIndex={s.details ? 0 : undefined}
            aria-current={s.details && picked === n ? 'true' : undefined}
            onClick$={() => (pick.value = { tab: active, n })}
            onFocus$={() => (pick.value = { tab: active, n })}
            onPointerEnter$={(e) => {
              // Hover is enough on a mouse; touch keeps to taps.
              if (e.pointerType === 'mouse') pick.value = { tab: active, n };
            }}
          >
            <span class="wd-svcpage__n" aria-hidden="true">{n + 1}</span>
            {/* A pattern with a wave passing through it fills the cell's upper part. */}
            <Wave k={n + active * 5} c={n} />
            <h3 class="flex items-center gap-2 font-bold">
              <span class="wd-tick" aria-hidden="true" />
              {title}
            </h3>
            <p class="wd-svcpage__text mt-1 text-sm text-muted-foreground">{text}</p>
          </li>
        ))}
        {s.feature && (
          <li
            key="feature"
            class={['wd-svcpage__wide p-5 lg:p-7 sm:col-span-2 is-pick', onFeature && 'is-on']}
            tabIndex={0}
            aria-current={onFeature ? 'true' : undefined}
            onClick$={() => (pick.value = { tab: active, n: s.items.length })}
            onFocus$={() => (pick.value = { tab: active, n: s.items.length })}
            onPointerEnter$={(e) => {
              if (e.pointerType === 'mouse') pick.value = { tab: active, n: s.items.length };
            }}
          >
            <div>
              <h3 class="flex items-center gap-2 font-bold">
                <span class="wd-tick" aria-hidden="true" />
                {s.feature.title}
              </h3>
              <p class="wd-svcpage__text mt-1 text-sm text-muted-foreground">{s.feature.text}</p>
            </div>
            <dl class="wd-specs">
              {s.feature.specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </li>
        )}
      </ul>
    </div>
  );
});
