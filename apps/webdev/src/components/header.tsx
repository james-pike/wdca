import { $, component$, useContext, useSignal, useVisibleTask$ } from '@builder.io/qwik';
import { Link, useLocation } from '@builder.io/qwik-city';
import { Dropdown, Modal, Separator, Toggle, buttonVariants } from '@qwik-ui/styled';
import { useTheme } from '@qwik-ui/themes';
import { cn } from '@qwik-ui/utils';
import { LuChevronDown, LuMenu, LuMoon, LuSun, LuX, LuZap, LuZapOff } from '@qwikest/icons/lucide';
import { NAV, PAGES, SERVICES } from '../site';
import { Logo } from './logo';
import { ServiceTabContext } from './service-tab';

export const Header = component$(() => {
  const { themeSig } = useTheme();
  const serviceTab = useContext(ServiceTabContext);
  const menuOpen = useSignal(false);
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

  const openService = $((i: number) => {
    serviceTab.value = i;
    menuOpen.value = false;
    const el = document.getElementById('services');
    // The services live on the home page; from any other page, go there.
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else window.location.href = '/#services';
  });

  return (
    <header class="wd-header sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div class="wd-wrap flex h-14 items-center gap-2">
        <Link href="/" aria-label="webdev.ca home" class="mr-auto flex items-center">
          <Logo height={32} />
        </Link>

        <nav aria-label="Main" class="hidden items-center lg:flex">
          <Dropdown.Root>
            <Dropdown.Trigger look="ghost" size="sm" class="gap-1 px-3 font-medium">
              Services
              <LuChevronDown class="size-4 opacity-70" />
            </Dropdown.Trigger>
            <Dropdown.Popover gutter={6} class="min-w-44">
              {SERVICES.map((s, i) => (
                <Dropdown.Item key={s} onClick$={() => openService(i)}>
                  {s}
                </Dropdown.Item>
              ))}
            </Dropdown.Popover>
          </Dropdown.Root>
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              class={cn(buttonVariants({ look: 'ghost', size: 'sm' }), 'px-3 font-medium')}
            >
              {n.label}
            </a>
          ))}
          {PAGES.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={loc.url.pathname === n.href ? 'page' : undefined}
              class={cn(buttonVariants({ look: 'ghost', size: 'sm' }), 'wd-navlink px-3 font-medium')}
            >
              {n.label}
            </Link>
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
          class={cn(buttonVariants({ look: 'primary', size: 'sm' }), 'hidden px-3 sm:inline-flex')}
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
              {SERVICES.map((s, i) => (
                <li key={s}>
                  <button
                    type="button"
                    class="w-full py-1.5 text-left text-lg font-bold"
                    onClick$={() => openService(i)}
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
            <Separator class="my-3" />
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    class="block py-1.5 font-medium"
                    onClick$={() => (menuOpen.value = false)}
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
                  <Link
                    href={n.href}
                    aria-current={loc.url.pathname === n.href ? 'page' : undefined}
                    class="wd-navlink block py-1.5 font-medium"
                    onClick$={() => (menuOpen.value = false)}
                  >
                    {n.label}
                  </Link>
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
    </header>
  );
});
