/**
 * The theme string on webdev.ca. It is the same format as the token site's
 * string (`v2` then one token per field, any order) and uses that schema's
 * field keys and token names, but only the fields below are wired to this
 * site's CSS. A field with no token keeps the site's own look. The names are
 * written out here, not imported, so this site builds on its own.
 *
 * The mode token goes to the theme provider; every other token is listed in the
 * `data-tt` attribute on <html>, where the rules at the end of global.css read it.
 */
/** The marker that starts a portable theme string. */
export const THEME_STRING_VERSION = 'v2';

export type SiteField = {
  key: string;
  label: string;
  group: 'Colour' | 'Type' | 'Headings' | 'Shape and space' | 'Details';
  /** What the no-token choice is called for this field; 'Site' when not given. */
  siteLabel?: string;
  /** Draw the options as colour swatches. */
  swatch?: boolean;
  options: [token: string, label: string][];
};

const PRIMARIES = ['red', 'orange', 'amber', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose'];

const WIRED: SiteField[] = [
  /* Neutral is the site's base, so it needs no token; `base-navy` is this site's original blue-black and is not in the token site's schema. */
  { key: 'baseColor', label: 'Base', group: 'Colour', siteLabel: 'Neutral', options: [['base-navy', 'Navy'], ['base-slate', 'Slate'], ['base-gray', 'Gray'], ['base-zinc', 'Zinc'], ['base-stone', 'Stone']] },
  { key: 'primaryColor', label: 'Primary', group: 'Colour', swatch: true, options: PRIMARIES.map((c) => [`primary-${c}-600`, c]) },
  { key: 'harmony', label: 'Harmony', group: 'Colour', options: [['harmony-complementary', 'Complementary'], ['harmony-analogous', 'Analogous'], ['harmony-triadic', 'Triadic'], ['harmony-split', 'Split'], ['harmony-tetradic', 'Tetradic'], ['harmony-monochrome', 'Monochrome']] },
  { key: 'ink', label: 'Text contrast', group: 'Colour', options: [['ink-soft', 'Soft'], ['ink-strong', 'Strong']] },
  { key: 'headingColor', label: 'Heading colour', group: 'Headings', options: [['hcolor-primary', 'Primary'], ['hcolor-gradient', 'Gradient'], ['hcolor-muted', 'Muted']] },
  { key: 'selection', label: 'Selection', group: 'Details', options: [['sel-primary', 'Primary'], ['sel-secondary', 'Red'], ['sel-inverse', 'Inverse']] },
  { key: 'font', label: 'Font', group: 'Type', options: [['font-serif', 'Serif'], ['font-mono', 'Mono']] },
  { key: 'baseSize', label: 'Text size', group: 'Type', options: [['fs-sm', 'Small'], ['fs-lg', 'Large'], ['fs-xl', 'Largest']] },
  { key: 'lineHeight', label: 'Line height', group: 'Type', options: [['lh-tight', 'Tight'], ['lh-snug', 'Snug'], ['lh-relaxed', 'Relaxed'], ['lh-loose', 'Loose']] },
  { key: 'headingWeight', label: 'Heading weight', group: 'Headings', options: [['hw-400', 'Regular'], ['hw-500', 'Medium']] },
  { key: 'headingTracking', label: 'Heading spacing', group: 'Headings', options: [['htrack-tighter', 'Tighter'], ['htrack-normal', 'Normal'], ['htrack-wide', 'Wide']] },
  { key: 'headingCase', label: 'Heading case', group: 'Headings', options: [['hcase-upper', 'Upper'], ['hcase-caps', 'Small caps'], ['hcase-title', 'Title']] },
  { key: 'borderRadius', label: 'Radius', group: 'Shape and space', options: [['border-radius-0', 'Square'], ['border-radius-dot-25', 'S'], ['border-radius-dot-50', 'M'], ['border-radius-dot-75', 'L'], ['border-radius-1', 'XL']] },
  { key: 'density', label: 'Density', group: 'Shape and space', options: [['density-compact', 'Compact'], ['density-comfy', 'Comfy'], ['density-roomy', 'Roomy']] },
  { key: 'focusStyle', label: 'Focus ring', group: 'Details', options: [['focus-thick', 'Thick'], ['focus-offset', 'Offset'], ['focus-glow', 'Glow']] },
  { key: 'scrollbar', label: 'Scrollbar', group: 'Details', options: [['sbar-thin', 'Thin'], ['sbar-accent', 'Accent'], ['sbar-hidden', 'Hidden']] },
];

/* The order tokens are written in: the token site's schema order. */
const SCHEMA_ORDER = ['font', 'baseColor', 'primaryColor', 'borderRadius', 'harmony', 'ink', 'selection', 'density', 'baseSize', 'lineHeight', 'headingWeight', 'headingTracking', 'headingCase', 'headingColor', 'focusStyle', 'scrollbar'];
export const SITE_FIELDS: SiteField[] = WIRED;

/* The setting cells on the Design page, after the one that holds the string itself. */
export const GROUPS = [
  ['Colour', 'The neutral base, the brand colour, the accents drawn from it, and text contrast.'],
  ['Type', 'The typeface, its size and the space between lines.'],
  ['Headings', 'Weight, spacing, case and colour of every heading.'],
  ['Shape and space', 'How round the corners are, and how much room things get.'],
  ['Details', 'The focus ring, selected text and the scrollbar.'],
] as const;
export const STORAGE_KEY = 'wd-tokens';
export type SiteMode = 'light' | 'dark';

const FIELD_OF = new Map(SITE_FIELDS.flatMap((f) => f.options.map(([t]) => [t, f.key] as const)));
const ORDER = (key: string) => SCHEMA_ORDER.indexOf(key);

/** Read any theme string: the mode if it names one, and the tokens this site is wired for. */
export function parseSiteTheme(value: string): { mode?: SiteMode; tokens: string[] } {
  const picked = new Map<string, string>();
  let mode: SiteMode | undefined;
  for (const token of value.trim().split(/\s+/)) {
    if (token === 'light' || token === 'dark') mode = token;
    const key = FIELD_OF.get(token);
    if (key) picked.set(key, token);
  }
  const tokens = [...picked.entries()].sort((a, b) => ORDER(a[0]) - ORDER(b[0])).map(([, t]) => t);
  return { mode, tokens };
}

/** The full string shown to the visitor. */
export const toSiteString = (mode: SiteMode, tokens: string[]) => [THEME_STRING_VERSION, mode, ...tokens].join(' ');

/** Set one field to a token, or back to the site's own look with ''. */
export function withToken(tokens: string[], key: string, token: string): string[] {
  const rest = tokens.filter((t) => FIELD_OF.get(t) !== key);
  return parseSiteTheme([...rest, token].join(' ')).tokens;
}
