import { component$ } from '@builder.io/qwik';
import { Separator } from '@qwik-ui/styled';
import { PAGES, SECTIONS, SERVICES, SITE } from '../site';
import { Logo } from './logo';
import { Wave } from './wave';

export const Footer = component$(() => {
  return (
    <footer class="bg-muted/40">
      <div class="wd-stripe" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div class="wd-foot-wave wd-wave--strip"><Wave k={17} c={0} mode="fill" /></div>
      <div class="wd-wrap grid gap-6 py-8 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo height={30} />
          <p class="mt-3 max-w-xs text-sm text-muted-foreground">
            Web design, development, marketing and hosting. Made in Canada.
          </p>
          <a href={`mailto:${SITE.email}`} class="mt-2 inline-block text-sm font-medium underline-offset-4 hover:underline">
            {SITE.email}
          </a>
        </div>
        <div>
          <h2 class="text-sm font-bold">Services</h2>
          <ul class="mt-2 space-y-1 text-sm text-muted-foreground">
            {SERVICES.map((s) => (
              <li key={s}>
                <a href="/#services" class="hover:text-foreground">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 class="text-sm font-bold">Site</h2>
          <ul class="mt-2 space-y-1 text-sm text-muted-foreground">
            {[...PAGES, ...SECTIONS].map((n) => (
              <li key={n.href}>
                <a href={n.href} class="hover:text-foreground">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Separator />
      <div class="wd-wrap flex flex-wrap items-center justify-between gap-2 py-3 text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} webdev.ca</span>
        <span>Built with Qwik and the Qwik UI component library.</span>
      </div>
    </footer>
  );
});
