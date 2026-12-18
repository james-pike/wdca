import { $, component$, useComputed$, useSignal, useStore } from '@builder.io/qwik';
import { Shapes } from '../shapes';
import { Rig } from '../rigs';
import { Art } from '../art';
import {
  Alert,
  Avatar,
  Button,
  Card,
  Checkbox,
  Combobox,
  Input,
  Label,
  Progress,
  RadioGroup,
  Select,
  Textarea,
  ToggleGroup,
} from '@qwik-ui/styled';
import { LuCheck, LuMail } from '@qwikest/icons/lucide';
import { SITE } from '../../site';
import { BoltMark } from '../logo';

const KINDS = ['New website', 'Redesign', 'Online store', 'Portal or web app'];
const EXTRAS = ['Logo and branding', 'Copywriting', 'Search / SEO', 'Hosting and care', 'English and French', 'AI assistant'];
const TIMELINES = ['No fixed date', 'Within three months', 'As soon as possible'];
const BUDGETS = ['Under $5,000', '$5,000 to $15,000', '$15,000 to $40,000', 'Over $40,000', 'Not sure yet'];
const INDUSTRIES = ['Construction and trades', 'Retail', 'Manufacturing', 'Professional services', 'Hospitality and tourism', 'Health and wellness', 'Non-profit', 'Technology', 'Other'];

