import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { NextRequest } from 'next/server';
import { createSessionToken, getSessionSecret, verifySessionToken } from '../lib/auth-token';
import { csvCell, isPastHero, parseJsonArray } from '../lib/utils';
import { parseCaseBody } from '../lib/queries/work';
import { middleware } from '../middleware';

describe('auth token and middleware', () => {
  it('round-trips a valid admin session token', async () => {
    const token = await createSessionToken(7, 'admin@example.com');
    const session = await verifySessionToken(token);
    assert.deepEqual(session, { sub: '7', email: 'admin@example.com' });
  });

  it('rejects tampered or missing tokens', async () => {
    const token = await createSessionToken(1, 'admin@example.com');
    assert.equal(await verifySessionToken(`${token}tampered`), null);
    assert.equal(await verifySessionToken(undefined), null);
  });

  it('requires a >=32-char ADMIN_SESSION_SECRET in production', () => {
    const prevEnv = process.env.NODE_ENV;
    const prevSecret = process.env.ADMIN_SESSION_SECRET;
    try {
      (process.env as Record<string, string | undefined>).NODE_ENV = 'production';
      delete process.env.ADMIN_SESSION_SECRET;
      assert.throws(() => getSessionSecret(), /ADMIN_SESSION_SECRET must be set/);

      process.env.ADMIN_SESSION_SECRET = 'short-secret';
      assert.throws(() => getSessionSecret(), /at least 32 characters/);

      process.env.ADMIN_SESSION_SECRET = 'a'.repeat(32);
      assert.equal(getSessionSecret().byteLength, 32);
    } finally {
      (process.env as Record<string, string | undefined>).NODE_ENV = prevEnv;
      if (prevSecret === undefined) delete process.env.ADMIN_SESSION_SECRET;
      else process.env.ADMIN_SESSION_SECRET = prevSecret;
    }
  });

  it('redirects unauthenticated /admin requests and allows valid session cookies', async () => {
    const unauth = await middleware(new NextRequest('http://localhost:3000/admin/leads'));
    assert.equal(unauth.status, 307);
    assert.match(unauth.headers.get('location') ?? '', /\/admin\/login\?next=%2Fadmin%2Fleads/);

    const loginPage = await middleware(new NextRequest('http://localhost:3000/admin/login'));
    assert.equal(loginPage.status, 200);

    const token = await createSessionToken(1, 'admin@example.com');
    const authed = await middleware(
      new NextRequest('http://localhost:3000/admin/leads', {
        headers: { cookie: `cf_admin=${token}` },
      }),
    );
    assert.equal(authed.status, 200);
  });
});

describe('safe JSON & CSV helpers', () => {
  it('handles empty, invalid, and non-array JSON safely', () => {
    assert.deepEqual(parseJsonArray(''), []);
    assert.deepEqual(parseJsonArray('{"a":1}'), []);
    assert.deepEqual(parseJsonArray('{broken'), []);
    assert.deepEqual(parseJsonArray('["a","b"]'), ['a', 'b']);

    assert.deepEqual(parseCaseBody('{broken').results, []);
    assert.deepEqual(parseCaseBody('[]').results, []);
    assert.equal(parseCaseBody('{"timeline":"6 weeks"}').timeline, '6 weeks');
  });

  it('neutralizes CSV formula prefixes and escapes quotes', () => {
    assert.equal(csvCell('=CMD()'), `"'=CMD()"`);
    assert.equal(csvCell('+1+1'), `"'+1+1"`);
    assert.equal(csvCell('-1'), `"'-1"`);
    assert.equal(csvCell('@SUM(A1)'), `"'@SUM(A1)"`);
    assert.equal(csvCell('He said "hi"\nnext'), `"He said ""hi"" next"`);
  });

  it('keeps navbar transparent while inside hero and switches past hero bottom', () => {
    assert.equal(isPastHero(400, 300), false);
    assert.equal(isPastHero(63, 700), false);
    assert.equal(isPastHero(62, 700), true);
    assert.equal(isPastHero(-10, 900), true);
    assert.equal(isPastHero(null, 24), false);
    assert.equal(isPastHero(null, 25), true);
  });
});
