import { component$, useSignal } from '@builder.io/qwik';

/**
 * Small working samples for What we build: one per kind of project, each a real piece of
 * interface you can use, in place of a drawing. They are samples, not client work: the
 * names, products and prices are made up, nothing is sent anywhere, and each says so.
 */
const money = (n: number) => `$${n.toFixed(2)}`;

/* ------------------------------------------------------------------ marketing sites */
const PAGES: [string, string, string][] = [
  ['Home', 'Fresh bread, every morning.', 'A neighbourhood bakery. Open from seven, six days a week.'],
  ['Services', 'What we bake', 'Sourdough, rye, pastries and cakes to order for offices and events.'],
  ['About', 'Three bakers, one oven', 'We started with a market stall and still use the same starter.'],
];
const Company = component$(() => {
  const page = useSignal(0);
  const sent = useSignal(false);
  return (
    <div class="wd-demo">
      <div class="wd-demo__nav">
        <b>Sample Bakery</b>
        {[...PAGES.map((p) => p[0]), 'Contact'].map((name, i) => (
          <button key={name} type="button" class="wd-dlink" aria-pressed={page.value === i} onClick$={() => (page.value = i)}>
            {name}
          </button>
        ))}
      </div>
      {page.value < 3 ? (
        <div class="wd-demo__body">
          <p class="wd-demo__h">{PAGES[page.value][1]}</p>
          <p>{PAGES[page.value][2]}</p>
          <button type="button" class="wd-dbtn" onClick$={() => (page.value = 3)}>Get in touch</button>
        </div>
      ) : (
        <form class="wd-demo__body" preventdefault:submit onSubmit$={() => (sent.value = true)}>
          <p class="wd-demo__h">Contact</p>
          {sent.value ? (
            <p class="wd-demo__ok">Thanks. In a real site this reaches your inbox.</p>
          ) : (
            <>
              <input class="wd-din" placeholder="Your name" aria-label="Your name" />
              <input class="wd-din" placeholder="Message" aria-label="Message" />
              <button type="submit" class="wd-dbtn">Send</button>
            </>
          )}
        </form>
      )}
    </div>
  );
});

const Landing = component$(() => {
  const email = useSignal('');
  const done = useSignal(false);
  return (
    <form class="wd-demo wd-demo--center" preventdefault:submit onSubmit$={() => (done.value = email.value.includes('@'))}>
      <p class="wd-demo__kicker">Spring offer</p>
      <p class="wd-demo__h">A free sample box</p>
      {done.value ? (
        <p class="wd-demo__ok">You are on the list. One page, one goal, done.</p>
      ) : (
        <>
          <input class="wd-din" type="email" placeholder="you@example.com" aria-label="Email" bind:value={email} />
          <button type="submit" class="wd-dbtn">Send me one</button>
          <p class="wd-demo__note">Type any address with an @ to see the next step.</p>
        </>
      )}
    </form>
  );
});

const POSTS: [string, string, string][] = [
  ['News', 'New opening hours', 'From May we open at seven on weekdays.'],
  ['Guides', 'How to keep bread fresh', 'Wrap it in cloth, not plastic, and never the fridge.'],
  ['News', 'We are hiring', 'A weekend baker, two mornings a week.'],
  ['Guides', 'Choosing a cake size', 'One slice a guest, and a few to spare.'],
];
const Articles = component$(() => {
  const cat = useSignal('All');
  const open = useSignal(-1);
  return (
    <div class="wd-demo">
      <div class="wd-demo__row">
        {['All', 'News', 'Guides'].map((c) => (
          <button key={c} type="button" class="wd-dchip" aria-pressed={cat.value === c} onClick$={() => { cat.value = c; open.value = -1; }}>
            {c}
          </button>
        ))}
      </div>
      <ul class="wd-demo__list">
        {POSTS.map(([c, title, text], i) =>
          cat.value === 'All' || cat.value === c ? (
            <li key={title}>
              <button type="button" class="wd-dline" aria-expanded={open.value === i} onClick$={() => (open.value = open.value === i ? -1 : i)}>
                <span>{title}</span>
                <small>{c}</small>
              </button>
              {open.value === i && <p class="wd-demo__note">{text}</p>}
            </li>
          ) : null,
        )}
      </ul>
    </div>
  );
});

