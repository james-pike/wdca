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
  group: 'Colour' | 'Type' | 'Headings' | 'Shape and space' | 'Motion' | 'Details';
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
  /* Picked by hand, these two replace the colours the harmony would give. With either set,
     the background glows and a few details blend the two or three theme colours. */
  { key: 'secondaryColor', label: 'Secondary', group: 'Colour', siteLabel: 'Auto', swatch: true, options: PRIMARIES.map((c) => [`secondary-${c}-600`, c]) },
  { key: 'tertiaryColor', label: 'Tertiary', group: 'Colour', siteLabel: 'Auto', swatch: true, options: PRIMARIES.map((c) => [`tertiary-${c}-600`, c]) },
  { key: 'harmony', label: 'Harmony', group: 'Colour', options: [['harmony-complementary', 'Complementary'], ['harmony-analogous', 'Analogous'], ['harmony-triadic', 'Triadic'], ['harmony-split', 'Split'], ['harmony-tetradic', 'Tetradic'], ['harmony-monochrome', 'Monochrome']] },
  { key: 'ink', label: 'Text contrast', group: 'Colour', options: [['ink-soft', 'Soft'], ['ink-strong', 'Strong']] },
  { key: 'accentStrength', label: 'Accent strength', group: 'Colour', options: [['accent-quiet', 'Quiet'], ['accent-loud', 'Loud']] },
  { key: 'headingColor', label: 'Heading colour', group: 'Headings', options: [['hcolor-primary', 'Primary'], ['hcolor-accent', 'Accent'], ['hcolor-warm', 'Warm'], ['hcolor-gradient', 'Gradient'], ['hcolor-spectrum', 'Spectrum'], ['hcolor-muted', 'Muted']] },
  { key: 'selection', label: 'Selection', group: 'Details', options: [['sel-primary', 'Primary'], ['sel-accent', 'Accent'], ['sel-secondary', 'Red'], ['sel-inverse', 'Inverse']] },
  { key: 'font', label: 'Font', group: 'Type', options: [['font-system', 'System'], ['font-rounded', 'Rounded'], ['font-serif', 'Serif'], ['font-slab', 'Slab'], ['font-mono', 'Mono']] },
  { key: 'baseSize', label: 'Text size', group: 'Type', options: [['fs-xs', 'Smallest'], ['fs-sm', 'Small'], ['fs-lg', 'Large'], ['fs-xl', 'Largest']] },
  { key: 'lineHeight', label: 'Line height', group: 'Type', options: [['lh-tight', 'Tight'], ['lh-snug', 'Snug'], ['lh-relaxed', 'Relaxed'], ['lh-loose', 'Loose']] },
  { key: 'bodyTracking', label: 'Letter spacing', group: 'Type', options: [['track-tight', 'Tight'], ['track-wide', 'Wide']] },
  { key: 'textAlign', label: 'Paragraphs', group: 'Type', options: [['para-justify', 'Justified'], ['para-balance', 'Balanced']] },
  { key: 'headingFont', label: 'Heading font', group: 'Headings', options: [['hfont-serif', 'Serif'], ['hfont-slab', 'Slab'], ['hfont-mono', 'Mono']] },
  { key: 'headingStyle', label: 'Heading style', group: 'Headings', options: [['hstyle-italic', 'Italic'], ['hstyle-underline', 'Underlined'], ['hstyle-outline', 'Outline']] },
  { key: 'headingWeight', label: 'Heading weight', group: 'Headings', options: [['hw-400', 'Regular'], ['hw-500', 'Medium']] },
  { key: 'headingTracking', label: 'Heading spacing', group: 'Headings', options: [['htrack-tighter', 'Tighter'], ['htrack-normal', 'Normal'], ['htrack-wide', 'Wide'], ['htrack-wider', 'Widest']] },
  { key: 'headingCase', label: 'Heading case', group: 'Headings', options: [['hcase-upper', 'Upper'], ['hcase-lower', 'Lower'], ['hcase-caps', 'Small caps'], ['hcase-title', 'Title']] },
  { key: 'borderRadius', label: 'Radius', group: 'Shape and space', options: [['border-radius-0', 'Square'], ['border-radius-dot-25', 'S'], ['border-radius-dot-50', 'M'], ['border-radius-dot-75', 'L'], ['border-radius-1', 'XL'], ['border-radius-1-dot-5', '2XL']] },
  { key: 'buttonShape', label: 'Buttons', group: 'Shape and space', options: [['btn-pill', 'Pill'], ['btn-square', 'Square']] },
  { key: 'density', label: 'Density', group: 'Shape and space', options: [['density-compact', 'Compact'], ['density-comfy', 'Comfy'], ['density-roomy', 'Roomy']] },
  { key: 'pageWidth', label: 'Page width', group: 'Shape and space', options: [['width-narrow', 'Narrow'], ['width-wide', 'Wide'], ['width-full', 'Full']] },
  { key: 'surface', label: 'Texture', group: 'Shape and space', options: [['texture-off', 'Plain']] },
  { key: 'motion', label: 'Animation', group: 'Motion', options: [['motion-calm', 'Calm'], ['motion-off', 'Off']] },
  { key: 'patterns', label: 'Wave patterns', group: 'Motion', options: [['patterns-still', 'Still'], ['patterns-off', 'Off']] },
  { key: 'speed', label: 'Speed', group: 'Motion', options: [['speed-slow', 'Slow'], ['speed-fast', 'Fast']] },
  { key: 'hoverSpeed', label: 'Hover response', group: 'Motion', options: [['hover-instant', 'Instant'], ['hover-slow', 'Slow']] },
  { key: 'scrolling', label: 'Scrolling', group: 'Motion', siteLabel: 'Smooth', options: [['scroll-instant', 'Instant']] },
  { key: 'focusStyle', label: 'Focus ring', group: 'Details', options: [['focus-thick', 'Thick'], ['focus-offset', 'Offset'], ['focus-glow', 'Glow'], ['focus-dashed', 'Dashed']] },
  { key: 'scrollbar', label: 'Scrollbar', group: 'Details', options: [['sbar-thin', 'Thin'], ['sbar-accent', 'Accent'], ['sbar-hidden', 'Hidden']] },
  { key: 'links', label: 'Links', group: 'Details', options: [['link-underline', 'Underlined'], ['link-accent', 'Accent']] },
  { key: 'cursor', label: 'Cursor', group: 'Details', options: [['cursor-cross', 'Crosshair']] },
];

