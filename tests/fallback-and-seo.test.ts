import assert from 'node:assert/strict';
import { afterEach, describe, it, mock } from 'node:test';
import { isDbUnavailable, pool, withDbFallback } from '../lib/db';
import { getSettings } from '../lib/queries/site';
import { getServices } from '../lib/queries/services';
import { getCaseStudies } from '../lib/queries/work';
import { getPosts } from '../lib/queries/blog';
import robots from '../app/robots';
import sitemap from '../app/sitemap';

describe('DB offline fallback', () => {
  afterEach(() => {
    mock.restoreAll();
  });

  it('identifies connection errors including AggregateError and rethrows SQL errors', async () => {
    assert.equal(isDbUnavailable({ code: 'ECONNREFUSED' }), true);
    assert.equal(isDbUnavailable({ code: 'ER_BAD_DB_ERROR' }), true);
    assert.equal(isDbUnavailable({ errors: [{ code: 'ECONNREFUSED' }] }), true);
    assert.equal(isDbUnavailable({ code: 'ER_PARSE_ERROR' }), false);

    await assert.rejects(
      () =>
        withDbFallback(
          async () => {
            throw Object.assign(new Error('bad sql'), { code: 'ER_PARSE_ERROR' });
          },
          () => 'fallback',
        ),
      /bad sql/,
    );
  });

  it('serves canonical seed data for public queries when MySQL is unreachable', async () => {
    mock.method(pool, 'query', async () => {
      throw Object.assign(new Error('connect ECONNREFUSED'), { code: 'ECONNREFUSED' });
    });

    const [settings, services, cases, posts] = await Promise.all([
      getSettings(),
      getServices(),
      getCaseStudies(),
      getPosts(),
    ]);

    assert.equal(settings.site_name, 'SKORA');
    assert.equal(services.length, 9);
    assert.equal(cases.length, 6);
    assert.equal(posts.length, 4);
  });
});

describe('robots and sitemap', () => {
  afterEach(() => {
    mock.restoreAll();
  });

  it('blocks /admin and /api/ in robots.txt including AI user agents', () => {
    const config = robots();
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
    assert.ok(rules.some((r) => r.userAgent === '*' && Array.isArray(r.disallow) && r.disallow.includes('/admin')));
    assert.ok(rules.some((r) => r.userAgent === 'GPTBot'));
    assert.match(String(config.sitemap), /\/sitemap\.xml$/);
  });

  it('builds sitemap entries for static and dynamic routes even when DB is offline', async () => {
    mock.method(pool, 'query', async () => {
      throw Object.assign(new Error('connect ECONNREFUSED'), { code: 'ECONNREFUSED' });
    });

    const entries = await sitemap();
    const urls = entries.map((e) => e.url);
    assert.ok(urls.some((u) => u.endsWith('/services/website-design')));
    assert.ok(urls.some((u) => u.endsWith('/work/vidya-institute')));
    assert.ok(urls.some((u) => u.endsWith('/blog/what-a-website-costs-in-india')));
  });
});
