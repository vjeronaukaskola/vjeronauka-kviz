// Infrastructure only: student authentication is not enabled yet.
function json(body, status = 200, extraHeaders = {}) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...extraHeaders }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/health') {
      if (request.method !== 'GET') return json({ error: 'method_not_allowed' }, 405, { Allow: 'GET' });
      try {
        // Read-only probe. Never creates tables or reads student records.
        const result = await env.DB.prepare('SELECT 1 AS connected').first();
        if (result?.connected !== 1) throw new Error('Database unavailable');
        return json({ status: 'ok', database: 'connected', authentication: 'not_configured' });
      } catch {
        return json({ status: 'unavailable', database: 'unavailable', authentication: 'not_configured' }, 503);
      }
    }
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return json({ error: 'not_found' }, 404);
    }
    return env.ASSETS.fetch(request);
  }
};
