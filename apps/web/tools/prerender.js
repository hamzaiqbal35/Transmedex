import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';
import { seoConfig } from '../src/data/seoConfig.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const buildDir = path.resolve(__dirname, '../../../dist/apps/web');

// Routes to prerender (read from seoConfig)
const routes = Object.keys(seoConfig);

// MIME type map for serving static assets correctly
const MIME_TYPES = {
  '.html': 'text/html',
  '.js':   'application/javascript',
  '.mjs':  'application/javascript',
  '.css':  'text/css',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif':  'image/gif',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
  '.ttf':  'font/ttf',
  '.txt':  'text/plain',
  '.xml':  'application/xml',
  '.webp': 'image/webp',
  '.map':  'application/json',
};

async function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const url = new URL(req.url, 'http://localhost');
      let filePath = path.join(buildDir, url.pathname);

      // If the exact file exists, serve it with the correct MIME type
      if (fs.existsSync(filePath) && !fs.statSync(filePath).isDirectory()) {
        const ext = path.extname(filePath).toLowerCase();
        const mimeType = MIME_TYPES[ext] || 'application/octet-stream';
        const content = fs.readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': mimeType });
        res.end(content);
        return;
      }

      // For all other requests (SPA routes), serve index.html
      const indexPath = path.join(buildDir, 'index.html');
      const content = fs.readFileSync(indexPath);
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(content);
    });

    server.listen(3005, () => {
      console.log('Static server running at http://localhost:3005');
      resolve(server);
    });
  });
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function generateStaticSnapshots() {
  const baseIndexPath = path.join(buildDir, 'index.html');
  if (!fs.existsSync(baseIndexPath)) {
    console.warn('Base index.html not found in buildDir, skipping static snapshots.');
    return;
  }

  const baseHtml = fs.readFileSync(baseIndexPath, 'utf-8');
  let count = 0;

  for (const route of routes) {
    if (route === '/') continue;

    const meta = seoConfig[route] || {};
    const title = meta.title || 'TransMedex | Medical Billing Services';
    const description =
      meta.description ||
      'TransMedex delivers AAPC-certified medical billing, coding, and RCM services across all 50 US states.';
    const canonical = meta.canonical || `https://www.transmedex.org${route}`;
    const ogTitle = meta.og?.title || title;
    const ogDescription = meta.og?.description || description;
    const ogImage = meta.og?.image
      ? `https://www.transmedex.org${meta.og.image}`
      : 'https://www.transmedex.org/clinic-reception.jpg';
    const schemaJson = meta.schema
      ? JSON.stringify(meta.schema)
      : JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: title,
          url: canonical,
          description,
        });

    const cleanH1 = title.split('|')[0].trim();

    let html = baseHtml;
    html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`);
    html = html.replace(
      /<meta name="description"[^>]*>/i,
      `<meta name="description" content="${escapeHtml(description)}" data-react-helmet="true" />`
    );
    html = html.replace(
      /<link rel="canonical"[^>]*>/i,
      `<link rel="canonical" href="${escapeHtml(canonical)}" data-react-helmet="true" />`
    );
    html = html.replace(
      /<meta property="og:url"[^>]*>/i,
      `<meta property="og:url" content="${escapeHtml(canonical)}" data-react-helmet="true" />`
    );
    html = html.replace(
      /<meta property="og:title"[^>]*>/i,
      `<meta property="og:title" content="${escapeHtml(ogTitle)}" data-react-helmet="true" />`
    );
    html = html.replace(
      /<meta property="og:description"[^>]*>/i,
      `<meta property="og:description" content="${escapeHtml(ogDescription)}" data-react-helmet="true" />`
    );
    html = html.replace(
      /<meta property="og:image"[^>]*>/i,
      `<meta property="og:image" content="${escapeHtml(ogImage)}" data-react-helmet="true" />`
    );
    html = html.replace(
      /<meta name="twitter:url"[^>]*>/i,
      `<meta name="twitter:url" content="${escapeHtml(canonical)}" data-react-helmet="true" />`
    );
    html = html.replace(
      /<meta name="twitter:title"[^>]*>/i,
      `<meta name="twitter:title" content="${escapeHtml(ogTitle)}" data-react-helmet="true" />`
    );
    html = html.replace(
      /<meta name="twitter:description"[^>]*>/i,
      `<meta name="twitter:description" content="${escapeHtml(ogDescription)}" data-react-helmet="true" />`
    );
    html = html.replace(
      /<meta name="twitter:image"[^>]*>/i,
      `<meta name="twitter:image" content="${escapeHtml(ogImage)}" data-react-helmet="true" />`
    );
    html = html.replace(
      /<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" data-react-helmet="true">${schemaJson}</script>`
    );
    html = html.replace(
      /<div id="root">[\s\S]*?<\/div>\s*<script type="module"/i,
      `<div id="root"><main><h1>${escapeHtml(cleanH1)}</h1><p>${escapeHtml(description)}</p><section><h2>TransMedex Healthcare Revenue Cycle Services</h2><p><a href="/services">Explore Billing Services</a> | <a href="/contact">Schedule a Consultation</a></p></section></main></div>\n\t<script type="module"`
    );

    const routePath = `${route.substring(1)}/index.html`;
    const outputPath = path.join(buildDir, routePath);
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, html);
    count++;
  }

  console.log(`✓ Generated ${count} static SEO route snapshots without Puppeteer.`);
}

