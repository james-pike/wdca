import { component$ } from '@builder.io/qwik';
import { useDocumentHead, useLocation } from '@builder.io/qwik-city';
import { SITE } from '../site';

export const RouterHead = component$(() => {
  const head = useDocumentHead();
  const loc = useLocation();
  const title = head.title || SITE.name;

  return (
    <>
      <title>{title}</title>
      <link rel="canonical" href={`${SITE.url}${loc.url.pathname}`} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      {/* The headline weight is on screen first, then the body and menu weights; fetch all three early. */}
      {['700', '400', '500'].map((w) => (
        <link key={w} rel="preload" href={`/fonts/poppins-${w}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
      ))}
      <meta name="color-scheme" content="dark light" />
      <meta name="theme-color" content="#0a1230" />
      <meta name="description" content={SITE.description} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={SITE.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${SITE.url}${loc.url.pathname}`} />
      <meta name="twitter:card" content="summary" />

      {head.meta.map((m, i) => (
        <meta key={i} {...m} />
      ))}
      {head.links.map((l, i) => (
        <link key={i} {...l} />
      ))}
      {head.styles.map((s, i) => (
        <style key={i} {...s.props} dangerouslySetInnerHTML={s.style} />
      ))}
    </>
  );
});
