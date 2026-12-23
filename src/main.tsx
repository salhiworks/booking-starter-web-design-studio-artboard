import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Fonts (ASSETS.md): import only the weights and subsets this design uses, before the stylesheets.
import '@fontsource-variable/geist/wght.css';
import '@fontsource/fragment-mono/latin-400.css';
// Only inside the three example websites (src/components/examples/): each has a voice of its own.
import '@fontsource/vidaloka/latin-400.css';
import '@fontsource-variable/sofia-sans-extra-condensed/wght.css';
import '@fontsource-variable/grenze-gotisch/wght.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/site.css';
import './styles/booking.css';
import { App } from './App';
import { engine } from './lib/engine';
import type { DemoEngine } from './demo/engine';

if (__BOOKING_DEMO__) void import('./demo/engine/DemoBar').then((m) => m.mountDemoBar(engine as DemoEngine, 'site'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
