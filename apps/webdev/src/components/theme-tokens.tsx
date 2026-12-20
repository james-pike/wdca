import { $, component$, useSignal, useVisibleTask$ } from '@builder.io/qwik';
import { useTheme } from '@qwik-ui/themes';
import { GROUPS, SITE_FIELDS, STORAGE_KEY, parseSiteTheme, toSiteString, withToken, type SiteMode } from './theme-string';

/**
 * "Everything is a token": the six cells of the Design page. The first holds the
 * page's theme as one string; the other five hold a group of settings each.
 * Editing the string or a setting restyles the whole site at once, and the choice
 * is kept for the next visit. Renders the <li>s of the service page's list.
 */
export const ThemeCells = component$(() => {
  const { themeSig } = useTheme();
  /* every token but the mode, in schema order */
  const tokens = useSignal<string[]>([]);
  const copied = useSignal(false);

  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(
    () => {
      tokens.value = parseSiteTheme(document.documentElement.getAttribute('data-tt') ?? '').tokens;
    },
    { strategy: 'document-ready' },
  );

  const mode: SiteMode = themeSig.value === 'light' ? 'light' : 'dark';
  const text = toSiteString(mode, tokens.value);

  const apply = $((nextMode: SiteMode, next: string[]) => {
    tokens.value = next;
    const list = next.join(' ');
    if (list) document.documentElement.setAttribute('data-tt', list);
    else document.documentElement.removeAttribute('data-tt');
    try {
      if (list) localStorage.setItem(STORAGE_KEY, list);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage can be blocked; the page still restyles */
    }
    if ((themeSig.value === 'light' ? 'light' : 'dark') !== nextMode) themeSig.value = nextMode;
  });

  return (
    <>
      <li key="string" class="wd-svcpage__set sm:col-span-2">
        <span class="wd-svcpage__n" aria-hidden="true">1</span>
        <h3 class="flex items-center gap-2 font-bold">
          <span class="wd-tick" aria-hidden="true" />
          Everything is a token
        </h3>
        <p class="wd-svcpage__text mt-1 text-sm text-muted-foreground">
          This page's look is one short string. Change a setting, or edit the string, and the whole site follows.
        </p>
        <div class="wd-tstr__fields">
          <div class="wd-tstr__row">
            <label class="wd-tstr__name" for="wd-theme-string">
              Theme string
            </label>
            <textarea
              id="wd-theme-string"
              class="wd-tstr__string"
              rows={3}
              spellcheck={false}
              autoCapitalize="off"
              autocomplete="off"
              value={text}
              onChange$={(_, el) => {
                const read = parseSiteTheme(el.value);
                const nextMode = read.mode ?? (themeSig.value === 'light' ? 'light' : 'dark');
                el.value = toSiteString(nextMode, read.tokens);
                apply(nextMode, read.tokens);
              }}
              onKeyDown$={(e, el) => {
                if (e.key === 'Enter') el.blur();
              }}
            />
            <span class="wd-tstr__opts">
              <button
                type="button"
                class="wd-tchip"
                onClick$={async () => {
                  const el = document.getElementById('wd-theme-string') as HTMLTextAreaElement | null;
                  if (!el) return;
                  try {
                    await navigator.clipboard.writeText(el.value);
                    copied.value = true;
                    setTimeout(() => (copied.value = false), 1600);
                  } catch {
                    el.select();
                  }
                }}
              >
                {copied.value ? 'Copied' : 'Copy string'}
              </button>
              <button type="button" class="wd-tchip" disabled={!tokens.value.length && mode === 'dark'} onClick$={() => apply('dark', [])}>
                Reset
              </button>
            </span>
          </div>
          <div class="wd-tstr__row" role="group" aria-label="Mode">
            <span class="wd-tstr__name">Mode</span>
            <span class="wd-tstr__opts">
              {(['dark', 'light'] as const).map((m) => (
                <button key={m} type="button" class="wd-tchip" aria-pressed={mode === m} onClick$={() => apply(m, tokens.value)}>
                  {m === 'dark' ? 'Dark' : 'Light'}
                </button>
              ))}
            </span>
          </div>
        </div>
      </li>
      {GROUPS.map(([group, about], g) => (
        <li key={group} class="wd-svcpage__set">
          <span class="wd-svcpage__n" aria-hidden="true">{g + 2}</span>
          <h3 class="flex items-center gap-2 font-bold">
            <span class="wd-tick" aria-hidden="true" />
            {group}
          </h3>
          <p class="wd-svcpage__text mt-1 text-sm text-muted-foreground">{about}</p>
          <div class="wd-tstr__fields">
            {SITE_FIELDS.filter((f) => f.group === group).map((f) => {
              const current = f.options.find(([t]) => tokens.value.includes(t))?.[0] ?? '';
              return (
                <div key={f.key} class="wd-tstr__row" role="group" aria-label={f.label}>
                  <span class="wd-tstr__name">{f.label}</span>
                  <span class={['wd-tstr__opts', f.swatch && 'is-swatches']}>
                    <button type="button" class="wd-tchip" aria-pressed={current === ''} onClick$={() => apply(mode, withToken(tokens.value, f.key, ''))}>
                      {f.siteLabel ?? 'Site'}
                    </button>
                    {f.options.map(([token, label]) =>
                      f.swatch ? (
                        <button
                          key={token}
                          type="button"
                          class="wd-swatch"
                          aria-label={label}
                          title={token}
                          aria-pressed={current === token}
                          style={{ background: `var(--color-${label}-600)` }}
                          onClick$={() => apply(mode, withToken(tokens.value, f.key, token))}
                        />
                      ) : (
                        <button key={token} type="button" class="wd-tchip" title={token} aria-pressed={current === token} onClick$={() => apply(mode, withToken(tokens.value, f.key, token))}>
                          {label}
                        </button>
                      ),
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </li>
      ))}
    </>
  );
});
