import sanitizeHtml from 'sanitize-html';

const options = {
  allowedTags: ['p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'strong', 'em', 'a', 'blockquote', 'code', 'pre', 'hr'],
  allowedAttributes: { a: ['href', 'target', 'rel'] },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  transformTags: {
    a: (_tagName, attributes) => ({
      tagName: 'a',
      attribs: {
        ...attributes,
        ...(attributes.target === '_blank' ? { rel: 'noopener noreferrer' } : {})
      }
    })
  }
};

export function sanitizeBlogContent(value = '') {
  return sanitizeHtml(String(value), options).trim();
}

export function blogPlainText(value = '') {
  return sanitizeHtml(String(value), { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, ' ').trim();
}

export function readingMinutes(value = '') {
  const words = blogPlainText(value).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}
