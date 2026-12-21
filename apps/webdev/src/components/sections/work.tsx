import { component$, useSignal } from '@builder.io/qwik';
import { Wave } from '../wave';
import { WorkDemo } from '../work-demos';
import { Link } from '@builder.io/qwik-city';
import { Shapes } from '../shapes';
import { Rig } from '../rigs';

/** What we build, by area. Each area is a tab with three kinds of project.
    `shape` picks the drawing on the card, `layout` how the three pieces are arranged,
    and the first piece of each area is the lead: it is drawn larger and lists `points`. */
const AREAS = [
  {
    name: 'Marketing sites',
    sub: 'Company, landing, news',
    layout: 'a',
    cards: [
      { title: 'Company websites', points: ['Home, services, about and contact pages', 'Titles and descriptions written page by page', 'A contact form that reaches your inbox'], text: 'Clear pages about what you do, built so search engines and people both read them easily.', tags: ['Content', 'Search', 'Forms'], shape: 'page' },
      { title: 'Landing pages', text: 'One page for one offer, from the ad that brings people in to the form they fill out.', tags: ['Campaigns', 'Forms', 'Tracking'], shape: 'landing' },
      { title: 'News and articles', text: 'A place to publish that you can update yourself, with pages that load as fast as the rest.', tags: ['Editing', 'Categories', 'Feeds'], shape: 'article' },
    ],
  },
  {
    name: 'Ecommerce',
    sub: 'Stores, checkout, catalogues',
    layout: 'b',
    cards: [
      { title: 'Online stores', points: ['Product pages with photos, sizes and stock', 'A cart that keeps its items between visits', 'Orders sent to you by email as they arrive'], text: 'A catalogue that is quick to browse, a cart that never loses an item, and a checkout built around how you get paid.', tags: ['Catalogue', 'Cart', 'Payments'], shape: 'grid' },
      { title: 'Checkout and payments', text: 'A short checkout with Canadian taxes, shipping rates and the payment options your customers expect.', tags: ['Taxes', 'Shipping', 'Cards'], shape: 'checkout' },
      { title: 'Large catalogues', text: 'Search, filters and sizes that stay quick when the product list runs into the thousands.', tags: ['Search', 'Filters', 'Variants'], shape: 'catalog' },
    ],
  },
  {
    name: 'Apps and portals',
    sub: 'Portals, panels, booking',
    layout: 'c',
    cards: [
      { title: 'Staff ordering portals', points: ['Each employee signs in to their own account', 'Orders counted against a yearly allowance', 'Every screen in English and French'], text: 'Sign-in sites where employees order uniforms or kit against an allowance, in English and French.', tags: ['Sign-in', 'Allowances', 'Bilingual'], shape: 'list' },
      { title: 'Order and invoice panels', text: 'One screen to move orders through production, send them to accounting and see what is owed.', tags: ['Orders', 'Invoicing', 'Reports'], shape: 'table' },
      { title: 'Booking sites', text: 'Dates, places and deposits in a few taps, with confirmations that land in the right inbox.', tags: ['Calendar', 'Deposits', 'Email'], shape: 'calendar' },
    ],
  },
  {
    name: '3D',
    sub: 'Viewers, configurators, scenes',
    layout: 'b',
    cards: [
      { title: 'Product viewers', points: ['The product turns and zooms in the browser', 'Works on phones without an app', 'Loads after the rest of the page'], text: 'A product people can turn and look around in the browser, with no app to install.', tags: ['Models', 'Rotate', 'Zoom'], shape: 'viewer' },
      { title: 'Configurators', text: 'Pick a colour, a size or an option and see the product and its price change as you go.', tags: ['Options', 'Colours', 'Pricing'], shape: 'config' },
      { title: 'Interactive scenes', text: 'Shapes, light and motion drawn live on the page, like the ones on this site.', tags: ['Motion', 'Light', 'Depth'], shape: 'scene' },
    ],
  },
  {
    name: 'AI',
    sub: 'Assistants, drafting, sorting',
    layout: 'a',
    cards: [
      { title: 'Site assistants', points: ['Answers drawn only from your own pages', 'Says so when it does not know', 'Hands the conversation to a person on request'], text: 'Answers to common questions, drawn only from your own pages, products and policies.', tags: ['Answers', 'Sources', 'Limits'], shape: 'chat' },
      { title: 'Content drafting', text: 'First drafts of product copy and translations, with a person approving each one.', tags: ['Drafts', 'Translation', 'Approval'], shape: 'draft' },
      { title: 'Enquiry sorting', text: 'Incoming messages and orders read, labelled and sent to the right person.', tags: ['Inbox', 'Labels', 'Routing'], shape: 'sort' },
    ],
  },
];

