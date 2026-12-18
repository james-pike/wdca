import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { Faq } from '../components/sections/faq';
import { Hero } from '../components/sections/hero';
import { Process } from '../components/sections/process';
import { Speed } from '../components/sections/speed';
import { Start } from '../components/sections/start';
import { Work } from '../components/sections/work';

export default component$(() => {
  return (
    <>
      <Hero />
      <Work />
      <Speed />
      <Process />
      <Faq />
      <Start />
    </>
  );
});

export const head: DocumentHead = {
  title: 'webdev.ca — fast websites, designed, built and hosted in Canada',
};
