/**
 * Build-time GitHub telemetry with honest fallbacks.
 *
 * Everything here runs during the static build only - no token, no network
 * call, and no fetch code ever reaches the client bundle. Every failure
 * degrades to labelled, authored data instead of failing the build:
 *
 * - `GITHUB_TOKEN` unlocks the full contribution calendar via the GraphQL
 *   API, including private contributions and commits. Without the token the
 *   build falls back to the bundled public-only snapshot in src/data/github.json.
 *   The UI labels which source is in use.
 * - Repo star counts and the public-repo count are fetched from the public
 *   REST API (authenticated if a token exists, anonymous otherwise) for both
 *   repo owners (`youngcoder45` and the `TheCodeVerseHub` org).
 * - A fresh result is cached in `node_modules/.cache/av-github.json` (which
 *   Netlify preserves between builds); a fetch failure falls back to a stale
 *   cache when one exists, otherwise callers render their authored values
 *   with a "curated" label.
 */
import { createHash } from 'node:crypto';
import { identity } from './profile';
import snapshot from '../data/github.json';

export type CalDay = { date: string; count: number; level: number };

export type ContributionCalendar = {
  total: number;
  /** Weeks in calendar order; each week is 7 days, Sunday first. */
  weeks: CalDay[][];
  start: string;
  end: string;
};

export type NewRepo = {
  date: string;
  name: string;
  stars: number;
  url?: string;
  description?: string;
  language?: string;
};

export type GitHubData = {
  fetchedAt: string;
  source: 'token' | 'public';
  publicRepos: number | null;
  /** Star counts keyed by `owner/repo`. */
  repoStars: Record<string, number>;
  calendar: ContributionCalendar | null;
  /** Where the calendar came from: a token-backed GraphQL fetch (includes
   * private contributions) or the bundled public-only snapshot. */
  calendarSource?: 'token' | 'snapshot';
  /** Short SHA-256 fingerprint of the token that produced this cache. Not the
   * token itself; lets a changed token bypass an old cache. */
  tokenHash?: string;
  /** Newest public repos, used for the small repo strip under the grid. */
  newRepos?: NewRepo[];
};

type SnapshotShape = {
  fetchedAt: string;
  profile?: { publicRepos?: number };
  totalContributions?: number;
  calendar?: ContributionCalendar | null;
  newRepos?: NewRepo[];
  repoStars?: Record<string, number>;
};

const BUNDLED = snapshot as unknown as SnapshotShape;

/** Local snapshot checked into src/data/github.json. Keeps the grid and repo
 * stars alive when a build has no token and no network. */
function bundledData(): GitHubData | null {
  if (!BUNDLED.calendar) return null;
  return {
    fetchedAt: BUNDLED.fetchedAt,
    source: 'public',
    publicRepos:
      typeof BUNDLED.profile?.publicRepos === 'number' ? BUNDLED.profile.publicRepos : null,
    repoStars: BUNDLED.repoStars ?? {},
    calendar: BUNDLED.calendar,
    calendarSource: 'snapshot',
    newRepos: BUNDLED.newRepos ?? [],
  };
}

/** Merge live data over the bundled snapshot, filling gaps only. */
function withBundled(data: GitHubData | null): GitHubData | null {
  const bundled = bundledData();
  if (!bundled) return data;
  if (!data) return bundled;
  const calendar = data.calendar ?? bundled.calendar;
  const calendarSource: 'token' | 'snapshot' = data.calendar
    ? (data.calendarSource ?? (data.source === 'token' ? 'token' : 'snapshot'))
    : 'snapshot';
  return {
    ...data,
    publicRepos: data.publicRepos ?? bundled.publicRepos,
    repoStars: { ...bundled.repoStars, ...data.repoStars },
    calendar,
    calendarSource,
    newRepos: data.newRepos?.length ? data.newRepos : bundled.newRepos,
  };
}

const OWNER = identity.handle; // 'youngcoder45'
const ORGS = ['TheCodeVerseHub'];
const TIMEOUT_MS = 10_000;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const CACHE_FILE = 'av-github.json';

