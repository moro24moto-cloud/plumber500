export const SITE_DOMAIN = 'https://www.plumber-electrician-jubail.online';

export interface SeoPayload {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_DOMAIN}${cleanPath === '/' ? '/' : cleanPath.replace(/\/+$/, '')}`;
}

export function updatePageSeo(payload: SeoPayload): void {
  document.title = payload.title;
  const canonicalUrl = getCanonicalUrl(payload.canonicalPath);

  setMetaTag('name', 'description', payload.description);
  setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1');
  setMetaTag('property', 'og:title', payload.title);
  setMetaTag('property', 'og:description', payload.description);
  setMetaTag('property', 'og:type', payload.ogType || 'website');
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('name', 'twitter:card', 'summary');
  setMetaTag('name', 'twitter:title', payload.title);
  setMetaTag('name', 'twitter:description', payload.description);

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  const ldId = 'dynamic-page-ldjson';
  const existing = document.getElementById(ldId);
  if (existing) {
    existing.remove();
  }
  if (payload.jsonLd) {
    const script = document.createElement('script');
    script.id = ldId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(payload.jsonLd);
    document.head.appendChild(script);
  }
}

export function buildWhatsappUrl(whatsappNumber: string, message?: string): string {
  const digits = whatsappNumber.replace(/[^\d]/g, '') || '966502396169';
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildTelHref(internationalPhone: string): string {
  const clean = internationalPhone.replace(/[^\d+]/g, '') || '+966502396169';
  return `tel:${clean}`;
}
