import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * SITE_URL — the public address of the site, used for the canonical URL,
 * Open Graph tags, sitemap.xml and robots.txt.
 * TODO(SAS Academy): set SITE_URL in Vercel → Project → Settings → Environment
 * Variables once the final domain is known (e.g. https://www.your-domain.in).
 */
function seoFiles(siteUrl: string): Plugin {
  const url = siteUrl.replace(/\/$/, '')
  return {
    name: 'sas-seo-files',
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_URL%', url)
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${url}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
      })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n` })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = env.SITE_URL || process.env.SITE_URL || 'https://sas-academy.vercel.app'
  return {
    plugins: [react(), tailwindcss(), seoFiles(siteUrl)],
  }
})