/** `https://github.com/owner/repo(.git)?` → `owner/repo`, else null. */
export function repoFullName(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname !== 'github.com' && u.hostname !== 'www.github.com') return null;
    const parts = u.pathname.split('/').filter(Boolean);
    if (parts.length < 2) return null;
    return `${parts[0]}/${parts[1].replace(/\.git$/, '')}`;
  } catch {
    return null;
  }
}

/**
 * Resolve the star count for a repo with its honest origin: a live value
 * fetched at build time, or the authored count labelled "curated".
 */
export function resolveStars(
  repoStars: Record<string, number> | null | undefined,
  repoUrl: string,
  curated: number,
): { count: number; live: boolean } {
  const full = repoFullName(repoUrl);
  const live = full !== null && repoStars ? repoStars[full] : undefined;
  if (typeof live === 'number') return { count: live, live: true };
  return { count: curated, live: false };
}

/** Human-readable "13 Nov 2026" label for when data was fetched. */
export function fetchedOn(data: GitHubData | null): string | null {
  if (!data) return null;
  const d = new Date(data.fetchedAt);
  if (Number.isNaN(d.getTime())) return null;
  return `${d.getDate()} ${d.toLocaleString('en-GB', { month: 'short' })} ${d.getFullYear()}`;
}

function token(): string | null {
  const raw = (import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN ?? '') as string;
  const t = typeof raw === 'string' ? raw.trim() : '';
  return t.length > 0 ? t : null;
}

/** Non-reversible cache key for the configured token. */
function tokenFingerprint(value: string): string {
  return createHash('sha256').update(value).digest('hex').slice(0, 16);
}

async function ghFetch(url: string, authToken: string | null, init?: RequestInit): Promise<Response> {
  const headers: Record<string, string> = {
    accept: 'application/vnd.github+json',
    'user-agent': 'aditya-verma-portfolio (build script)',
  };
  if (authToken) headers.authorization = `Bearer ${authToken}`;
  return fetch(url, {
    ...init,
    headers: { ...headers, ...(init?.headers as Record<string, string> | undefined) },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
}

async function fetchRepoStars(authToken: string | null): Promise<Record<string, number>> {
  const map: Record<string, number> = {};
  const owners = [OWNER, ...ORGS];
  for (const owner of owners) {
    const res = await ghFetch(
      `https://api.github.com/users/${owner}/repos?per_page=100&sort=pushed`,
      authToken,
    );
    if (!res.ok) throw new Error(`repos for ${owner}: HTTP ${res.status}`);
    const list = (await res.json()) as Array<{ full_name?: string; stargazers_count?: number }>;
    if (!Array.isArray(list)) throw new Error(`repos for ${owner}: unexpected payload`);
    for (const r of list) {
      if (typeof r.full_name === 'string' && typeof r.stargazers_count === 'number') {
        map[r.full_name] = r.stargazers_count;
      }
    }
  }
  return map;
}

async function fetchPublicRepos(authToken: string | null): Promise<number | null> {
  const res = await ghFetch(`https://api.github.com/users/${OWNER}`, authToken);
  if (!res.ok) throw new Error(`user ${OWNER}: HTTP ${res.status}`);
  const body = (await res.json()) as { public_repos?: number };
  return typeof body.public_repos === 'number' ? body.public_repos : null;
}

const LEVELS: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchCalendar(authToken: string | null): Promise<ContributionCalendar | null> {
  if (!authToken) return null; // calendar needs GraphQL; no fragile public-page scraping
  const res = await ghFetch('https://api.github.com/graphql', authToken, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      query: `query($login: String!) {
        user(login: $login) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays { date contributionCount contributionLevel }
              }
            }
          }
        }
      }`,
      variables: { login: OWNER },
    }),
  });
  if (!res.ok) throw new Error(`calendar: HTTP ${res.status}`);
  const body = (await res.json()) as {
    data?: {
      user?: {
        contributionsCollection?: {
          contributionCalendar?: {
            totalContributions?: number;
            weeks?: Array<{
              contributionDays?: Array<{ date?: string; contributionCount?: number; contributionLevel?: string }>;
            }>;
          };
        };
      };
    };
    errors?: unknown;
  };
  const cal = body.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal?.weeks) throw new Error('calendar: missing data');
  const weeks: CalDay[][] = cal.weeks.map((w) =>
    (w.contributionDays ?? []).map((d) => ({
      date: typeof d.date === 'string' ? d.date : '',
      count: typeof d.contributionCount === 'number' ? d.contributionCount : 0,
      level: LEVELS[d.contributionLevel ?? 'NONE'] ?? 0,
    })),
  );
  const dates = weeks.flat().map((d) => d.date).filter(Boolean);
  return {
    total: typeof cal.totalContributions === 'number' ? cal.totalContributions : 0,
    weeks,
    start: dates[0] ?? '',
    end: dates[dates.length - 1] ?? '',
  };
}

