import { defineConfig } from 'wxt';

export default defineConfig({
  srcDir: 'src',
  outDir: '.output',
  manifest: {
    name: 'YT Turbo',
    short_name: 'YT Turbo',
    description: 'Control YouTube playback speed beyond the 2× limit — free, open source, no tracking.',
    icons: {
      48: '/icons/icon-48.png',
      96: '/icons/icon-96.png',
    },
    permissions: ['storage'],
  },
  browser: 'firefox',
});
