// Canonical host: 301-redirect the bare apex to www so there is a single
// indexable host (no duplicate content). Path and query are preserved.
//
// The CMS admin (/admin) and its API (/api/cms) are kept on the apex, because
// Cloudflare Access is configured for that hostname; redirecting them would
// bypass the Access gate. Everything else (the public site) goes to www.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const p = url.pathname;
  const keepOnApex = p.startsWith('/admin') || p.startsWith('/api/cms');
  if (url.hostname === 'fehrensen-coaching.de' && !keepOnApex) {
    url.hostname = 'www.fehrensen-coaching.de';
    return Response.redirect(url.href, 301);
  }
  return context.next();
}