/* ------------------------------------------------------------------------ ecommerce */
const GOODS: [string, number][] = [['Sourdough loaf', 8.5], ['Rye loaf', 9], ['Butter croissant', 3.75]];
const Store = component$(() => {
  const cart = useSignal<number[]>([0, 0, 0]);
  const count = cart.value.reduce((a, b) => a + b, 0);
  const total = cart.value.reduce((a, q, i) => a + q * GOODS[i][1], 0);
  return (
    <div class="wd-demo">
      <ul class="wd-demo__list">
        {GOODS.map(([name, price], i) => (
          <li key={name} class="wd-demo__item">
            <span>{name}</span>
            <small>{money(price)}</small>
            <button type="button" class="wd-dstep" aria-label={`Remove one ${name}`} disabled={!cart.value[i]} onClick$={() => (cart.value = cart.value.map((q, n) => (n === i ? Math.max(0, q - 1) : q)))}>−</button>
            <b>{cart.value[i]}</b>
            <button type="button" class="wd-dstep" aria-label={`Add one ${name}`} onClick$={() => (cart.value = cart.value.map((q, n) => (n === i ? q + 1 : q)))}>+</button>
          </li>
        ))}
      </ul>
      <p class="wd-demo__total">
        <span>Cart: {count} {count === 1 ? 'item' : 'items'}</span>
        <b>{money(total)}</b>
      </p>
    </div>
  );
});

/* Sales tax by province: GST or HST, plus the provincial tax where there is one. */
const TAX: [string, number, string][] = [['Ontario', 0.13, 'HST 13%'], ['Quebec', 0.14975, 'GST 5% + QST 9.975%'], ['Alberta', 0.05, 'GST 5%'], ['British Columbia', 0.12, 'GST 5% + PST 7%']];
const SHIP: [string, number][] = [['Pick up', 0], ['Standard', 9], ['Express', 18]];
const Checkout = component$(() => {
  const prov = useSignal(0);
  const ship = useSignal(1);
  const sub = 120;
  const tax = (sub + SHIP[ship.value][1]) * TAX[prov.value][1];
  return (
    <div class="wd-demo">
      <div class="wd-demo__row">
        <select class="wd-din" aria-label="Province" onChange$={(_, el) => (prov.value = Number(el.value))}>
          {TAX.map(([name], i) => (
            <option key={name} value={i}>{name}</option>
          ))}
        </select>
      </div>
      <div class="wd-demo__row">
        {SHIP.map(([name], i) => (
          <button key={name} type="button" class="wd-dchip" aria-pressed={ship.value === i} onClick$={() => (ship.value = i)}>{name}</button>
        ))}
      </div>
      <dl class="wd-demo__sum">
        <dt>Subtotal</dt><dd>{money(sub)}</dd>
        <dt>Shipping</dt><dd>{money(SHIP[ship.value][1])}</dd>
        <dt>{TAX[prov.value][2]}</dt><dd>{money(tax)}</dd>
        <dt><b>Total</b></dt><dd><b>{money(sub + SHIP[ship.value][1] + tax)}</b></dd>
      </dl>
    </div>
  );
});

