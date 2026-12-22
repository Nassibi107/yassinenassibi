import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Link previews need absolute URLs. Build with SITE_URL=https://your-domain
 * to turn the Open Graph image into an absolute URL and add og:url and a
 * canonical link. Without it, the page still works from any folder.
 */
function siteUrl(): Plugin {
  const site = process.env.SITE_URL?.replace(/\/+$/, '');
  return {
    name: 'site-url',
    transformIndexHtml(html) {
      if (!site) return html;
      return html
        .replaceAll('content="./og-image.jpg"', `content="${site}/og-image.jpg"`)
        .replace(
          '</head>',
          `  <meta property="og:url" content="${site}/" />\n    <link rel="canonical" href="${site}/" />\n  </head>`,
        );
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), siteUrl()],
  experimental: {
    // The page is a single index.html at the root of dist, so assets imported
    // from components can be written relative to it. This keeps the URLs the
    // same in the browser bundle and in the prerendered HTML.
    renderBuiltUrl(filename, { hostType }) {
      return hostType === 'js' ? `./${filename}` : { relative: true };
    },
  },
});
