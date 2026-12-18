import { component$, useStyles$ } from '@builder.io/qwik';
import { QwikCityProvider, RouterOutlet } from '@builder.io/qwik-city';
import { ThemeProvider } from '@qwik-ui/themes';
import { RouterHead } from './components/router-head';

import global from './global.css?inline';

export default component$(() => {
  useStyles$(global);

  return (
    <QwikCityProvider>
      <head>
        <meta charset="utf-8" />
        <link rel="manifest" href="/manifest.json" />
        <RouterHead />
      </head>
      <body lang="en">
        {/* Dark (midnight blue) is the brand default; the header toggle
            switches to the light theme and the choice is remembered. */}
        <ThemeProvider
          attribute="class"
          enableSystem={false}
          defaultTheme="dark"
          themes={['light', 'dark']}
        >
          <RouterOutlet />
        </ThemeProvider>
      </body>
    </QwikCityProvider>
  );
});
