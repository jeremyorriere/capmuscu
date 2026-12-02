import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { test } from 'vitest';
import { fetchSearchConsoleReport, isSearchConsoleConfigured, summarize } from '../src/lib/server/search-console.ts';

const { privateKey } = generateKeyPairSync('rsa', {
  modulusLength: 2048,
  privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  publicKeyEncoding: { type: 'spki', format: 'pem' },
});
const env = {
  GSC_SITE_URL: 'sc-domain:example.com',
  GSC_SERVICE_ACCOUNT_JSON: JSON.stringify({ client_email: 'bot@example.iam.gserviceaccount.com', private_key: privateKey }),
};

test('Search Console n\'est actif que si les deux variables existent', () => {
  assert.equal(isSearchConsoleConfigured({}), false);
  assert.equal(isSearchConsoleConfigured(env), true);
});

test('summarize pondère la position par les affichages', () => {
  const totals = summarize([
    { key: 'a', clicks: 1, impressions: 10, ctr: 0.1, position: 2 },
    { key: 'b', clicks: 3, impressions: 30, ctr: 0.1, position: 4 },
  ]);
  assert.equal(totals.clicks, 4);
  assert.equal(totals.ctr, 0.1);
  assert.equal(totals.position, 3.5);
});

test('fetchSearchConsoleReport échange le jeton puis interroge l\'API', async () => {
  const calls: string[] = [];
  const fetcher = (async (url: string, init?: RequestInit) => {
    calls.push(url);
    if (url.includes('oauth2')) return Response.json({ access_token: 'tok' });
    assert.equal((init?.headers as Record<string, string>).Authorization, 'Bearer tok');
    return Response.json({ rows: [{ keys: ['2025-01-02'], clicks: 2, impressions: 20, ctr: 0.1, position: 5 }] });
  }) as unknown as typeof fetch;
  const report = await fetchSearchConsoleReport(env, 28, fetcher, new Date('2025-01-10T00:00:00Z'));
  assert.equal(calls.length, 4);
  assert.ok(calls[1].includes(encodeURIComponent('sc-domain:example.com')));
  assert.equal(report.endDate, '2025-01-08');
  assert.equal(report.totals.clicks, 2);
});
