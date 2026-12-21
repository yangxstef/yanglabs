import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const pages = ['', 'work/', 'work/evanbythesea/', 'services/', 'prices/', 'about/', 'contact/', 'privacy/'];

// Shared head, menu and footer live in partials/ and are dropped into every page
const partials = {
  name: 'partials',
  transformIndexHtml: {
    order: 'pre',
    handler: html => html.replace(/<!--@(\w+)-->/g, (_, n) => readFileSync(root + 'partials/' + n + '.html', 'utf8'))
  }
};

export default {
  plugins: [partials],
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map(p => [p.replace(/\/$/, '').replace(/\//g, '-') || 'home', root + p + 'index.html']))
    }
  }
};
