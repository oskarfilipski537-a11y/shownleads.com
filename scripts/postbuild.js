import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');

const HOME_TITLE =
  'ShownLeads | Booked Estimate Appointments for Attic Insulation Contractors';
const HOME_DESCRIPTION =
  'ShownLeads books and confirms estimate appointments for attic insulation contractors. You only pay for appointments that show.';

const BLOG_PATH = 'blog/how-attic-insulation-contractors-get-more-booked-estimates';
const BLOG_TITLE =
  'How Attic Insulation Contractors Can Get More Booked Estimates | ShownLeads';
const BLOG_DESCRIPTION =
  'Learn why so many attic insulation estimates go nowhere, and how qualified, price educated homeowners with a deposit paid change your close rate.';

function replaceOrInsertMeta(html, attrName, attrValue, content) {
  const escapedVal = attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(
    `<meta\\s+${attrName}=["']${escapedVal}["'][^>]*>`,
    'i'
  );
  const tag = `<meta ${attrName}="${attrValue}" content="${content}" />`;
  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function setCanonical(html, url) {
  const regex = /<link\s+rel=["']canonical["'][^>]*>/i;
  const tag = `<link rel="canonical" href="${url}" />`;
  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function applyRouteMeta(html, { title, description, canonicalUrl, extraHead = '' }) {
  let out = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  out = replaceOrInsertMeta(out, 'name', 'description', description);
  out = replaceOrInsertMeta(out, 'property', 'og:title', title);
  out = replaceOrInsertMeta(out, 'property', 'og:description', description);
  out = replaceOrInsertMeta(out, 'name', 'twitter:title', title);
  out = replaceOrInsertMeta(out, 'name', 'twitter:description', description);
  out = setCanonical(out, canonicalUrl);
  if (extraHead) {
    out = out.replace('</head>', `    ${extraHead}\n  </head>`);
  }
  return out;
}

// Update dist/index.html for homepage
const homeHtml = applyRouteMeta(baseHtml, {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  canonicalUrl: 'https://www.shownleads.com/',
});
fs.writeFileSync(indexHtmlPath, homeHtml, 'utf8');

const routes = [
  'company',
  'appointment-setting',
  'appointments',
  'our-companies',
  'our-services',
  'case-studies',
  'privacy-policy',
  'terms-and-conditions',
];

for (const route of routes) {
  const routeDir = path.join(distDir, route);
  fs.mkdirSync(routeDir, { recursive: true });
  const routeHtml = applyRouteMeta(baseHtml, {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonicalUrl: `https://www.shownleads.com/${route}`,
  });
  fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf8');
}

// Prerender Blog Article route with Article JSON-LD and custom title/description
const articleSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How Attic Insulation Contractors Can Get More Booked Estimates',
  author: {
    '@type': 'Person',
    name: 'Oskar Jan Filipski',
  },
  publisher: {
    '@type': 'Organization',
    name: 'ShownLeads',
  },
  datePublished: '2026-11-17',
});

const blogDir = path.join(distDir, BLOG_PATH);
fs.mkdirSync(blogDir, { recursive: true });
const blogHtml = applyRouteMeta(baseHtml, {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  canonicalUrl: `https://www.shownleads.com/${BLOG_PATH}`,
  extraHead: `<script id="article-jsonld" type="application/ld+json">${articleSchema}</script>`,
});
fs.writeFileSync(path.join(blogDir, 'index.html'), blogHtml, 'utf8');

// Static redirect from /lead-gen to /appointment-setting
const leadGenDir = path.join(distDir, 'lead-gen');
fs.mkdirSync(leadGenDir, { recursive: true });
fs.writeFileSync(
  path.join(leadGenDir, 'index.html'),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0;url=/appointment-setting" />
    <link rel="canonical" href="https://www.shownleads.com/appointment-setting" />
    <title>Redirecting to Appointment Setting | ShownLeads</title>
    <script>window.location.replace('/appointment-setting');</script>
  </head>
  <body></body>
</html>
`,
  'utf8'
);

console.log('Postbuild prerendering completed.');