export const Start = component$(() => {
  const kind = useSignal<string>('');
  const extras = useStore<Record<string, boolean>>({});
  const timeline = useSignal('');
  const budget = useSignal<string>('');
  const industry = useSignal<string>('');
  const name = useSignal('');
  const email = useSignal('');
  const notes = useSignal('');
  const missing = useSignal(false);

  const picked = useComputed$(() => EXTRAS.filter((e) => extras[e]));
  const answered = useComputed$(
    () => [kind.value, picked.value.length > 0, timeline.value, budget.value].filter(Boolean).length,
  );
  const progress = useComputed$(() => answered.value * 25);

  const brief = useComputed$(() =>
    [
      `Project: ${kind.value || 'not chosen yet'}`,
      `Also needed: ${picked.value.length ? picked.value.join(', ') : 'nothing extra'}`,
      `Timing: ${timeline.value || 'not chosen yet'}`,
      `Budget: ${budget.value || 'not chosen yet'}`,
      industry.value ? `Industry: ${industry.value}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  );

  const writeEmail = $(() => {
    if (!name.value.trim() || !email.value.trim()) {
      missing.value = true;
      return;
    }
    missing.value = false;
    const body = `${brief.value}\n\n${notes.value.trim()}\n\n${name.value.trim()}\n${email.value.trim()}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      `Project brief from ${name.value.trim()}`,
    )}&body=${encodeURIComponent(body)}`;
  });

  return (
    <section id="start" class="wd-section">
      <Shapes items={[
        { k: 'sq', t: 'soft', s: { left: '24%', top: '0', width: '26%', height: '100%' } },
        { k: 'sq', t: 'fade-d', s: { right: '0', top: '0', width: '30%', height: '52%' } },
        { k: 'rule', s: { left: '70%', top: '0', width: '1px', height: '100%' } },
        { k: 'cone', s: { left: 'calc(50% - 7rem)', bottom: '-0.5rem', width: '14rem' } },
        { k: 'wedge', h: 1, s: { right: 'calc(var(--edge) - 18.9rem)', top: '6rem', width: '25.2rem' } },
        { k: 'ball', t: 'ca', h: 1, s: { right: 'calc(var(--edge) - 10.5rem)', top: '5.7rem', width: '8.4rem' } },
      ]} />
      <Rig k="tiers" side="left" n={answered.value} />
      <Art set="start" side="left" on={KINDS.indexOf(kind.value)} tokens={EXTRAS.map((e) => !!extras[e])} />
      <div class="wd-wrap">
        <h2 class="wd-h2">Start a project</h2>
        <p class="wd-lead">
          Four quick choices make a brief we can price. It takes about a minute.
        </p>

        <div class="wd-box wd-acc-zap wd-cells mt-5 grid lg:grid-cols-[1.1fr_0.9fr]">
          <div class="wd-cells grid">
            <div class="p-5" role="group" aria-labelledby="q-0">
              <h3 id="q-0" class="wd-q">What do you need?</h3>
              <ToggleGroup.Root bind:value={kind} class="mt-2 flex-wrap">
                {KINDS.map((k) => (
                  <ToggleGroup.Item key={k} value={k} size="sm" look="outline" class="wd-pick rounded-xs">
                    {k}
                  </ToggleGroup.Item>
                ))}
              </ToggleGroup.Root>
            </div>

            <div class="p-5" role="group" aria-labelledby="q-1">
              <h3 id="q-1" class="wd-q">Anything else with it?</h3>
              <div class="mt-2 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                {EXTRAS.map((e, i) => (
                  <div key={e} class={["wd-extra flex items-center gap-2", extras[e] && "is-on"]}>
                    <Checkbox
                      id={`extra-${i}`}
                      checked={!!extras[e]}
                      onInput$={(_, el) => (extras[e] = el.checked)}
                    />
                    <Label for={`extra-${i}`}>{e}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div class="p-5" role="group" aria-labelledby="q-2">
              <h3 id="q-2" class="wd-q">When do you need it?</h3>
              <RadioGroup.Root class="mt-2 grid gap-2 sm:grid-cols-3">
                {TIMELINES.map((t, i) => (
                  <div key={t} class="flex items-center gap-2">
                    <RadioGroup.Item
                      name="timeline"
                      value={t}
                      id={`time-${i}`}
                      onInput$={() => (timeline.value = t)}
                    />
                    <Label for={`time-${i}`}>{t}</Label>
                  </div>
                ))}
              </RadioGroup.Root>
            </div>

            <div class="grid items-start gap-3 p-5 sm:grid-cols-2">
              <Select.Root bind:value={budget}>
                <Select.Label class="wd-q block px-0 py-0">Rough budget</Select.Label>
                <Select.Trigger class="mt-2 h-10 rounded-xs">
                  <Select.DisplayValue placeholder="Choose a range" />
                </Select.Trigger>
                <Select.Popover gutter={6} class="rounded-sm">
                  {BUDGETS.map((b) => (
                    <Select.Item key={b} value={b}>
                      <Select.ItemLabel>{b}</Select.ItemLabel>
                      <Select.ItemIndicator>
                        <LuCheck class="size-4" />
                      </Select.ItemIndicator>
                    </Select.Item>
                  ))}
                </Select.Popover>
              </Select.Root>

              <Combobox.Root bind:value={industry} class="w-full">
                <Combobox.Label class="wd-q block">Your industry (optional)</Combobox.Label>
                <Combobox.Control class="mt-2">
                  <Combobox.Input placeholder="Type to search" class="h-10 rounded-xs bg-transparent" />
                  <Combobox.Trigger class="right-2 grid place-items-center" />
                </Combobox.Control>
                <Combobox.Popover gutter={6} class="rounded-sm">
                  {INDUSTRIES.map((n) => (
                    <Combobox.Item key={n} value={n}>
                      <Combobox.ItemLabel>{n}</Combobox.ItemLabel>
                      <Combobox.ItemIndicator>
                        <LuCheck class="size-4" />
                      </Combobox.ItemIndicator>
                    </Combobox.Item>
                  ))}
                  <Combobox.Empty>No match. Leave it blank and tell us in the notes.</Combobox.Empty>
                </Combobox.Popover>
              </Combobox.Root>
            </div>
          </div>

          <Card.Root class="flex flex-col rounded-none border-0 shadow-none">
            <Card.Header class="flex-row items-center gap-3 space-y-0 p-4 pb-3">
              <Avatar.Root class="size-10 rounded-xs">
                <Avatar.Fallback class="z-0 rounded-xs bg-primary text-primary-foreground">
                  <BoltMark class="h-5" />
                </Avatar.Fallback>
              </Avatar.Root>
              <div class="min-w-0">
                <Card.Title class="text-base">Your brief</Card.Title>
                <Card.Description class="truncate">To {SITE.email}</Card.Description>
              </div>
            </Card.Header>
            <Card.Content class="flex-1 space-y-3 p-4 pt-0">
              <div>
                <div class="mb-1 flex justify-between text-xs text-muted-foreground">
                  <span>{answered.value} of 4 answered</span>
                </div>
                <Progress value={progress.value} class="relative h-1.5 w-full overflow-hidden rounded-xs bg-muted" />
              </div>
              <pre class="wd-code rounded-xs border px-3 py-2 text-sm whitespace-pre-wrap">{brief.value}</pre>
              <div class="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label for="c-name">Your name</Label>
                  <Input id="c-name" name="name" autocomplete="name" bind:value={name} class="mt-1 h-10 rounded-xs" />
                </div>
                <div>
                  <Label for="c-email">Your email</Label>
                  <Input id="c-email" name="email" type="email" autocomplete="email" bind:value={email} class="mt-1 h-10 rounded-xs" />
                </div>
              </div>
              <div>
                <Label for="c-notes">Anything we should know (optional)</Label>
                <Textarea id="c-notes" name="notes" bind:value={notes} class="mt-1 min-h-20 rounded-xs" />
              </div>
              {missing.value && (
                <Alert.Root look="alert" class="rounded-sm p-3" role="alert">
                  <Alert.Description>Add your name and email so we can reply.</Alert.Description>
                </Alert.Root>
              )}
            </Card.Content>
            <Card.Footer class="flex-col items-stretch gap-2 p-4 pt-0">
              <Button look="primary" size="md" class="h-11 w-full gap-2" onClick$={writeEmail}>
                <LuMail class="size-4" />
                Write the email
              </Button>
              <p class="text-xs text-muted-foreground">
                This opens your email app with the brief filled in. Nothing is sent from this page.
              </p>
            </Card.Footer>
          </Card.Root>
        </div>
      </div>
    </section>
  );
});
