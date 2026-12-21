import { component$, useContext, useTask$ } from '@builder.io/qwik';
import { PageEnd } from './page';
import { Hero } from './sections/hero';
import { ServiceTabContext } from './service-tab';

/** A service's own page: the services panel, opened on that service. */
export const ServicePage = component$<{ i: number }>(({ i }) => {
  const tab = useContext(ServiceTabContext);
  useTask$(() => {
    tab.value = i;
  });
  return (
    <>
      <Hero />
      <PageEnd title="Tell us what you are building." href="/#start" action="Start a project" />
    </>
  );
});