const PARTS = ['Hex bolt M6', 'Hex bolt M8', 'Hex bolt M10', 'Washer M6', 'Washer M8', 'Washer M10', 'Lock nut M6', 'Lock nut M8', 'Lock nut M10', 'Wing nut M6', 'Wing nut M8', 'Anchor M10'];
const Catalogue = component$(() => {
  const q = useSignal('');
  const size = useSignal('');
  const found = PARTS.filter((p) => p.toLowerCase().includes(q.value.toLowerCase()) && (!size.value || p.endsWith(size.value)));
  return (
    <div class="wd-demo">
      <input class="wd-din" placeholder="Search 12 parts" aria-label="Search parts" bind:value={q} />
      <div class="wd-demo__row">
        {['M6', 'M8', 'M10'].map((s) => (
          <button key={s} type="button" class="wd-dchip" aria-pressed={size.value === s} onClick$={() => (size.value = size.value === s ? '' : s)}>{s}</button>
        ))}
        <small class="wd-demo__count">{found.length} found</small>
      </div>
      <ul class="wd-demo__tags">
        {found.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
});

/* ------------------------------------------------------------------ apps and portals */
const KIT: [string, string, number][] = [['Safety boots', 'Bottes de sécurité', 140], ['Work jacket', 'Veste de travail', 95], ['Gloves', 'Gants', 25], ['Hard hat', 'Casque', 40]];
const Portal = component$(() => {
  const fr = useSignal(false);
  const picked = useSignal<number[]>([]);
  const allowance = 300;
  const spent = picked.value.reduce((a, i) => a + KIT[i][2], 0);
  return (
    <div class="wd-demo">
      <div class="wd-demo__nav">
        <b>{fr.value ? 'Bonjour, Alex' : 'Hello, Alex'}</b>
        <button type="button" class="wd-dlink" aria-pressed={!fr.value} onClick$={() => (fr.value = false)}>EN</button>
        <button type="button" class="wd-dlink" aria-pressed={fr.value} onClick$={() => (fr.value = true)}>FR</button>
      </div>
      <div class="wd-demo__meter" style={`--v:${spent / allowance}`}>
        <span>{fr.value ? 'Allocation restante' : 'Allowance left'}</span>
        <b>{money(allowance - spent)}</b>
      </div>
      <ul class="wd-demo__list">
        {KIT.map(([en, french, price], i) => {
          const on = picked.value.includes(i);
          const tooMuch = !on && spent + price > allowance;
          return (
            <li key={en} class="wd-demo__item">
              <span>{fr.value ? french : en}</span>
              <small>{money(price)}</small>
              <button type="button" class="wd-dchip" aria-pressed={on} disabled={tooMuch} onClick$={() => (picked.value = on ? picked.value.filter((n) => n !== i) : [...picked.value, i])}>
                {tooMuch ? (fr.value ? 'Dépasse' : 'Over') : on ? (fr.value ? 'Retirer' : 'Remove') : fr.value ? 'Ajouter' : 'Add'}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
});

const STAGES = ['New', 'In production', 'Shipped', 'Invoiced'];
const ORDERS: [string, string, number][] = [['1041', 'Sample Co.', 480], ['1042', 'Example Ltd.', 1250], ['1043', 'Test Works', 310], ['1044', 'Demo Group', 920]];
const Panel = component$(() => {
  const stage = useSignal([0, 1, 2, 3]);
  const owed = ORDERS.reduce((a, o, i) => a + (stage.value[i] === 3 ? o[2] : 0), 0);
  return (
    <div class="wd-demo">
      <table class="wd-demo__table">
        <tbody>
          {ORDERS.map(([no, who, amount], i) => (
            <tr key={no}>
              <td>#{no}</td>
              <td>{who}</td>
              <td>{money(amount)}</td>
              <td>
                <button type="button" class={`wd-dchip is-s${stage.value[i]}`} title="Move to the next stage" onClick$={() => (stage.value = stage.value.map((s, n) => (n === i ? (s + 1) % 4 : s)))}>
                  {STAGES[stage.value[i]]}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p class="wd-demo__total"><span>Invoiced, awaiting payment</span><b>{money(owed)}</b></p>
    </div>
  );
});

const TIMES = ['9:00', '11:30', '14:00', '16:30'];
const Booking = component$(() => {
  const day = useSignal(0);
  const time = useSignal('');
  return (
    <div class="wd-demo">
      <div class="wd-demo__cal" role="group" aria-label="Day">
        {Array.from({ length: 14 }, (_, i) => i + 1).map((d) => (
          <button key={d} type="button" aria-pressed={day.value === d} disabled={d % 7 === 0 || d % 7 === 6} onClick$={() => { day.value = d; time.value = ''; }}>
            {d}
          </button>
        ))}
      </div>
      {day.value > 0 && (
        <div class="wd-demo__row">
          {TIMES.map((t) => (
            <button key={t} type="button" class="wd-dchip" aria-pressed={time.value === t} onClick$={() => (time.value = t)}>{t}</button>
          ))}
        </div>
      )}
      <p class={time.value ? 'wd-demo__ok' : 'wd-demo__note'}>
        {time.value ? `Held: day ${day.value} at ${time.value}. A confirmation email would follow.` : day.value ? 'Now pick a time.' : 'Pick a day. Weekends are closed.'}
      </p>
    </div>
  );
});

/* ---------------------------------------------------------------------------- 3D */
const Viewer = component$(() => {
  const turn = useSignal(35);
  const zoom = useSignal(100);
  return (
    <div class="wd-demo wd-demo--center">
      <div class="wd-demo__stage">
        <div class="wd-demo__box" style={`transform: scale(${zoom.value / 100}) rotateX(-22deg) rotateY(${turn.value}deg)`}>
          <i /><i /><i /><i /><i /><i />
        </div>
      </div>
      <label class="wd-demo__range">Turn<input type="range" min="0" max="360" value={turn.value} onInput$={(_, el) => (turn.value = Number(el.value))} /></label>
      <label class="wd-demo__range">Zoom<input type="range" min="60" max="150" value={zoom.value} onInput$={(_, el) => (zoom.value = Number(el.value))} /></label>
    </div>
  );
});

const COLOURS: [string, string][] = [['Blue', 'var(--web)'], ['Teal', 'var(--go)'], ['Amber', 'var(--zap)'], ['Red', 'var(--ca)']];
const SIZES: [string, number][] = [['Small', 240], ['Medium', 320], ['Large', 410]];
const Config = component$(() => {
  const colour = useSignal(0);
  const size = useSignal(1);
  const lid = useSignal(false);
  return (
    <div class="wd-demo">
      <div class="wd-demo__row wd-demo__row--top">
        <div class="wd-demo__crate" style={`--k:${COLOURS[colour.value][1]};--s:${0.7 + size.value * 0.15}`} data-lid={lid.value ? '1' : undefined} aria-hidden="true" />
        <div class="wd-demo__opts">
          <div class="wd-demo__row">
            {COLOURS.map(([name, value], i) => (
              <button key={name} type="button" class="wd-dswatch" aria-label={name} aria-pressed={colour.value === i} style={`background:${value}`} onClick$={() => (colour.value = i)} />
            ))}
          </div>
          <div class="wd-demo__row">
            {SIZES.map(([name], i) => (
              <button key={name} type="button" class="wd-dchip" aria-pressed={size.value === i} onClick$={() => (size.value = i)}>{name}</button>
            ))}
          </div>
          <button type="button" class="wd-dchip" aria-pressed={lid.value} onClick$={() => (lid.value = !lid.value)}>Lid +$45</button>
        </div>
      </div>
      <p class="wd-demo__total"><span>{COLOURS[colour.value][0]}, {SIZES[size.value][0].toLowerCase()}{lid.value ? ', with lid' : ''}</span><b>{money(SIZES[size.value][1] + (lid.value ? 45 : 0))}</b></p>
    </div>
  );
});

const Scene = component$(() => {
  const x = useSignal(0);
  const y = useSignal(0);
  return (
    <div
      class="wd-demo wd-demo__scene"
      style={`--x:${x.value};--y:${y.value}`}
      onPointerMove$={(e, el) => {
        const r = el.getBoundingClientRect();
        x.value = +(((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3);
        y.value = +(((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3);
      }}
      onPointerLeave$={() => { x.value = 0; y.value = 0; }}
    >
      <i class="l0" /><i class="l1" /><i class="l2" /><i class="l3" />
      <p class="wd-demo__note">Move the pointer: the layers shift by depth and the light follows.</p>
    </div>
  );
});

/* ----------------------------------------------------------------------------- AI */
const QA: [string, string, string][] = [
  ['What does a site cost?', 'Every project gets a fixed price based on its scope.', '/pricing/'],
  ['Who owns the site?', 'You do. The design, content and code are yours.', '/questions/'],
  ['What is the weather today?', '', ''],
];
const Assistant = component$(() => {
  const log = useSignal<number[]>([]);
  const human = useSignal(false);
  return (
    <div class="wd-demo">
      <div class="wd-demo__chat" aria-live="polite">
        {log.value.length === 0 && <p class="wd-demo__note">Ask one of the questions below.</p>}
        {log.value.map((i, n) => (
          <div key={n}>
            <p class="is-q">{QA[i][0]}</p>
            <p class="is-a">
              {QA[i][1] || 'I do not know that. I only answer from this site’s pages.'}
              {QA[i][2] && <small>Source: {QA[i][2]}</small>}
            </p>
          </div>
        ))}
        {human.value && <p class="wd-demo__ok">Passed to the team, with this conversation attached.</p>}
      </div>
      <div class="wd-demo__row">
        {QA.map(([q], i) => (
          <button key={q} type="button" class="wd-dchip" onClick$={() => (log.value = [...log.value.slice(-1), i])}>{q}</button>
        ))}
        <button type="button" class="wd-dchip" aria-pressed={human.value} onClick$={() => (human.value = true)}>Talk to a person</button>
      </div>
    </div>
  );
});

const DRAFT = ['From May we open at seven on weekdays, an hour earlier than before.', 'À partir de mai, nous ouvrons à sept heures en semaine, une heure plus tôt qu’avant.'];
const STATUS = ['Draft, waiting for review', 'Approved for publishing', 'Sent back with a note'];
const Draft = component$(() => {
  const fr = useSignal(false);
  const status = useSignal(0);
  return (
    <div class="wd-demo">
      <div class="wd-demo__nav">
        <b>Opening hours notice</b>
        <button type="button" class="wd-dlink" aria-pressed={!fr.value} onClick$={() => (fr.value = false)}>EN</button>
        <button type="button" class="wd-dlink" aria-pressed={fr.value} onClick$={() => (fr.value = true)}>FR</button>
      </div>
      <p class="wd-demo__paper">{DRAFT[fr.value ? 1 : 0]}</p>
      <p class={status.value === 1 ? 'wd-demo__ok' : 'wd-demo__note'}>{STATUS[status.value]}</p>
      <div class="wd-demo__row">
        <button type="button" class="wd-dbtn" onClick$={() => (status.value = 1)}>Approve</button>
        <button type="button" class="wd-dchip" onClick$={() => (status.value = 2)}>Send back</button>
      </div>
    </div>
  );
});

const MAIL: [string, string][] = [['Can I get a quote for 40 jackets?', 'Sales'], ['My order arrived damaged', 'Support'], ['Please resend invoice 1042', 'Billing'], ['Do you ship to Yukon?', 'Sales']];
const Sort = component$(() => {
  const sorted = useSignal(false);
  return (
    <div class="wd-demo">
      <ul class="wd-demo__list">
        {MAIL.map(([text, label]) => (
          <li key={text} class="wd-demo__item">
            <span>{text}</span>
            <small class={sorted.value ? `wd-dlabel is-${label.toLowerCase()}` : 'wd-dlabel'}>{sorted.value ? label : 'Unsorted'}</small>
          </li>
        ))}
      </ul>
      <div class="wd-demo__row">
        <button type="button" class="wd-dbtn" onClick$={() => (sorted.value = !sorted.value)}>{sorted.value ? 'Reset' : 'Sort the inbox'}</button>
        <small class="wd-demo__count">{sorted.value ? 'Each goes to the right person.' : 'Four new messages'}</small>
      </div>
    </div>
  );
});

/** The working sample for a kind of project, by its title. */
export const WorkDemo = component$<{ title: string }>(({ title }) => (
  <div class="wd-demowrap">
    <span class="wd-demo__tag">Working sample</span>
    {title === 'Company websites' && <Company />}
    {title === 'Landing pages' && <Landing />}
    {title === 'News and articles' && <Articles />}
    {title === 'Online stores' && <Store />}
    {title === 'Checkout and payments' && <Checkout />}
    {title === 'Large catalogues' && <Catalogue />}
    {title === 'Staff ordering portals' && <Portal />}
    {title === 'Order and invoice panels' && <Panel />}
    {title === 'Booking sites' && <Booking />}
    {title === 'Product viewers' && <Viewer />}
    {title === 'Configurators' && <Config />}
    {title === 'Interactive scenes' && <Scene />}
    {title === 'Site assistants' && <Assistant />}
    {title === 'Content drafting' && <Draft />}
    {title === 'Enquiry sorting' && <Sort />}
  </div>
));
