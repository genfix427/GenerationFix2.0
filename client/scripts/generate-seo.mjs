import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render } from '../.seo-ssr/entry-server.js';
import {
  SITE,
  getMetadata,
  indexablePaths,
  pageSchemas,
  serviceMetadata,
  staticPrerenderPaths,
  articleSchema
} from '../src/seo/config.js';

const clientRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(clientRoot, 'dist');
const template = await readFile(join(distDir, 'index.html'), 'utf8');
const origin = String(process.env.VITE_CANONICAL_URL || SITE.origin).replace(/\/$/, '');
const apiBase = String(process.env.VITE_API_URL || '').replace(/\/$/, '');
const googleVerification = String(process.env.VITE_GOOGLE_SITE_VERIFICATION || '').trim();
const bingVerification = String(process.env.VITE_BING_SITE_VERIFICATION || '').trim();

const escapeHtml = (value = '') => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const absolute = (path = '/') => /^https?:\/\//i.test(path) ? path : `${origin}${path === '/' ? '/' : `/${String(path).replace(/^\/+|\/+$/g, '')}`}`;
const canonical = (path = '/') => path === '/' ? absolute('/') : `${absolute(path)}/`;
const safeJson = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');

async function getPublishedPosts() {
  if (!/^https?:\/\//i.test(apiBase)) return [];
  try {
    const response = await fetch(`${apiBase}/blog`, { signal: AbortSignal.timeout(45000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const listing = await response.json();
    const posts = Array.isArray(listing.data) ? listing.data : [];
    const details = await Promise.all(posts.map(async (post) => {
      try {
        const detailResponse = await fetch(`${apiBase}/blog/${encodeURIComponent(post.slug)}`, { signal: AbortSignal.timeout(45000) });
        if (!detailResponse.ok) return post;
        const detail = await detailResponse.json();
        return detail.data || post;
      } catch { return post; }
    }));
    return details.filter((post) => post?.slug);
  } catch (error) {
    console.warn(`[seo] Blog discovery skipped: ${error.message}`);
    return [];
  }
}

function metadataFor(path, post) {
  if (post) return {
    title: post.seo?.title || post.title,
    description: post.seo?.description || post.excerpt,
    image: post.featuredImage?.url || SITE.defaultImage,
    imageAlt: post.featuredImage?.alt || post.title,
    exactTitle: Boolean(post.seo?.title),
    keywords: [post.seo?.focusKeyword, ...(post.seo?.keywords || [])].filter(Boolean),
    type: 'article',
    schemas: [...pageSchemas(path, post.title), articleSchema({ title: post.title, description: post.seo?.description || post.excerpt, path, image: post.featuredImage?.url || SITE.defaultImage, datePublished: post.publishedAt || post.createdAt, dateModified: post.updatedAt, author: post.author })],
    article: { datePublished: post.publishedAt || post.createdAt, dateModified: post.updatedAt }
  };
  const configured = getMetadata(path) || {};
  return { ...configured, schemas: pageSchemas(path, configured.title) };
}

function headFor(path, metadata) {
  const resolvedTitle = metadata.title || 'Digital Growth Agency';
  const hasCompleteTitle = metadata.exactTitle || resolvedTitle.includes(SITE.name);
  const pageTitle = path === '/' ? SITE.defaultTitle : hasCompleteTitle ? resolvedTitle : `${resolvedTitle} | ${SITE.name}`;
  const description = metadata.description || SITE.defaultDescription;
  const canonicalAddress = canonical(path);
  const image = absolute(metadata.image || SITE.defaultImage);
  const robots = metadata.noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large';
  const schema = safeJson((metadata.schemas || []).filter(Boolean));
  return [
    path === '/' ? '<link rel="preload" href="/images/miami-hero.webp" as="image" fetchpriority="high">' : '',
    `<title>${escapeHtml(pageTitle)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}">`,
    metadata.keywords?.length ? `<meta name="keywords" content="${escapeHtml(metadata.keywords.join(', '))}">` : '',
    `<meta name="robots" content="${robots}">`,
    `<meta name="googlebot" content="${robots}">`,
    `<meta name="author" content="${SITE.name}">`,
    googleVerification ? `<meta name="google-site-verification" content="${escapeHtml(googleVerification)}">` : '',
    bingVerification ? `<meta name="msvalidate.01" content="${escapeHtml(bingVerification)}">` : '',
    `<meta property="og:site_name" content="${SITE.name}">`,
    `<meta property="og:locale" content="${SITE.locale}">`,
    `<meta property="og:type" content="${metadata.type || 'website'}">`,
    `<meta property="og:title" content="${escapeHtml(pageTitle)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:url" content="${canonicalAddress}">`,
    `<meta property="og:image" content="${escapeHtml(image)}">`,
    `<meta property="og:image:alt" content="${escapeHtml(metadata.imageAlt || SITE.defaultImageAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(pageTitle)}">`,
    `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(image)}">`,
    `<link rel="canonical" href="${canonicalAddress}">`,
    metadata.article?.datePublished ? `<meta property="article:published_time" content="${escapeHtml(metadata.article.datePublished)}">` : '',
    metadata.article?.dateModified ? `<meta property="article:modified_time" content="${escapeHtml(metadata.article.dateModified)}">` : '',
    schema !== '[]' ? `<script type="application/ld+json" data-generationsfix-schema>${schema}</script>` : ''
  ].filter(Boolean).join('\n    ');
}

function replaceSeoHead(html, head) {
  return html
    .replace(/\s*<title>[\s\S]*?<\/title>/i, '')
    .replace(/\s*<meta\s+(?:name|property)="(?:description|keywords|robots|googlebot|author|og:[^"]+|twitter:[^"]+|article:[^"]+)"[^>]*>/gi, '')
    .replace(/\s*<link\s+rel="canonical"[^>]*>/gi, '')
    .replace(/\s*<script[^>]*data-generationsfix-schema[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace('</head>', () => `    ${head}\n  </head>`);
}

async function writePage(path, initialData = {}, post = null) {
  const metadata = metadataFor(path, post);
  const body = render(path, initialData);
  const initialScript = `<script>window.__INITIAL_DATA__=${safeJson({ path, ...initialData })}</script>`;
  let html = replaceSeoHead(template, headFor(path, metadata));
  html = html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>${initialScript}`);
  const output = path === '/' ? join(distDir, 'index.html') : join(distDir, path.slice(1), 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html);
}

const posts = await getPublishedPosts();
const servicePaths = Object.keys(serviceMetadata).map((slug) => `/services/${slug}`);
for (const path of [...staticPrerenderPaths, ...servicePaths]) {
  await writePage(path, path === '/blog' ? { posts } : {});
}
for (const post of posts) await writePage(`/blog/${post.slug}`, { post }, post);

const sitemapEntries = [
  ...indexablePaths.map((path) => ({ path })),
  ...servicePaths.map((path) => ({ path })),
  ...posts.map((post) => ({ path: `/blog/${post.slug}`, lastmod: post.updatedAt || post.publishedAt }))
];
const urlset = sitemapEntries.map(({ path, lastmod }) => `  <url>\n    <loc>${canonical(path)}</loc>${lastmod ? `\n    <lastmod>${new Date(lastmod).toISOString()}</lastmod>` : ''}\n  </url>`).join('\n');
await writeFile(join(distDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlset}\n</urlset>\n`);
await writeFile(join(distDir, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin/\n\nSitemap: ${origin}/sitemap.xml\n`);

const notFoundBody = render('/404');
let notFoundHtml = replaceSeoHead(template, headFor('/404', { title: 'Page not found', description: 'The requested page could not be found.', noIndex: true, schemas: [] }));
notFoundHtml = notFoundHtml.replace('<div id="root"></div>', () => `<div id="root">${notFoundBody}</div><script>window.__INITIAL_DATA__={"path":"/404"}</script>`);
await writeFile(join(distDir, '404.html'), notFoundHtml);
await rm(join(clientRoot, '.seo-ssr'), { recursive: true, force: true });
console.log(`[seo] Prerendered ${staticPrerenderPaths.length + servicePaths.length + posts.length} routes and generated ${sitemapEntries.length} sitemap URLs.`);
