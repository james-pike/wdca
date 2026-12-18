import { component$ } from '@builder.io/qwik';
import { Shapes } from '../shapes';
import { Rig } from '../rigs';
import { BuiltWith, CodePyramid } from '../built-with';
import { Alert, Collapsible, Popover, Skeleton, buttonVariants } from '@qwik-ui/styled';
import { cn } from '@qwik-ui/utils';
import { LuChevronsUpDown, LuInfo } from '@qwikest/icons/lucide';

const RULES = [
  {
    title: 'Resume, do not rebuild',
    text: 'Most frameworks send the page, then send the code to build it a second time in the browser before anything responds. That step is called hydration. Qwik is resumable: the page carries on from where the server stopped, and the code behind a button loads when someone uses that button.',
  },
  {
    title: 'Cache forever what can never change',
    text: 'Scripts and styles get a new file name whenever their contents change, so a saved copy is always right. Browsers keep them for a year and never ask again.',
  },
  {
    title: 'Answer from the edge, refresh behind',
    text: 'Pages are kept in data centres near your visitors. When a page is updated, people still get the saved copy instantly while the new one is fetched in the background.',
  },
];

const HEADERS = `/build/*
  Cache-Control: public, max-age=31536000, s-maxage=31536000, immutable

/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/*
  Cache-Control: public, max-age=900, s-maxage=86400, stale-while-revalidate=604800`;

export const Speed = component$(() => {
  return (
    <section id="speed" class="wd-section border-b bg-muted/40">
      <Shapes items={[
        { k: 'sq', t: 'soft', s: { left: '50%', top: '0', width: '20%', height: '100%' } },
        { k: 'sq', t: 'fade-d', s: { right: '0', top: '0', width: '30%', height: '48%' } },
        { k: 'rule', s: { left: '70%', top: '0', width: '1px', height: '100%' } },
        { k: 'rule', t: 'jog', s: { left: '50%', bottom: '-1px', width: '20%', height: '2px' } },
        { k: 'ball', t: 'web', s: { left: 'calc(70% - 0.45rem)', bottom: '-0.45rem', width: '0.9rem' } },
        { k: 'ball', t: 'ca', s: { left: 'calc(50% - 0.45rem)', bottom: '-0.45rem', width: '0.9rem' } },
        { k: 'ball', s: { left: 'calc(24% - 8rem)', bottom: '-8rem', width: '16rem' } },
        { k: 'ball', h: 1, s: { right: 'calc(var(--edge) - 21.7rem)', top: '4rem', width: '30.8rem' } },
      ]} />
      <Rig k="orbit" side="left" />
      <CodePyramid />
      <div class="wd-wrap">
        <h2 class="wd-h2">No smoke, no mirrors</h2>
        <p class="wd-lead">
          The speed is not a trick. It comes from resumability and two plain caching rules,
          applied to every site, including this one.
        </p>

        <div class="wd-box wd-acc-zap mt-5">
        <div class="wd-cells grid lg:grid-cols-[1.25fr_0.75fr]">
          <ol class="wd-cells grid">
            {RULES.map((r, i) => (
              <li key={r.title} class="flex gap-3 p-5">
                <span class={['wd-num', i === 1 && 'wd-num--zap', i === 2 && 'wd-num--ca']} aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 class="font-bold">{r.title}</h3>
                  <p class="mt-1 text-sm text-muted-foreground">{r.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* The same page, the two ways it can arrive. */}
          <div class="wd-cells grid grid-cols-2 lg:grid-cols-1">
            <figure class="p-4">
              <figcaption class="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm font-medium text-muted-foreground">
                Hydration: wait while the page is rebuilt
                <span class="wd-chip wd-chip--zap">Hydrating</span>
              </figcaption>
              <div class="space-y-2">
                <Skeleton class="h-16 w-full rounded-xs" />
                <Skeleton class="h-3 w-4/5 rounded-xs" />
                <Skeleton class="h-3 w-3/5 rounded-xs" />
                <Skeleton class="h-7 w-24 rounded-xs" />
              </div>
            </figure>
            <figure class="p-4">
              <figcaption class="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm font-medium text-muted-foreground">
                Resumability: ready when it arrives
                <span class="wd-chip">Ready</span>
              </figcaption>
              <div class="space-y-2">
                <div class="wd-mock-img h-16 w-full rounded-xs" />
                <div class="h-3 w-4/5 rounded-xs bg-foreground/80" />
                <div class="h-3 w-3/5 rounded-xs bg-foreground/40" />
                <div class="h-7 w-24 rounded-xs bg-primary" />
              </div>
            </figure>
          </div>
        </div>

        <Collapsible.Root class="border-t">
          <div class="flex items-center justify-between gap-3 px-4 py-2">
            <div class="flex items-center font-medium">
              The caching rules this site sends
              <Popover.Root gutter={8} flip>
                <Popover.Trigger
                  aria-label="What is stale-while-revalidate?"
                  class="ml-1.5 inline-flex text-muted-foreground hover:text-foreground"
                >
                  <LuInfo class="size-4" />
                </Popover.Trigger>
                <Popover.Panel class="w-72 rounded-sm text-sm">
                  <p class="font-bold">stale-while-revalidate</p>
                  <p class="mt-1 text-muted-foreground">
                    For a set time after a saved page expires, the network may still serve it
                    while it fetches a fresh copy. Nobody waits for the update.
                  </p>
                </Popover.Panel>
              </Popover.Root>
            </div>
            <Collapsible.Trigger
              aria-label="Show the caching rules"
              class={cn(buttonVariants({ size: 'icon', look: 'ghost' }), 'size-8')}
            >
              <LuChevronsUpDown class="size-4" />
            </Collapsible.Trigger>
          </div>
          <Collapsible.Content>
            <pre class="wd-code overflow-x-auto border-t px-4 py-3 text-xs sm:text-sm">{HEADERS}</pre>
            <Alert.Root class="m-3 rounded-sm">
              <LuInfo class="size-4" />
              <Alert.Title>Check it yourself</Alert.Title>
              <Alert.Description>
                Open your browser's developer tools, reload this page and look at the response
                headers in the Network tab.
              </Alert.Description>
            </Alert.Root>
          </Collapsible.Content>
        </Collapsible.Root>
        </div>
        <div class="mt-4">
          <BuiltWith />
        </div>
      </div>
    </section>
  );
});
