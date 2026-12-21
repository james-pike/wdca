import { $, component$, useSignal, useVisibleTask$ } from '@builder.io/qwik';
import { Wave } from './wave';
import { Link, useLocation, useNavigate } from '@builder.io/qwik-city';
import { Modal, Separator, Toggle, buttonVariants } from '@qwik-ui/styled';
import { useTheme } from '@qwik-ui/themes';
import { cn } from '@qwik-ui/utils';
import { LuArrowRight, LuChevronDown, LuMenu, LuMoon, LuSun, LuX, LuZap, LuZapOff } from '@qwikest/icons/lucide';
import { NAV, PAGES, SERVICES, SERVICE_SUBS } from '../site';
import { Logo } from './logo';

export const Header = component$(() => {
  const { themeSig } = useTheme();
  const menuOpen = useSignal(false);
  /* The wide menu under the header, on screens that show the links. */
  const mega = useSignal(false);
  const nav = useNavigate();
  /* Light motion: animations rest when nobody is using them. Kept between visits. */
  const lite = useSignal(false);
  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(
    () => {
      lite.value = localStorage.getItem('wd-lite') === '1';
      document.documentElement.classList.toggle('wd-lite', lite.value);
    },
    { strategy: 'document-ready' },
  );
  const loc = useLocation();

  /* Every menu link opens its page without a reload. If the router has not moved the page
     shortly after, the address is loaded the ordinary way. */
  const go = $(async (ev: MouseEvent, href: string) => {
    menuOpen.value = false;
    mega.value = false;
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey) {
      window.open(href, '_blank');
      return;
    }
    if (location.pathname === href) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const fallback = setTimeout(() => {
      if (location.pathname !== href) location.assign(href);
    }, 1500);
    await nav(href);
    if (location.pathname === href) clearTimeout(fallback);
  });

  return (
    <header
      class="wd-header sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md"
      onMouseLeave$={() => (mega.value = false)}
      onKeyDown$={(ev) => {
        if (ev.key === 'Escape') mega.value = false;
      }}
    >
      <div class="wd-wrap flex h-14 items-center gap-2">
        <Link href="/" aria-label="webdev.ca home" class="flex items-center">
          <Logo height={32} />
        </Link>
        {/* The section being read, shown where the links are hidden. Filled by watchHeader. */}
        <span class="wd-headnow mr-auto" aria-hidden="true" />

        <nav aria-label="Main" class="hidden items-center lg:flex" onMouseEnter$={() => (mega.value = true)}>
          <button
            type="button"
            class={cn(buttonVariants({ look: 'ghost', size: 'sm' }), 'wd-navitem gap-1 px-3 font-medium')}
            data-spy="services"
            data-spy-label="Services"
            aria-expanded={mega.value}
            aria-controls="wd-mega"
            onClick$={() => (mega.value = true)}
          >
            Services
            <LuChevronDown class="size-4 opacity-70" />
          </button>
          {NAV.map((n) => (
            <a preventdefault:click
              key={n.href}
              href={n.href}
              data-spy={n.id}
              data-spy-label={n.label}
              aria-current={loc.url.pathname === n.href ? 'page' : 'false'}
              class={cn(buttonVariants({ look: 'ghost', size: 'sm' }), 'wd-navitem px-3 font-medium')}
              onClick$={(ev, el) => go(ev, el.getAttribute('href') ?? '/')}
            >
              {n.label}
            </a>
          ))}
          {PAGES.map((n) => (
            <a preventdefault:click
              key={n.href}
              href={n.href}
              aria-current={loc.url.pathname === n.href ? 'page' : 'false'}
              class={cn(buttonVariants({ look: 'ghost', size: 'sm' }), 'wd-navitem wd-navlink px-3 font-medium')}
              onClick$={(ev, el) => go(ev, el.getAttribute('href') ?? '/')}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <Toggle
          aria-label="Rest animations when idle"
          title={lite.value ? 'Light motion: animations rest when idle' : 'Full motion: animations always run'}
          size="sm"
          class="wd-motiontoggle h-9 gap-1.5 border-0 px-2 text-xs"
          pressed={lite.value}
          onPressedChange$={(pressed: boolean) => {
            lite.value = pressed;
            localStorage.setItem('wd-lite', pressed ? '1' : '0');
            document.documentElement.classList.toggle('wd-lite', pressed);
          }}
        >
          {lite.value ? <LuZapOff class="size-4" /> : <LuZap class="size-4" />}
          <span class="hidden xl:inline">{lite.value ? 'Light motion' : 'Full motion'}</span>
        </Toggle>

        <Toggle
          aria-label="Use the light theme"
          size="sm"
          class="size-9 border-0 px-0"
          pressed={themeSig.value === 'light'}
          onPressedChange$={(pressed: boolean) => {
            themeSig.value = pressed ? 'light' : 'dark';
          }}
        >
          <LuSun class="hidden size-4 dark:block" />
          <LuMoon class="size-4 dark:hidden" />
        </Toggle>

        <a
          href="/#start"
          data-spy="start"
          data-spy-label="Start a project"
          class={cn(buttonVariants({ look: 'primary', size: 'sm' }), 'wd-headcta hidden px-3 sm:inline-flex')}
        >
          Start a project
        </a>

        <Modal.Root bind:show={menuOpen}>
          <Modal.Trigger
            aria-label="Open menu"
            class={cn(buttonVariants({ look: 'ghost', size: 'icon' }), 'size-9 lg:hidden')}
          >
            <LuMenu class="size-5" />
          </Modal.Trigger>
          <Modal.Panel position="right" class="w-[min(20rem,88vw)] p-4">
            <div class="flex items-center justify-between">
              <Modal.Title>Menu</Modal.Title>
              <Modal.Close
                aria-label="Close menu"
                class={cn(buttonVariants({ look: 'ghost', size: 'icon' }), 'size-9')}
              >
                <LuX class="size-5" />
              </Modal.Close>
            </div>
            <Modal.Description class="sr-only">Site navigation</Modal.Description>
            <p class="mt-4 mb-1 text-xs font-medium text-muted-foreground">Services</p>
            <ul>
              {SERVICES.map((s) => (
                <li key={s}>
                  <a preventdefault:click
                    href={`/services/${s.toLowerCase()}/`}
                    aria-current={loc.url.pathname === `/services/${s.toLowerCase()}/` ? 'page' : 'false'}
                    class="wd-navlink block w-full py-1.5 text-left text-lg font-bold"
                    onClick$={(ev, el) => go(ev, el.getAttribute('href') ?? '/')}
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
            <Separator class="my-3" />
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a preventdefault:click
                    href={n.href}
                    data-spy={n.id}
                    aria-current={loc.url.pathname === n.href ? 'page' : 'false'}
                    class="wd-menulink wd-navlink block py-1.5 font-medium"
                    onClick$={(ev, el) => go(ev, el.getAttribute('href') ?? '/')}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <Separator class="my-3" />
            <ul>
              {PAGES.map((n) => (
                <li key={n.href}>
                  <a preventdefault:click
                    href={n.href}
                    aria-current={loc.url.pathname === n.href ? 'page' : 'false'}
                    class="wd-navlink block py-1.5 font-medium"
                    onClick$={(ev, el) => go(ev, el.getAttribute('href') ?? '/')}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="/#start"
              class={cn(buttonVariants({ look: 'primary', size: 'md' }), 'mt-4 w-full')}
              onClick$={() => (menuOpen.value = false)}
            >
              Start a project
            </a>
          </Modal.Panel>
        </Modal.Root>
      </div>

      {/* The wide menu: every service, every section and every page, each with a line
          about it. It opens when the pointer reaches the links or Services is pressed. */}
      <div id="wd-mega" class="wd-mega" hidden={!mega.value}>
        <div class="wd-wrap">
          <div class="wd-mega__tray">
            <div class="wd-mega__col">
              <p class="wd-mega__head">Services</p>
              <ul class="wd-mega__list is-two">
                {SERVICES.map((s, i) => (
                  <li key={s}>
                    <a preventdefault:click href={`/services/${s.toLowerCase()}/`} aria-current={loc.url.pathname === `/services/${s.toLowerCase()}/` ? 'page' : 'false'} class="wd-mega__a" onClick$={(ev, el) => go(ev, el.getAttribute('href') ?? '/')}>
                      <span class="wd-mega__name"><span class="wd-tick" aria-hidden="true" />{s}</span>
                      <span class="wd-mega__sub">{SERVICE_SUBS[i]}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div class="wd-mega__col">
              <p class="wd-mega__head">Explore</p>
              <ul class="wd-mega__list">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a preventdefault:click href={n.href} data-spy={n.id} aria-current={loc.url.pathname === n.href ? 'page' : 'false'} class="wd-mega__a" onClick$={(ev, el) => go(ev, el.getAttribute('href') ?? '/')}>
                      <span class="wd-mega__name"><span class="wd-tick" aria-hidden="true" />{n.label}</span>
                      <span class="wd-mega__sub">{n.sub}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div class="wd-mega__col">
              <p class="wd-mega__head">Studio</p>
              <ul class="wd-mega__list">
                {PAGES.map((n) => (
                  <li key={n.href}>
                    <a preventdefault:click href={n.href} aria-current={loc.url.pathname === n.href ? 'page' : 'false'} class="wd-mega__a" onClick$={(ev, el) => go(ev, el.getAttribute('href') ?? '/')}>
                      <span class="wd-mega__name"><span class="wd-tick" aria-hidden="true" />{n.label}</span>
                      <span class="wd-mega__sub">{n.sub}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <a href="/#start" class="wd-mega__col wd-mega__start wd-wavehost" onClick$={() => (mega.value = false)}>
              <Wave k={1} c={1} mode="fill" />
              <p class="wd-mega__head">Ready?</p>
              <span class="wd-mega__big">Start a project</span>
              <span class="wd-mega__sub">Tell us what you are building and we reply with a range.</span>
              <LuArrowRight class="wd-mega__arrow size-5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
});
