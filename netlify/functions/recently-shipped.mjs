const AUTHOR = 'youngcoder45';
const GITHUB_ITEM = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/(commit\/[a-f0-9]{40}|pull\/[1-9]\d*)$/;
const recentFirst = (a, b) => Date.parse(b.date) - Date.parse(a.date);

async function search(resource, qualifiers, sort, perPage) {
  const params = new URLSearchParams({
    q: `author:${AUTHOR} is:public ${qualifiers}`.trim(),
    sort, order: 'desc', per_page: String(perPage),
  });
  const response = await fetch(`https://api.github.com/search/${resource}?${params}`, {
    headers: { Accept: 'application/vnd.github+json' },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`GitHub ${resource}: HTTP ${response.status}`);
  const { items, incomplete_results } = await response.json();
  if (!Array.isArray(items)) throw new Error(`GitHub ${resource}: invalid result`);
  return { items, partial: incomplete_results === true };
}

function activity(href, title, date, kind) {
  const match = typeof href === 'string' && href.match(GITHUB_ITEM);
  const prefix = kind === 'Commit' ? 'commit/' : 'pull/';
  if (!match || !match[2].startsWith(prefix) || typeof title !== 'string' || !title.trim() ||
      typeof date !== 'string' || !Number.isFinite(Date.parse(date))) return null;
  return { href, title: title.trim(), date, kind, repo: match[1] };
}

export default async function recentlyShipped(request) {
  if (request.method !== 'GET') {
    return new Response(null, { status: 405, headers: { Allow: 'GET' } });
  }

  const [commits, pulls] = await Promise.allSettled([
    search('commits', '', 'author-date', 50),
    search('issues', 'is:pr', 'updated', 20),
  ]);
  if (commits.status === 'rejected' && pulls.status === 'rejected') {
    return new Response(null, { status: 503 });
  }

  const items = [];
  if (commits.status === 'fulfilled') {
    const byRepo = new Map();
    for (const commit of commits.value.items) {
      if (commit?.repository?.private !== false) continue;
      const message = commit.commit?.message;
      const summary = typeof message === 'string' ? message.split('\n', 1)[0] : '';
      const item = activity(commit.html_url, summary, commit.commit?.author?.date, 'Commit');
      if (!item) continue;
      const count = byRepo.get(item.repo) ?? 0;
      if (count >= 3) continue;
      byRepo.set(item.repo, count + 1);
      items.push(item);
      if (items.length === 8) break;
    }
  }
  if (pulls.status === 'fulfilled') {
    items.push(...pulls.value.items.flatMap((pull) => {
      if (!pull?.pull_request) return [];
      const mergedAt = pull.pull_request.merged_at;
      const item = activity(pull.html_url, pull.title, mergedAt || pull.created_at, mergedAt ? 'PR merged' : 'PR opened');
      return item ? [item] : [];
    }).sort(recentFirst).slice(0, 4));
  }
  const partial = [commits, pulls].some((result) => result.status === 'rejected' || result.value.partial);

  return Response.json({ items: items.sort(recentFirst), partial }, {
    headers: { 'Netlify-CDN-Cache-Control': `public, max-age=${partial ? 60 : 300}, stale-while-revalidate=600, durable` },
  });
}
