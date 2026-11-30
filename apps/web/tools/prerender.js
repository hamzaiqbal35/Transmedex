import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';
import { seoConfig } from '../src/data/seoConfig.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const buildDir = path.resolve(__dirname, '../dist');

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

const SITE_URL = (process.env.SITE_URL || 'https://transmedexmed.vercel.app').replace(/\/$/, '');

function normalizeSiteUrl(url) {
  return String(url || '').replace(/^https?:\/\/(www\.)?transmedex\.org/i, SITE_URL);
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
    const canonical = normalizeSiteUrl(meta.canonical || `${SITE_URL}${route}`);
    const ogTitle = meta.og?.title || title;
    const ogDescription = meta.og?.description || description;
    const ogImage = meta.og?.image
      ? `${SITE_URL}${meta.og.image}`
      : `${SITE_URL}/clinic-reception.jpg`;
    const schemaObj = meta.schema
      ? JSON.parse(normalizeSiteUrl(JSON.stringify(meta.schema)))
      : {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: title,
          url: canonical,
          description,
        };
    const schemaJson = JSON.stringify(schemaObj);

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

    const staticBody = `<div id="root"><main><h1>${escapeHtml(cleanH1)}</h1><p>${escapeHtml(description)}</p><section><h2>End-to-End Revenue Cycle Management &amp; Certified Coding</h2><p>TransMedex pairs AAPC-certified medical coders with dedicated account managers across all 50 US states. Our billing teams manage patient eligibility verification, charge capture, ICD-10-CM and CPT coding validation, multi-layer claim scrubbing, electronic clearinghouse filing within 24 hours, ERA payment reconciliation, and aggressive payer denial appeals. Practices achieve a 98.9% first-pass clean claim rate, reduce average days in accounts receivable to under 25 days, and realize up to 30% higher net collections without changing their existing clinical software.</p><ul><li><a href="/services/medical-billing">Medical Billing Services</a> — Full-cycle claims submission, payment posting, and denial recovery.</li><li><a href="/services/rcm">Revenue Cycle Management (RCM)</a> — End-to-end A/R optimization and payer variance auditing.</li><li><a href="/services/medical-coding">Certified Medical Coding</a> — Specialty-trained coders ensuring LCD and NCCI compliance.</li><li><a href="/services/medical-audit">Complimentary 30-Claim Practice Audit</a> — Identify undercoding and hidden revenue leaks.</li><li><a href="/contact">Schedule a Consultation</a> — Request a custom billing roadmap for your practice.</li></ul></section><section><h2>Native EHR Integrations Across 33+ Platforms</h2><p>Our revenue cycle specialists operate natively inside Epic, athenahealth, AdvancedMD, ICANotes, NextGen, CareCloud, eClinicalWorks, Kareo, Cerner, and 24+ additional EHR and practice management systems. Onboarding completes within 14 days with encrypted role-based access and zero disruption to clinical workflows.</p></section><section><h2>HIPAA Compliance, ISO 27001 Security &amp; Specialty Coverage</h2><p>Every account operates under ISO 27001 audited security controls, HIPAA-encrypted transmission, and specialty-specific payer edit rules across more than 75 medical specialties including cardiology, orthopedics, urology, behavioral health, ABA therapy, laboratory billing, pediatrics, sports medicine, and urgent care. Contact our admissions team at info@transmedex.org or +1 (609) 793-0400 to schedule your complimentary 30-claim practice audit.</p></section></main></div>`;

    html = html.replace(
      /<div id="root">[\s\S]*?<\/body>/i,
      `${staticBody}\n</body>`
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
    <loc>${SITE_URL}${route}</loc>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(sitemapPath, sitemapXml);
  fs.writeFileSync(publicSitemapPath, sitemapXml);
  console.log('Saved sitemap.xml to build and public directories.');
}

async function syncToRootDist() {
  // Build output is now in apps/web/dist — no extra sync needed.
  // Vercel reads outputDirectory: dist (relative to apps/web root).
  console.log('✓ Build output lives in apps/web/dist — no sync required.');
}

async function run() {
  await generateSitemap();
  await prerender();
  await syncToRootDist();
  console.log('Prerendering, sitemap, and dist sync complete!');
}

run();