/**
 * One line drawing per kind of project, in the same hand as the hero cube:
 * hairlines on a plotted grid, one teal path that draws itself and carries a
 * moving point of light. Hovering a card plays its drawing again.
 */
const DRAWINGS: Record<string, string> = {
  grid: '<rect class="fa-box" x="8" y="10" width="24" height="32"/><circle class="fa-h" cx="20" cy="22" r="6"/><path class="fa-h" d="M11 35h10"/><path class="fa-m" d="M11 38.5h5"/><rect class="fa-box fa-pick" x="36" y="10" width="24" height="32"/><rect class="fa-h" x="42.5" y="16.5" width="11" height="11"/><path class="fa-h" d="M39 35h10"/><path class="fa-m fa-s-zap" d="M39 38.5h5"/><rect class="fa-box" x="64" y="10" width="24" height="32"/><path class="fa-h" d="M69.5 28L76 16L82.5 28z"/><path class="fa-h" d="M67 35h10"/><path class="fa-m" d="M67 38.5h5"/><path class="fa-m fa-s-go fa-draw" pathLength="1" d="M48 42V54Q48 58 54 58H92"/><path class="fa-flow" pathLength="1" d="M48 42V54Q48 58 54 58H92"/><path class="fa-m" d="M94 20h4l3 14h11l2-9H100"/><circle class="fa-fg" cx="102.5" cy="38.5" r="1.6"/><circle class="fa-fg" cx="110.5" cy="38.5" r="1.6"/><circle class="fa-ring fa-ping" cx="113" cy="18" r="4.2"/><circle class="fa-zap fa-pulse" cx="113" cy="18" r="2.6"/><rect class="fa-box" x="94" y="52" width="20" height="10"/><path class="fa-m fa-s-web" d="M98 57h12"/>',
  list: '<rect class="fa-box" x="8" y="12" width="30" height="46"/><circle class="fa-h" cx="23" cy="24" r="5"/><path class="fa-h" d="M14 36h18M14 41h18"/><rect class="fa-web" x="14" y="47" width="18" height="5.5"/><path class="fa-m fa-s-go fa-draw" pathLength="1" d="M38 35h14"/><path class="fa-flow" pathLength="1" d="M38 35h14"/><rect class="fa-box" x="52" y="8" width="60" height="54"/><path class="fa-h" d="M52 17h60"/><path class="fa-m" d="M57 12.5h16"/><rect class="fa-box" x="57" y="22.8" width="4.4" height="4.4"/><path class="fa-m fa-s-go" d="M58 25l1.2 1.2 2.2-2.4"/><path class="fa-h" d="M65 25h14"/><path class="fa-h fa-track" d="M84 25h24"/><path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:0.3s" d="M84 25h26"/><path class="fa-h fa-dash" d="M52 29.75h60"/><rect class="fa-box" x="57" y="32.3" width="4.4" height="4.4"/><path class="fa-m fa-s-go" d="M58 34.5l1.2 1.2 2.2-2.4"/><path class="fa-h" d="M65 34.5h14"/><path class="fa-h fa-track" d="M84 34.5h24"/><path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:0.55s" d="M84 34.5h14"/><path class="fa-h fa-dash" d="M52 39.25h60"/><rect class="fa-box" x="57" y="41.8" width="4.4" height="4.4"/><path class="fa-h" d="M65 44h14"/><path class="fa-h fa-track" d="M84 44h24"/><path class="fa-m fa-s-zap fa-draw" pathLength="1" style="--d:0.8s" d="M84 44h20"/><path class="fa-h fa-dash" d="M52 48.75h60"/><rect class="fa-box" x="57" y="51.3" width="4.4" height="4.4"/><path class="fa-h" d="M65 53.5h14"/><path class="fa-h fa-track" d="M84 53.5h24"/><path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:1.05s" d="M84 53.5h8"/>',
  table: '<path class="fa-m" d="M8 12h8"/><rect class="fa-box" x="8" y="19" width="17" height="10"/><path class="fa-h" d="M10.5 23h9M10.5 26h5"/><rect class="fa-box" x="8" y="32" width="17" height="10"/><path class="fa-h" d="M10.5 36h9M10.5 39h5"/><rect class="fa-box" x="8" y="45" width="17" height="10"/><path class="fa-h" d="M10.5 49h9M10.5 52h5"/><path class="fa-m fa-s-zap" d="M30 12h8"/><path class="fa-h fa-dash" d="M27.5 10V62"/><rect class="fa-box fa-pick" x="30" y="19" width="17" height="10"/><path class="fa-h" d="M32.5 23h9M32.5 26h5"/><rect class="fa-box" x="30" y="32" width="17" height="10"/><path class="fa-h" d="M32.5 36h9M32.5 39h5"/><path class="fa-m fa-s-go" d="M52 12h8"/><path class="fa-h fa-dash" d="M49.5 10V62"/><rect class="fa-box" x="52" y="19" width="17" height="10"/><path class="fa-h" d="M54.5 23h9M54.5 26h5"/><rect class="fa-box" x="52" y="32" width="17" height="10"/><path class="fa-h" d="M54.5 36h9M54.5 39h5"/><path class="fa-flow" pathLength="1" d="M17 16.5H69"/><circle class="fa-go fa-blink" cx="64.5" cy="46.5" r="1.4"/><rect class="fa-box" x="76" y="8" width="36" height="54"/><path class="fa-h" d="M76 50h36"/><rect class="fa-fg fa-bar" style="--d:0s" x="80" y="36" width="3.6" height="10"/><rect class="fa-fg fa-bar" style="--d:0.12s" x="86.2" y="30" width="3.6" height="16"/><rect class="fa-fg fa-bar" style="--d:0.24s" x="92.4" y="33" width="3.6" height="13"/><rect class="fa-fg fa-bar" style="--d:0.36s" x="98.6" y="24" width="3.6" height="22"/><rect class="fa-fg fa-bar" style="--d:0.48s" x="104.8" y="18" width="3.6" height="28"/><path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:0.6s" d="M81.8 34L88 28L94.2 31L100.4 21L106.6 15"/><path class="fa-flow" pathLength="1" d="M81.8 34L88 28L94.2 31L100.4 21L106.6 15"/><circle class="fa-ring fa-ping" cx="106.6" cy="15" r="3.4"/><circle class="fa-zap" cx="106.6" cy="15" r="1.5"/><path class="fa-m" d="M80 56h14"/><path class="fa-m fa-s-ca" d="M98 56h10"/>',
  calendar: '<path class="fa-m" d="M8 12h12"/><path class="fa-h" d="M62 12h3M68 12h3"/><rect class="fa-h" x="8" y="18" width="8" height="9"/><rect class="fa-h" x="17.4" y="18" width="8" height="9"/><rect class="fa-h" x="26.8" y="18" width="8" height="9"/><rect class="fa-h" x="36.2" y="18" width="8" height="9"/><rect class="fa-h" x="45.6" y="18" width="8" height="9"/><rect class="fa-h" x="55" y="18" width="8" height="9"/><rect class="fa-h" x="64.4" y="18" width="8" height="9"/><rect class="fa-h" x="8" y="28.6" width="8" height="9"/><rect class="fa-h" x="17.4" y="28.6" width="8" height="9"/><rect class="fa-h" x="26.8" y="28.6" width="8" height="9"/><rect class="fa-pick" x="26.8" y="28.6" width="8" height="9"/><rect class="fa-h" x="36.2" y="28.6" width="8" height="9"/><rect class="fa-pick" x="36.2" y="28.6" width="8" height="9"/><rect class="fa-h" x="45.6" y="28.6" width="8" height="9"/><rect class="fa-pick" x="45.6" y="28.6" width="8" height="9"/><rect class="fa-h" x="55" y="28.6" width="8" height="9"/><rect class="fa-h" x="64.4" y="28.6" width="8" height="9"/><rect class="fa-h" x="8" y="39.2" width="8" height="9"/><rect class="fa-h" x="17.4" y="39.2" width="8" height="9"/><rect class="fa-h" x="26.8" y="39.2" width="8" height="9"/><rect class="fa-h" x="36.2" y="39.2" width="8" height="9"/><rect class="fa-h" x="45.6" y="39.2" width="8" height="9"/><rect class="fa-h" x="55" y="39.2" width="8" height="9"/><circle class="fa-zap fa-pulse" cx="59" cy="43.7" r="1.4"/><rect class="fa-h" x="64.4" y="39.2" width="8" height="9"/><rect class="fa-h" x="8" y="49.8" width="8" height="9"/><rect class="fa-h" x="17.4" y="49.8" width="8" height="9"/><rect class="fa-h" x="26.8" y="49.8" width="8" height="9"/><rect class="fa-h" x="36.2" y="49.8" width="8" height="9"/><rect class="fa-h" x="45.6" y="49.8" width="8" height="9"/><rect class="fa-h" x="55" y="49.8" width="8" height="9"/><rect class="fa-h" x="64.4" y="49.8" width="8" height="9"/><path class="fa-m fa-s-go fa-draw" pathLength="1" d="M26.8 33.1H52.6"/><path class="fa-flow" pathLength="1" d="M52.6 33.1Q72 34 78 26H86"/><path class="fa-h fa-dash" d="M72.6 33.1Q78 32 80 26H86"/><rect class="fa-box" x="86" y="12" width="26" height="46"/><circle class="fa-ring fa-ping" cx="99" cy="25" r="6"/><circle class="fa-h" cx="99" cy="25" r="5"/><path class="fa-m fa-s-go" d="M96.4 25l1.8 1.9 3.6-3.9"/><path class="fa-h" d="M91 38h16M91 42.5h16M91 47h9"/><rect class="fa-go" x="91" y="51" width="16" height="4"/>',
  page: '<rect class="fa-box" x="8" y="8" width="84" height="54"/><path class="fa-h" d="M8 16h84"/><circle class="fa-ca" cx="12" cy="12" r="1.1"/><circle class="fa-zap" cx="15.6" cy="12" r="1.1"/><circle class="fa-go" cx="19.2" cy="12" r="1.1"/><rect class="fa-h" x="30" y="10" width="40" height="4"/><path class="fa-m fa-draw" pathLength="1" style="--t:1.2s" d="M14 26h30M14 32h22"/><path class="fa-h" d="M14 40h28M14 44h28M14 48h18"/><rect class="fa-web" x="14" y="53" width="14" height="5"/><rect class="fa-box" x="52" y="22" width="34" height="32"/><path class="fa-area fa-rise" d="M52 54V44l9-9 8 8 6-5 11 10v6z"/><path class="fa-m fa-s-go" d="M52 44l9-9 8 8 6-5 11 10"/><circle class="fa-zap fa-pulse" cx="78" cy="29" r="2.4"/><circle class="fa-ring fa-ping" cx="104" cy="22" r="7"/><circle class="fa-h" cx="104" cy="22" r="6"/><path class="fa-m" d="M108.4 26.4L114 32"/><path class="fa-h" d="M98 44h16M98 48h12M98 52h14"/>',
  landing: '<rect class="fa-box" x="8" y="22" width="20" height="16"/><path class="fa-h" d="M11 27h10M11 31h14"/><path class="fa-m fa-s-zap" d="M11 34.5h6"/><path class="fa-m fa-s-go fa-draw" pathLength="1" d="M28 30h10"/><path class="fa-flow" pathLength="1" d="M28 30h10"/><rect class="fa-box" x="38" y="6" width="44" height="58"/><path class="fa-m  fa-draw" pathLength="1" style="--t:1.2s" d="M44 16h26M44 22h18"/><path class="fa-h" d="M44 29h32M44 33h28"/><rect class="fa-web" x="44" y="38" width="14" height="5"/><rect class="fa-h" x="44" y="48" width="9.5" height="10"/><rect class="fa-h" x="55.5" y="48" width="9.5" height="10"/><rect class="fa-h" x="67" y="48" width="9.5" height="10"/><path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:0.8s" d="M82 30h10"/><path class="fa-flow" pathLength="1" style="--d:1.2s" d="M82 30h10"/><rect class="fa-box" x="92" y="14" width="20" height="36"/><path class="fa-m" d="M95 20h10"/><rect class="fa-h" x="95" y="24" width="14" height="4.5"/><rect class="fa-h" x="95" y="31" width="14" height="4.5"/><rect class="fa-go" x="95" y="39" width="14" height="5"/><circle class="fa-ring fa-ping" cx="102" cy="58" r="3.6"/><circle class="fa-zap" cx="102" cy="58" r="1.5"/>',
  article: '<rect class="fa-box" x="8" y="8" width="66" height="54"/><rect class="fa-h" x="13" y="13" width="26" height="20"/><path class="fa-area fa-rise" d="M13 33V26l7-6 6 5 5-3 8 7v4z"/><path class="fa-m fa-s-go" d="M13 26l7-6 6 5 5-3 8 7"/><path class="fa-m  fa-draw" pathLength="1" style="--t:1.1s" d="M44 16h24M44 22h16"/><path class="fa-h" d="M44 28h24M44 32h20"/><path class="fa-h" d="M13 40h56M13 44h56M13 48h56M13 52h40M13 56h48"/><rect class="fa-box" x="80" y="10" width="32" height="14"/><rect class="fa-h" x="83" y="13" width="8" height="8"/><path class="fa-h" d="M94 15h14M94 19h9"/><rect class="fa-box" x="80" y="28" width="32" height="14"/><rect class="fa-h" x="83" y="31" width="8" height="8"/><path class="fa-h" d="M94 33h14M94 37h9"/><rect class="fa-box" x="80" y="46" width="32" height="14"/><rect class="fa-h" x="83" y="49" width="8" height="8"/><path class="fa-h" d="M94 51h14M94 55h9"/><circle class="fa-zap fa-pulse" cx="109" cy="13" r="1.4"/>',
  checkout: '<path class="fa-h fa-track" d="M20 14H100"/><path class="fa-m fa-s-go fa-draw" pathLength="1" d="M20 14H60"/><path class="fa-flow" pathLength="1" d="M20 14H100"/><circle class="fa-go" cx="20" cy="14" r="3"/><circle class="fa-go" cx="60" cy="14" r="3"/><circle class="fa-node" cx="100" cy="14" r="3"/><circle class="fa-ring fa-ping" cx="60" cy="14" r="5"/><rect class="fa-box" x="8" y="26" width="48" height="34"/><rect class="fa-pick" x="13" y="31" width="38" height="22"/><rect class="fa-zap" x="17" y="36" width="7" height="5"/><path class="fa-h" d="M17 46h20M40 46h7"/><path class="fa-m" d="M13 57h14"/><rect class="fa-box" x="64" y="26" width="48" height="34"/><path class="fa-h" d="M68 32h18M100 32h8M68 38h14M100 38h8M68 44h20M100 44h8"/><path class="fa-h fa-dash" d="M64 48.5h48"/><path class="fa-m" d="M68 54h10"/><path class="fa-m fa-s-zap" d="M96 54h12"/>',
  catalog: '<rect class="fa-h" x="8" y="8" width="104" height="8"/><circle class="fa-h" cx="13" cy="12" r="1.8"/><path class="fa-h" d="M17 12h30"/><rect class="fa-box" x="8" y="20" width="22" height="42"/><rect class="fa-box" x="11" y="24" width="4" height="4"/><path class="fa-h" d="M18 26h9"/><path class="fa-m fa-s-go" d="M11.8 26l1 1 1.8-2"/><rect class="fa-box" x="11" y="32" width="4" height="4"/><path class="fa-h" d="M18 34h9"/><rect class="fa-box" x="11" y="40" width="4" height="4"/><path class="fa-h" d="M18 42h9"/><path class="fa-m fa-s-go" d="M11.8 42l1 1 1.8-2"/><rect class="fa-box" x="11" y="48" width="4" height="4"/><path class="fa-h" d="M18 50h9"/><rect class="fa-box" x="36" y="20" width="24" height="20"/><rect class="fa-h" x="39" y="23" width="18" height="9"/><path class="fa-h" d="M39 35.5h10"/><path class="fa-m" d="M52 35.5h4"/><rect class="fa-box fa-pick" x="62" y="20" width="24" height="20"/><rect class="fa-h" x="65" y="23" width="18" height="9"/><path class="fa-h" d="M65 35.5h10"/><path class="fa-m fa-s-zap" d="M78 35.5h4"/><rect class="fa-box" x="88" y="20" width="24" height="20"/><rect class="fa-h" x="91" y="23" width="18" height="9"/><path class="fa-h" d="M91 35.5h10"/><path class="fa-m" d="M104 35.5h4"/><rect class="fa-box" x="36" y="42" width="24" height="20"/><rect class="fa-h" x="39" y="45" width="18" height="9"/><path class="fa-h" d="M39 57.5h10"/><path class="fa-m" d="M52 57.5h4"/><rect class="fa-box" x="62" y="42" width="24" height="20"/><rect class="fa-h" x="65" y="45" width="18" height="9"/><path class="fa-h" d="M65 57.5h10"/><path class="fa-m" d="M78 57.5h4"/><rect class="fa-box" x="88" y="42" width="24" height="20"/><rect class="fa-h" x="91" y="45" width="18" height="9"/><path class="fa-h" d="M91 57.5h10"/><path class="fa-m" d="M104 57.5h4"/><circle class="fa-ring fa-ping" cx="84" cy="22" r="3.4"/>',
  viewer: '<path class="fa-h fa-dash" d="M60 12V36L40 46M60 36L80 46"/><path class="fa-m  fa-draw" pathLength="1" style="--t:2.2s" d="M40 22L60 12L80 22V46L60 56L40 46zM40 22L60 32L80 22M60 32V56"/><path class="fa-area fa-rise" d="M40 22L60 32V56L40 46z"/><ellipse class="fa-h fa-dash" cx="60" cy="50" rx="34" ry="9"/><path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:0.6s" d="M26 50A34 9 0 0 0 94 50"/><path class="fa-flow" pathLength="1" d="M26 50A34 9 0 0 0 94 50"/><circle class="fa-ring fa-ping" cx="94" cy="50" r="3.6"/><circle class="fa-zap" cx="94" cy="50" r="1.6"/><circle class="fa-go fa-pulse" cx="60" cy="32" r="1.6"/><path class="fa-h" d="M8 10h10M8 14h6"/><path class="fa-h" d="M100 12v10M96 22h8l-4 5z"/><path class="fa-m" d="M8 60h6M16 60h6M24 60h6"/>',
  config: '<path class="fa-m  fa-draw" pathLength="1" style="--t:2s" d="M14 26L26 20H40L52 26V48L40 54H26L14 48zM14 26L26 32H40L52 26M26 32V54M40 32V54"/><path class="fa-pick" d="M26 32H40V54H26z"/><path class="fa-h fa-dash" d="M8 60h50"/><rect class="fa-web" x="68" y="12" width="8" height="8"/><rect class="fa-go" x="79" y="12" width="8" height="8"/><rect class="fa-zap" x="90" y="12" width="8" height="8"/><rect class="fa-ca" x="101" y="12" width="8" height="8"/><rect class="fa-h" x="77.5" y="10.5" width="11" height="11"/><circle class="fa-ring fa-ping" cx="83" cy="16" r="7.5"/><path class="fa-h fa-track" d="M68 32h44"/><path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:0.3s" d="M68 32h30"/><circle class="fa-node" cx="98" cy="32" r="1.8"/><path class="fa-h fa-track" d="M68 41h44"/><path class="fa-m fa-s-zap fa-draw" pathLength="1" style="--d:0.55s" d="M68 41h16"/><circle class="fa-node" cx="84" cy="41" r="1.8"/><path class="fa-h fa-track" d="M68 50h44"/><path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:0.8s" d="M68 50h24"/><circle class="fa-node" cx="92" cy="50" r="1.8"/><path class="fa-m" d="M68 58h14"/><rect class="fa-go" x="96" y="55" width="16" height="6"/>',
  scene: '<path class="fa-h" d="M4 34H116"/><path class="fa-h fa-dash" d="M60 34L4 66M60 34L32 66M60 34L60 66M60 34L88 66M60 34L116 66M18 42h84M8 52h104"/><path class="fa-m  fa-draw" pathLength="1" style="--t:1.6s" d="M22 50L32 30L42 50zM32 30V50"/><path class="fa-m fa-s-web fa-draw" pathLength="1" style="--d:0.3s;--t:1.8s" d="M62 40L74 36L86 40V52L74 56L62 52zM62 40L74 44L86 40M74 44V56"/><circle class="fa-h" cx="100" cy="46" r="7"/><ellipse class="fa-h" cx="100" cy="46" rx="7" ry="2.6"/><circle class="fa-ring fa-ping" cx="96" cy="14" r="5"/><circle class="fa-zap fa-pulse" cx="96" cy="14" r="2.6"/><path class="fa-h fa-dash" d="M8 24Q40 8 70 22T114 20"/><path class="fa-flow" pathLength="1" d="M8 24Q40 8 70 22T114 20"/>',
  chat: '<rect class="fa-box" x="8" y="10" width="22" height="13"/><path class="fa-h" d="M11 15h12M11 19h8"/><rect class="fa-box" x="8" y="27" width="22" height="13"/><path class="fa-h" d="M11 32h12M11 36h8"/><rect class="fa-box" x="8" y="44" width="22" height="13"/><path class="fa-h" d="M11 49h12M11 53h8"/><path class="fa-m fa-s-go fa-draw" pathLength="1" style="--t:1.2s" d="M30 16.5Q40 16.5 44 28M30 33.5H44M30 50.5Q40 50.5 44 40"/><path class="fa-flow" pathLength="1" d="M30 33.5H44"/><path class="fa-box" d="M44 12h40v18H52l-8 6z"/><path class="fa-h" d="M50 18h28M50 23h18"/><path class="fa-pick" d="M112 36H62v20h42l8 6z"/><path class="fa-m  fa-draw" pathLength="1" style="--d:0.9s;--t:1.4s" d="M68 43h36M68 49h24"/><path class="fa-zap fa-pulse" d="M100 12l1.8 4.7 4.7 1.8-4.7 1.8-1.8 4.7-1.8-4.7-4.7-1.8 4.7-1.8z"/><circle class="fa-fg fa-blink" cx="50" cy="46" r="1.2"/><circle class="fa-fg fa-blink" cx="54" cy="46" r="1.2"/>',
  draft: '<rect class="fa-box" x="8" y="8" width="60" height="54"/><path class="fa-m" d="M14 15h20"/><path class="fa-m  fa-draw" pathLength="1" style="--t:3s" d="M14 24h48M14 29h48M14 34h40M14 42h48M14 47h44M14 52h30"/><path class="fa-zap fa-pulse" d="M58 11l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z"/><path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:1.6s" d="M68 35h12"/><path class="fa-flow" pathLength="1" style="--d:2s" d="M68 35h12"/><rect class="fa-box" x="80" y="16" width="32" height="38"/><circle class="fa-ring fa-ping" cx="96" cy="29" r="6.5"/><circle class="fa-h" cx="96" cy="29" r="5.4"/><path class="fa-m fa-s-go" d="M93.2 29l2 2.1 3.9-4.2"/><path class="fa-h" d="M85 41h22M85 45h14"/><rect class="fa-go" x="85" y="48.5" width="10" height="3.5"/><rect class="fa-h" x="97" y="48.5" width="10" height="3.5"/>',
  sort: '<rect class="fa-box" x="8" y="10" width="30" height="10"/><circle class="fa-zap" cx="13" cy="15" r="1.6"/><path class="fa-h" d="M17 13.6h16M17 16.8h10"/><rect class="fa-box" x="8" y="23.5" width="30" height="10"/><circle class="fa-go" cx="13" cy="28.5" r="1.6"/><path class="fa-h" d="M17 27.1h16M17 30.3h10"/><rect class="fa-box" x="8" y="37" width="30" height="10"/><circle class="fa-web" cx="13" cy="42" r="1.6"/><path class="fa-h" d="M17 40.6h16M17 43.8h10"/><rect class="fa-box" x="8" y="50.5" width="30" height="10"/><circle class="fa-go" cx="13" cy="55.5" r="1.6"/><path class="fa-h" d="M17 54.1h16M17 57.3h10"/><circle class="fa-node" cx="58" cy="35" r="7"/><circle class="fa-ring fa-ping" cx="58" cy="35" r="9.5"/><path class="fa-zap" d="M58 30l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z"/><path class="fa-h" d="M38 15Q48 15 51 30M38 28.5H50M38 42H50M38 55.5Q48 55.5 51 40"/><path class="fa-m fa-s-go fa-draw" pathLength="1" style="--d:0.4s" d="M66 35Q76 35 78 17H84"/><path class="fa-flow" pathLength="1" style="--d:0s" d="M66 35Q76 35 78 17H84"/><rect class="fa-box" x="84" y="10" width="28" height="14"/><path class="fa-m fa-s-go" d="M88 14.5h10"/><path class="fa-h" d="M88 19h18"/><path class="fa-m fa-s-zap fa-draw" pathLength="1" style="--d:0.7s" d="M67.5 35H84"/><path class="fa-flow" pathLength="1" style="--d:0.9s" d="M67.5 35H84"/><rect class="fa-box" x="84" y="28" width="28" height="14"/><path class="fa-m fa-s-zap" d="M88 32.5h10"/><path class="fa-h" d="M88 37h18"/><path class="fa-m fa-s-web fa-draw" pathLength="1" style="--d:1s" d="M66 35Q76 35 78 53H84"/><path class="fa-flow" pathLength="1" style="--d:1.8s" d="M66 35Q76 35 78 53H84"/><rect class="fa-box" x="84" y="46" width="28" height="14"/><path class="fa-m fa-s-web" d="M88 50.5h10"/><path class="fa-h" d="M88 55h18"/>',
};

