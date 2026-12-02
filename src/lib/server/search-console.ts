import { createSign } from 'node:crypto';

export interface SearchConsoleEnv {
  GSC_SERVICE_ACCOUNT_JSON?: string;
  GSC_SITE_URL?: string;
}

interface ServiceAccount {
  client_email: string;
  private_key: string;
}

interface ApiRow {
  keys?: string[];
  clicks?: number;
  impressions?: number;
  ctr?: number;
  position?: number;
}

export interface SearchConsoleRow {
  key: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface SearchConsoleReport {
  configured: true;
  siteUrl: string;
  startDate: string;
  endDate: string;
  totals: { clicks: number; impressions: number; ctr: number; position: number };
  daily: SearchConsoleRow[];
  queries: SearchConsoleRow[];
  pages: SearchConsoleRow[];
}

const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const base64url = (value: string | Buffer) => Buffer.from(value).toString('base64url');

export function isSearchConsoleConfigured(env: SearchConsoleEnv): boolean {
  return !!env.GSC_SERVICE_ACCOUNT_JSON && !!env.GSC_SITE_URL;
}

function parseServiceAccount(raw: string): ServiceAccount {
  const parsed = JSON.parse(raw) as Partial<ServiceAccount>;
  if (!parsed.client_email || !parsed.private_key) throw new Error('Compte de service Google invalide.');
  return { client_email: parsed.client_email, private_key: parsed.private_key.replace(/\\n/g, '\n') };
}

async function accessToken(account: ServiceAccount, fetcher: typeof fetch): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = base64url(JSON.stringify({
    iss: account.client_email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600,
  }));
  const signature = createSign('RSA-SHA256').update(`${header}.${claims}`).sign(account.private_key);
  const response = await fetcher(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${header}.${claims}.${base64url(signature)}`,
    }),
  });
  if (!response.ok) throw new Error('Authentification Google refusée.');
  const { access_token: token } = await response.json() as { access_token?: string };
  if (!token) throw new Error('Authentification Google refusée.');
  return token;
}

const toRow = (row: ApiRow): SearchConsoleRow => ({
  key: row.keys?.[0] ?? '',
  clicks: row.clicks ?? 0,
  impressions: row.impressions ?? 0,
  ctr: row.ctr ?? 0,
  position: row.position ?? 0,
});

export function summarize(daily: SearchConsoleRow[]): SearchConsoleReport['totals'] {
  const clicks = daily.reduce((sum, row) => sum + row.clicks, 0);
  const impressions = daily.reduce((sum, row) => sum + row.impressions, 0);
  const weightedPosition = daily.reduce((sum, row) => sum + row.position * row.impressions, 0);
  return {
    clicks,
    impressions,
    ctr: impressions ? clicks / impressions : 0,
    position: impressions ? weightedPosition / impressions : 0,
  };
}

const isoDay = (date: Date) => date.toISOString().slice(0, 10);

export async function fetchSearchConsoleReport(
  env: SearchConsoleEnv,
  days = 28,
  fetcher: typeof fetch = fetch,
  now = new Date(),
): Promise<SearchConsoleReport> {
  const account = parseServiceAccount(env.GSC_SERVICE_ACCOUNT_JSON!);
  const siteUrl = env.GSC_SITE_URL!;
  const token = await accessToken(account, fetcher);
  // Search Console publie ses données avec environ deux jours de retard.
  const end = new Date(now.getTime() - 2 * 86_400_000);
  const start = new Date(end.getTime() - (days - 1) * 86_400_000);
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`;
  const query = async (dimension: 'date' | 'query' | 'page', rowLimit: number) => {
    const response = await fetcher(endpoint, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ startDate: isoDay(start), endDate: isoDay(end), dimensions: [dimension], rowLimit }),
    });
    if (!response.ok) throw new Error('Search Console indisponible. Vérifiez que le compte de service est ajouté à la propriété.');
    const { rows = [] } = await response.json() as { rows?: ApiRow[] };
    return rows.map(toRow);
  };
  const [daily, queries, pages] = await Promise.all([query('date', days), query('query', 15), query('page', 15)]);
  return {
    configured: true,
    siteUrl,
    startDate: isoDay(start),
    endDate: isoDay(end),
    totals: summarize(daily),
    daily: daily.sort((a, b) => a.key.localeCompare(b.key)),
    queries,
    pages,
  };
}
