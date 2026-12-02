import { isAdminSession } from '../../src/lib/server/admin-auth.js';
import { jsonResponse, type ServerEnv } from '../../src/lib/server/analytics.js';
import { fetchSearchConsoleReport, isSearchConsoleConfigured } from '../../src/lib/server/search-console.js';

export async function GET(request: Request): Promise<Response> {
  const env = process.env as ServerEnv;
  if (!env.ADMIN_AUTH_SECRET || !(await isAdminSession(request, env.ADMIN_AUTH_SECRET))) {
    return jsonResponse(401, { error: 'Accès admin requis.' });
  }
  if (!isSearchConsoleConfigured(env)) return jsonResponse(200, { configured: false });

  try {
    return jsonResponse(200, await fetchSearchConsoleReport(env));
  } catch (error) {
    console.error('CapMuscu: Search Console request failed.');
    return jsonResponse(502, {
      error: error instanceof Error ? error.message : 'Impossible de charger Search Console.',
    });
  }
}
