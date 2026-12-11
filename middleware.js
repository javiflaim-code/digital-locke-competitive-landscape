// Basic-auth gate for the whole site (Vercel Routing Middleware).
// Set SITE_PASSWORD in the Vercel project's environment variables (any username works).
// Optionally set SITE_USER to also require a specific username. If SITE_PASSWORD is unset, the site stays locked.
export const config = { matcher: '/((?!_vercel).*)' };

export default function middleware(request) {
  const user = process.env.SITE_USER;
  const pass = process.env.SITE_PASSWORD;
  if (!pass) return new Response('Site password not configured.', { status: 503, headers: { 'Cache-Control': 'no-store' } });
  const header = request.headers.get('authorization') || '';
  if (header.startsWith('Basic ')) {
    try {
      const [u, ...rest] = atob(header.slice(6)).split(':');
      if ((!user || u === user) && rest.join(':') === pass) return;
    } catch (e) { /* fall through */ }
  }
  return new Response('Login required.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Digital Locke competitive landscape", charset="UTF-8"',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    },
  });
}
