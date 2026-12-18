import { component$, useContext } from '@builder.io/qwik';
import { Shapes } from '../shapes';
import { Badge, Tabs, buttonVariants } from '@qwik-ui/styled';
import { cn } from '@qwik-ui/utils';
import { ServiceTabContext } from '../service-tab';
import { FacePic } from '../service-cube';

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
    feature: {
      title: 'The stack',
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
    feature: {
      title: 'Private inference',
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
  return (
    <div class={`wd-svcpage wd-cells grid lg:grid-cols-[0.85fr_1.15fr] is-r${active}`} role="region" aria-label={s.name}>
      <div class="flex flex-col p-5 lg:p-6">
        <h2 class="wd-svcpage__lead">{s.lead}</h2>
        <p class="wd-svcpage__body mt-3 text-muted-foreground">{s.body}</p>
        <div class="wd-svcpage__art">
          <FacePic key={active} i={active} />
        </div>
        <div class="mt-4 flex flex-wrap items-center gap-2">
          <a href="#start" class={cn(buttonVariants({ look: 'primary', size: 'md' }), 'px-5')}>
            Ask about {s.name === 'AI' ? 'AI' : s.name.toLowerCase()}
          </a>
          <Badge look="outline" class="font-medium">
            Good for: {s.fits}
          </Badge>
        </div>
      </div>
      <ul class={['wd-svcpage__items wd-cells wd-cycle grid sm:grid-cols-2', s.items.length > 4 && 'is-many']}>
        {s.items.map(([title, text], n) => (
          <li key={title} class="p-5 lg:p-7">
            <span class="wd-svcpage__n" aria-hidden="true">{n + 1}</span>
            {/* A small solid stands in each cell; hovering the cell lights it. */}
            <Shapes items={[{ k: CELL_SOLIDS[n % CELL_SOLIDS.length], h: 1, s: { left: '1.75rem', top: '1.75rem', width: '7rem' } }]} />
            <h3 class="flex items-center gap-2 font-bold">
              <span class="wd-tick" aria-hidden="true" />
              {title}
            </h3>
            <p class="wd-svcpage__text mt-1 text-sm text-muted-foreground">{text}</p>
          </li>
        ))}
        {s.feature && (
          <li key="feature" class="wd-svcpage__wide p-5 lg:p-7 sm:col-span-2">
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