async function cacheFile(): Promise<string | null> {
  try {
    const path = await import('node:path');
    return path.join(process.cwd(), 'node_modules', '.cache', CACHE_FILE);
  } catch {
    return null;
  }
}

async function readCache(): Promise<GitHubData | null> {
  try {
    const fs = await import('node:fs/promises');
    const file = await cacheFile();
    if (!file) return null;
    const raw = await fs.readFile(file, 'utf8');
    const data = JSON.parse(raw) as GitHubData;
    if (!data || typeof data.fetchedAt !== 'string') return null;
    return data;
  } catch {
    return null;
  }
}

async function writeCache(data: GitHubData): Promise<void> {
  try {
    const [fs, path] = await Promise.all([import('node:fs/promises'), import('node:path')]);
    const file = path.join(process.cwd(), 'node_modules', '.cache', CACHE_FILE);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(data));
  } catch {
    /* cache is best-effort */
  }
}

let memo: Promise<GitHubData | null> | null = null;

async function load(): Promise<GitHubData | null> {
  const cached = await readCache();
  const authToken = token();
  const tokenHash = authToken ? tokenFingerprint(authToken) : null;
  const cachedFresh = Boolean(cached && Date.now() - Date.parse(cached.fetchedAt) < CACHE_TTL_MS);
  // A tokenless build must never mask a later token build, and a changed
  // token must not reuse a cache made by the old token (for example a token
  // without access to private contributions). Only reuse a fresh cache when
  // there is still no token, or when that cache came from this same token.
  const usableCache =
    cachedFresh &&
    cached &&
    (!authToken ||
      (cached.source === 'token' &&
        Boolean(cached.calendar) &&
        cached.tokenHash === tokenHash));
  if (usableCache) return withBundled(cached);

  try {
    let calendar: ContributionCalendar | null = null;
    if (authToken) {
      try {
        calendar = await fetchCalendar(authToken);
      } catch (err) {
        console.warn(
          `[github] calendar fetch failed (${err instanceof Error ? err.message : String(err)}); using bundled snapshot`,
        );
      }
    }
    const [repoStars, publicRepos] = await Promise.all([
      fetchRepoStars(authToken),
      fetchPublicRepos(authToken),
    ]);
    const base: GitHubData = {
      fetchedAt: new Date().toISOString(),
      source: authToken ? 'token' : 'public',
      publicRepos,
      repoStars,
      calendar,
      calendarSource: calendar ? 'token' : 'snapshot',
      tokenHash: tokenHash ?? undefined,
      newRepos: bundledData()?.newRepos,
    };
    const data = withBundled(base) ?? base;
    await writeCache(data);
    console.log(
      `[github] fetched ${Object.keys(repoStars).length} repo star counts via ${authToken ? 'token' : 'anonymous'} API; calendar: ${
        data.calendarSource === 'token' ? `token (${data.calendar?.total ?? 0} contributions)` : 'public snapshot fallback'
      }`,
    );
    if (authToken && data.calendarSource !== 'token') {
      console.warn(
        '[github] token calendar missing; check that the token is valid and has access to your contributions',
      );
    }
    return data;
  } catch (err) {
    console.warn(
      `[github] fetch failed (${err instanceof Error ? err.message : String(err)}); using ${cached ? 'stale cache' : 'authored fallbacks'}`,
    );
    return withBundled(cached);
  }
}

/** Memoized build-time load. Never throws; returns null when nothing worked. */
export function loadGitHubData(): Promise<GitHubData | null> {
  if (!memo) memo = load();
  return memo;
}