/* The order tokens are written in: the token site's schema order. */
const SCHEMA_ORDER = ['font', 'baseColor', 'primaryColor', 'borderRadius', 'harmony', 'ink', 'selection', 'density', 'baseSize', 'lineHeight', 'headingWeight', 'headingTracking', 'headingCase', 'headingColor', 'focusStyle', 'scrollbar',
  /* fields this site adds to the token site's schema */
  'accentStrength', 'bodyTracking', 'textAlign', 'headingFont', 'headingStyle', 'buttonShape', 'pageWidth', 'surface', 'motion', 'speed', 'hoverSpeed', 'scrolling', 'links', 'cursor', 'secondaryColor', 'tertiaryColor', 'patterns'];
export const SITE_FIELDS: SiteField[] = WIRED;

/* The setting cells on the Design page, after the one that holds the string itself. */
export const GROUPS = [
  ['Colour', 'The neutral base, the brand colour, the accents drawn from it, and text contrast.'],
  ['Type', 'The typeface, its size, and the spacing of lines, letters and paragraphs.'],
  ['Headings', 'Typeface, style, weight, spacing, case and colour of every heading.'],
  ['Shape and space', 'Corners, button shape, room, page width and surface texture.'],
  ['Motion', 'How much moves, how fast, and how hover and scrolling feel.'],
  ['Details', 'The focus ring, selected text, links, the scrollbar and the cursor.'],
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