async function prerender() {
  if (
    process.env.SKIP_PRERENDER === 'true' ||
    process.env.SKIP_PRERENDER === '1' ||
    process.env.VERCEL === '1' ||
    process.env.CI === 'true'
  ) {
    console.log('CI/Vercel environment detected; generating static SEO snapshots.');
    generateStaticSnapshots();
    return;
  }

  let puppeteer;
  try {
    puppeteer = (await import('puppeteer')).default;
  } catch (e) {
    console.warn('⚠️ Puppeteer is not installed in production. Skipping prerender step.');
    return;
  }

  console.log('Starting prerender process...');
  console.log(`Build directory: ${buildDir}`);
  
  let server;
  let browser;

  try {
    server = await startServer();
    browser = await puppeteer.launch({
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--no-first-run',
        '--no-zygote',
      ],
    });

    for (const route of routes) {
      console.log(`Prerendering ${route}...`);
      const page = await browser.newPage();

      page.on('pageerror', err => console.log('  PAGE ERROR:', err.toString()));

      // Navigate and wait for network to be idle
      await page.goto(`http://localhost:3005${route}`, {
        waitUntil: 'networkidle2', // using networkidle2 is safer if there are long-running requests
        timeout: 60000,
      });

      // Give React Helmet a moment to update the <head> and for animations to settle
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Explicitly wait for JSON-LD schema if configured for this route, or just wait for title
      await page.waitForFunction(() => {
        return document.title.length > 0;
      }, { timeout: 5000 }).catch(() => console.log('  Timeout waiting for title'));

      // Grab the fully-rendered HTML
      const html = await page.content();

      // Verify that Helmet injected the title
      const title = await page.title();
      console.log(`  Title: ${title}`);

      // Determine output path
      const routePath = route === '/' ? 'index.html' : `${route.substring(1)}/index.html`;
      const outputPath = path.join(buildDir, routePath);

      // Create directories if needed
      const outputDir = path.dirname(outputPath);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      // Restore non-render-blocking Google Fonts pattern
      // During prerender, the onload handler fires and changes media="print" to media="all"
      // We need to revert it so the static HTML keeps fonts non-render-blocking
      let processedHtml = html.replace(
        /(<link\s+rel="stylesheet"\s+href="https:\/\/fonts\.googleapis\.com\/css2[^"]*")\s+media="all"\s+onload="this\.media='all'"/g,
        '$1 media="print" onload="this.media=\'all\'"'
      );

      // Write the prerendered HTML
      fs.writeFileSync(outputPath, processedHtml);
      console.log(`  Saved ${outputPath}`);
      await page.close();
    }
  } catch (error) {
    console.error('Error during prerendering:', error);
    if (process.env.FAIL_ON_PRERENDER_ERROR === 'true') {
      process.exit(1);
    } else {
      console.warn('⚠️ Prerendering could not be completed, but the SPA build in dist/apps/web is intact.');
    }
  } finally {
    if (browser) {
      try {
        await browser.close();
      } catch (e) {
        // ignore close error
      }
    }
    if (server) {
      try {
        server.close();
      } catch (e) {
        // ignore close error
      }
    }
  }
}

async function generateSitemap() {
  console.log('Generating sitemap.xml...');
  const sitemapPath = path.join(buildDir, 'sitemap.xml');
  const publicSitemapPath = path.resolve(__dirname, '../public/sitemap.xml');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(route => `  <url>
    <loc>https://www.transmedex.org${route}</loc>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(sitemapPath, sitemapXml);
  fs.writeFileSync(publicSitemapPath, sitemapXml);
  console.log('Saved sitemap.xml to build and public directories.');
}

async function syncToRootDist() {
  const rootDist = path.resolve(__dirname, '../../../dist');
  const appDist = path.resolve(__dirname, '../dist');
  const webDist = path.resolve(__dirname, '../../../dist/apps/web');

  if (fs.existsSync(webDist)) {
    try {
      const items = fs.readdirSync(webDist);
      for (const item of items) {
        if (item === 'apps') continue;
        const src = path.join(webDist, item);
        fs.cpSync(src, path.join(rootDist, item), { recursive: true, force: true });
        fs.cpSync(src, path.join(appDist, item), { recursive: true, force: true });
      }
      console.log('✓ Synchronized build files to root dist/ and apps/web/dist/');
    } catch (err) {
      console.warn('Notice: could not mirror build output:', err.message);
    }
  }
}

async function run() {
  await generateSitemap();
  await prerender();
  await syncToRootDist();
  console.log('Prerendering, sitemap, and dist sync complete!');
}

run();