const WorkArt = component$<{ shape: string; n: number }>(({ shape, n }) => (
  <div class="wd-workart" aria-hidden="true">
    <svg viewBox="0 0 120 70" class="wd-face is-on">
      <path class="tickmarks" d="M2 6V2H6M114 2h4V6M2 64v4H6M114 68h4V64" />
      <g class="wd-face__art" dangerouslySetInnerHTML={DRAWINGS[shape]} />
    </svg>
    <span class="wd-workart__n">{`0${n + 1} / 03`}</span>
  </div>
));

/** `full` is the Work page: every area is laid out, one under another, with no tabs. */
export const Work = component$<{ full?: boolean }>(({ full }) => {
  const area = useSignal(0);
  return (
    <section id="work" class="wd-section border-b">
      <Shapes items={[
        { k: 'sq', t: 'fade-d', s: { left: '0', top: '0', width: '24%', height: '66%' } },
        { k: 'sq', t: 'fade-u', s: { left: '50%', bottom: '0', width: '20%', height: '55%' } },
        { k: 'rule', s: { left: '50%', top: '0', width: '1px', height: '100%' } },
        { k: 'rule', t: 'jog', s: { left: '50%', bottom: '-1px', width: '20%', height: '2px' } },
        { k: 'ball', t: 'ca', s: { left: 'calc(50% - 0.45rem)', bottom: '-0.45rem', width: '0.9rem' } },
        { k: 'ball', t: 'zap', s: { left: 'calc(70% - 0.45rem)', bottom: '-0.45rem', width: '0.9rem' } },
        { k: 'hex', s: { right: '4%', bottom: '-6.5rem', width: '13rem' } },
        { k: 'oct', t: 'ca', h: 1, s: { left: 'calc(var(--edge) - 16.8rem)', top: '15rem', width: '22.4rem' } },
      ]} />
      <Rig k="stack" side="right" />
      <div class="wd-wrap">
        <h2 class="wd-h2">What we build</h2>
        <p class="wd-lead">
          {full ? 'Five areas cover most of our work. Each is shown here with what it includes.' : 'Five areas cover most of our work. Pick one to see what it includes.'}
        </p>

        <div class="wd-box wd-acc-ca wd-workbox mt-5">
          <div class="wd-cells wd-svcstrip wd-workstrip grid" role="group" aria-label="Areas of work" hidden={full}>
            {AREAS.map((a, i) => (
              <button
                key={a.name}
                type="button"
                class="wd-svc wd-worktab"
                aria-pressed={area.value === i}
                onClick$={() => (area.value = i)}
              >
                <span data-lines="1" class="wd-svc__name">
                  <span class="wd-tick" aria-hidden="true" />
                  {a.name}
                </span>
                <span class="wd-svc__sub">{a.sub}</span>
              </button>
            ))}
          </div>
          {AREAS.map((a, i) => (
            <div key={a.name} id={`work-${a.name.toLowerCase().replace(/ /g, '-')}`} class={['wd-workarea', full && 'is-full']} hidden={!full && area.value !== i}>
              {full && (
                <div class={`wd-faqgroup__head wd-workarea__head is-g${i % 4}`}>
                  <span class="wd-faqgroup__n" aria-hidden="true">{`0${i + 1}`}</span>
                  <h3 class="wd-faqgroup__title">{a.name}</h3>
                  <Wave k={[10, 2, 8, 7, 0][i % 5]} c={i} mode="inline" />
                  <span class="wd-faqgroup__count">{a.sub}</span>
                </div>
              )}
            <div class={`wd-workgrid is-${a.layout}`}>
              {a.cards.map((w, n) => {
                const points = (w as { points?: string[] }).points;
                const real = w as { client?: string; shot?: string; alt?: string };
                return (
                  <article key={w.title} class={['wd-workcard', `is-p${n}`, n === 0 && 'is-lead']}>
                    <div class="wd-workcard__pic">
                      {n === 0 && (
                        <div class="wd-workchrome" aria-hidden="true">
                          <i /><i /><i />
                          <span>{real.shot ? w.title : `sample.example/${w.title.toLowerCase().replace(/ /g, '-')}`}</span>
                        </div>
                      )}
                      {real.shot ? (
                        <img class="wd-workshot" src={real.shot} alt={real.alt} width="1400" height="560" loading="lazy" decoding="async" />
                      ) : (
                        <WorkDemo title={w.title} />
                      )}
                    </div>
                    <div class="wd-workcard__body">
                      <p class="wd-workcard__kind">{real.client ?? a.name}</p>
                      <h3 class="wd-workcard__title">{w.title}</h3>
                      <p class="wd-workcard__text">{w.text}</p>
                      {points && (
                        <ul class="wd-workcard__points">
                          {points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      )}
                      <ul class="wd-workcard__tags">
                        {w.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
            </div>
          ))}
        </div>
        {!full && (
          <Link href="/work/" class="wd-more">
            See all five areas <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </section>
  );
});
