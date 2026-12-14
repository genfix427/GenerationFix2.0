import { useEffect, useMemo } from 'react';
import { SITE, absoluteImage, canonicalUrl, getMetadata, pageSchemas } from '../seo/config';

function setMeta(selector, attributes, content) {
  if (!content) return;
  let node = document.head.querySelector(selector);
  if (!node) { node = document.createElement('meta'); Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value)); document.head.appendChild(node); }
  node.setAttribute('content', content);
}
function setLink(rel, href) {
  let node = document.head.querySelector(`link[rel="${rel}"]`);
  if (!node) { node = document.createElement('link'); node.rel = rel; document.head.appendChild(node); }
  node.href = href;
}

export default function Seo({ title, description, keywords, exactTitle = false, path = '/', image, imageAlt, type = 'website', noIndex = false, schemas, article }) {
  const configured = getMetadata(path) || {};
  const resolvedTitle = configured.title || title;
  const hasCompleteTitle = exactTitle || configured.exactTitle || resolvedTitle?.includes(SITE.name);
  const fullTitle = path === '/' && !title ? SITE.defaultTitle : hasCompleteTitle ? resolvedTitle : `${resolvedTitle || 'Digital Growth Agency'} | ${SITE.name}`;
  const resolvedDescription = configured.description || description || SITE.defaultDescription;
  const resolvedKeywords = (configured.keywords || keywords || []).join(', ');
  const resolvedImage = absoluteImage(image || configured.image || SITE.defaultImage);
  const resolvedImageAlt = imageAlt || SITE.defaultImageAlt;
  const canonical = canonicalUrl(path);
  const shouldNoIndex = noIndex || configured.noIndex;
  const structuredData = useMemo(() => schemas || pageSchemas(path, resolvedTitle), [path, resolvedTitle, schemas]);
  const structuredDataJson = JSON.stringify(structuredData.filter(Boolean));

  useEffect(() => {
    document.title = fullTitle;
    setMeta('meta[name="description"]', { name: 'description' }, resolvedDescription);
    if (resolvedKeywords) setMeta('meta[name="keywords"]', { name: 'keywords' }, resolvedKeywords);
    else document.head.querySelector('meta[name="keywords"]')?.remove();
    setMeta('meta[name="author"]', { name: 'author' }, SITE.name);
    setMeta('meta[name="robots"]', { name: 'robots' }, shouldNoIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    setMeta('meta[name="googlebot"]', { name: 'googlebot' }, shouldNoIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    setMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, SITE.name);
    setMeta('meta[property="og:locale"]', { property: 'og:locale' }, SITE.locale);
    setMeta('meta[property="og:type"]', { property: 'og:type' }, type);
    setMeta('meta[property="og:title"]', { property: 'og:title' }, fullTitle);
    setMeta('meta[property="og:description"]', { property: 'og:description' }, resolvedDescription);
    setMeta('meta[property="og:url"]', { property: 'og:url' }, canonical);
    setMeta('meta[property="og:image"]', { property: 'og:image' }, resolvedImage);
    setMeta('meta[property="og:image:alt"]', { property: 'og:image:alt' }, resolvedImageAlt);
    setMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, fullTitle);
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, resolvedDescription);
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, resolvedImage);
    setMeta('meta[name="twitter:image:alt"]', { name: 'twitter:image:alt' }, resolvedImageAlt);
    setLink('canonical', canonical);
    if (article?.datePublished) setMeta('meta[property="article:published_time"]', { property: 'article:published_time' }, article.datePublished);
    if (article?.dateModified) setMeta('meta[property="article:modified_time"]', { property: 'article:modified_time' }, article.dateModified);
    let jsonLd = document.head.querySelector('script[data-generationsfix-schema]');
    if (!jsonLd) { jsonLd = document.createElement('script'); jsonLd.type = 'application/ld+json'; jsonLd.dataset.generationsfixSchema = 'true'; document.head.appendChild(jsonLd); }
    jsonLd.textContent = structuredDataJson;
    return () => document.head.querySelectorAll('meta[property^="article:"]').forEach((node) => node.remove());
  }, [article, canonical, fullTitle, resolvedDescription, resolvedImage, resolvedImageAlt, resolvedKeywords, shouldNoIndex, structuredDataJson, type]);
  return null;
}
