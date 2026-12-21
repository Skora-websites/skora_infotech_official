import assert from 'node:assert/strict';
import { afterEach, describe, it, mock } from 'node:test';
import { pool } from '../lib/db';
import { GET as healthGet } from '../app/api/health/route';
import { POST as leadsPost } from '../app/api/leads/route';

describe('API routes', () => {
  afterEach(() => {
    mock.restoreAll();
  });

  it('GET /api/health returns 200 when DB is up and 503 when DB is down', async () => {
    mock.method(pool, 'query', async () => [[{ ok: 1 }], []]);
    const okRes = await healthGet();
    assert.equal(okRes.status, 200);
    assert.deepEqual(await okRes.json(), { ok: true, db: 'up' });

    mock.method(pool, 'query', async () => {
      throw new Error('ECONNREFUSED');
    });
    const downRes = await healthGet();
    assert.equal(downRes.status, 503);
    assert.deepEqual(await downRes.json(), { ok: false, db: 'down' });
  });

  it('POST /api/leads rejects invalid JSON, non-objects, bad emails, and bad phones', async () => {
    const badJson = await leadsPost(new Request('http://localhost/api/leads', { method: 'POST', body: '{' }));
    assert.equal(badJson.status, 400);

    const arrayBody = await leadsPost(
      new Request('http://localhost/api/leads', { method: 'POST', body: '[]' }),
    );
    assert.equal(arrayBody.status, 400);

    const badEmail = await leadsPost(
      new Request('http://localhost/api/leads', {
        method: 'POST',
        body: JSON.stringify({ email: 'not-an-email' }),
      }),
    );
    assert.equal(badEmail.status, 400);

    const badPhone = await leadsPost(
      new Request('http://localhost/api/leads', {
        method: 'POST',
        body: JSON.stringify({ email: 'user@company.com', phone: '123' }),
      }),
    );
    assert.equal(badPhone.status, 400);
  });

  it('POST /api/leads enforces rate limit and inserts sanitized lead with hashed IP', async () => {
    mock.method(pool, 'query', async () => [[{ count: 5 }], []]);
    const limited = await leadsPost(
      new Request('http://localhost/api/leads', {
        method: 'POST',
        headers: { 'x-forwarded-for': '203.0.113.10' },
        body: JSON.stringify({ email: 'user@company.com' }),
      }),
    );
    assert.equal(limited.status, 429);

    const calls: { sql: string; params: unknown[] }[] = [];
    mock.method(pool, 'query', async (sql: string, params: unknown[]) => {
      calls.push({ sql, params });
      if (sql.includes('COUNT(*)')) return [[{ count: 0 }], []];
      return [{ insertId: 1 }, []];
    });

    const ok = await leadsPost(
      new Request('http://localhost/api/leads', {
        method: 'POST',
        headers: { 'x-forwarded-for': '203.0.113.10' },
        body: JSON.stringify({
          email: ' User@Company.COM ',
          name: 'Ada\nService: forged',
          service: 'website-design',
          phone: '+91 98765 43210',
          message: 'Need a site',
        }),
      }),
    );
    assert.equal(ok.status, 200);
    assert.deepEqual(await ok.json(), { ok: true });

    const insert = calls.find((c) => c.sql.includes('INSERT INTO leads'));
    assert.ok(insert);
    assert.equal(insert.params[0], 'user@company.com');
    assert.match(String(insert.params[2]), /^Name: Ada Service: forged\n/);
    assert.match(String(insert.params[4]), /^[a-f0-9]{64}$/);
  });
});
