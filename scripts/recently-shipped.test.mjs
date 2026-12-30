import assert from 'node:assert/strict';
import { test } from 'node:test';
import recentlyShipped from '../netlify/functions/recently-shipped.mjs';

test('shows public commits from multiple repositories and labels authored PRs', async (t) => {
  const commits = [
    ...[1, 2, 3, 4].map((number) => commit('portfolio', number)),
    commit('another-project', 5),
    commit('private-project', 6, true),
  ];
  let requests = 0;
  let fail = false;
  t.mock.method(globalThis, 'fetch', async (href, options) => {
    const url = new URL(href);
    const query = url.searchParams.get('q');
    requests++;
    assert.match(query, /author:youngcoder45 is:public/);
    assert.equal(new Headers(options.headers).has('Authorization'), false);
    if (url.pathname.endsWith('/commits')) {
      return fail ? new Response(null, { status: 429 }) : Response.json({ items: commits });
    }
    assert.match(query, /is:pr/);
    return Response.json({ items: [{
      html_url: 'https://github.com/another-owner/repo/pull/42',
      title: 'Allow dark mode',
      created_at: '2026-11-21T00:00:00Z',
      pull_request: { merged_at: '2026-12-30T00:00:00Z' },
    }, {
      html_url: 'https://github.com/another-owner/repo/pull/43',
      title: 'Document theming',
      created_at: '2026-12-25T00:00:00Z',
      pull_request: { merged_at: null },
    }] });
  });
  const endpoint = 'https://portfolio.test/.netlify/functions/recently-shipped';
  assert.equal((await recentlyShipped(new Request(endpoint, { method: 'POST' }))).status, 405);
  assert.equal(requests, 0);

  const { items, partial } = await (await recentlyShipped(new Request(endpoint))).json();
  assert.equal(partial, false);
  assert.deepEqual(items.map(({ repo, kind }) => [repo, kind]), [
    ['another-owner/repo', 'PR merged'],
    ['another-owner/repo', 'PR opened'],
    ['youngcoder45/portfolio', 'Commit'],
    ['youngcoder45/portfolio', 'Commit'],
    ['youngcoder45/portfolio', 'Commit'],
    ['youngcoder45/another-project', 'Commit'],
  ]);
  assert.equal(items[2].title, 'Commit 1');

  fail = true;
  const fallback = await (await recentlyShipped(new Request(endpoint))).json();
  assert.equal(fallback.partial, true);
  assert.equal(fallback.items.length, 2);
});

function commit(repo, number, isPrivate = false) {
  return {
    repository: { private: isPrivate },
    html_url: `https://github.com/youngcoder45/${repo}/commit/${String(number).padStart(40, '0')}`,
    commit: {
      message: `Commit ${number}\nCommit body`,
      author: { date: `2026-12-2${4 - Math.min(number, 4)}T00:00:00Z` },
    },
  };
}
