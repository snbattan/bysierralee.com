// Build-time only. Never expose credentials or Meta responses in generated HTML.
const PROFILE = 'https://www.instagram.com/bysierralee/';
const LIMIT = 12;
const SNAPSHOT = [
  '/p/DgqPLh9kcPq/', '/p/Dgk37FAGGb9/', '/p/DggXhHNG8Z4/',
  '/reel/DgaaCCbCXlD/', '/reel/DgaZ4CwCOKB/', '/p/DgI2UTYklU3/',
  '/p/DfUzt7hmgma/', '/p/DfEFWsGFEEc/',
] as const; // Verified public permalinks from Metricool, newest first (Dec 14, 2026).

type Media = { permalink?: unknown; timestamp?: unknown };
type Feed = { posts: string[]; current: boolean; profile: string };

export function instagramPermalink(value: unknown) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    if (!['https://www.instagram.com', 'https://instagram.com'].includes(url.origin)) return null;
    const match = /^\/(p|reel|tv)\/([A-Za-z0-9_-]+)\/?$/.exec(url.pathname);
    return match ? `https://www.instagram.com/${match[1]}/${match[2]}/` : null;
  } catch {
    return null;
  }
}

export async function getInstagramFeed(config: { token?: string; version?: string } = {},
  request: typeof fetch = fetch): Promise<Feed> {
  const snapshot = { posts: SNAPSHOT.map(path => 'https://www.instagram.com' + path), current: false, profile: PROFILE };
  if (!config.token || !config.version || !/^v\d+\.\d+$/.test(config.version)) return snapshot;

  const endpoint = new URL(`https://graph.instagram.com/${config.version}/me/media`);
  endpoint.searchParams.set('fields', 'permalink,timestamp');
  endpoint.searchParams.set('limit', '24');
  try {
    const response = await request(endpoint, {
      headers: { Authorization: `Bearer ${config.token}` },
      redirect: 'error',
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return snapshot;
    const body = await response.json() as { data?: Media[] };
    if (!Array.isArray(body.data)) return snapshot;
    const rows = body.data.flatMap(row => {
      if (!row || typeof row.timestamp !== 'string') return [];
      const time = Date.parse(row.timestamp);
      const url = instagramPermalink(row.permalink);
      return url && Number.isFinite(time) ? [{ url, time }] : [];
    }).sort((a, b) => b.time - a.time);
    const posts = [...new Set(rows.map(row => row.url))].slice(0, LIMIT);
    return posts.length ? { posts, current: true, profile: PROFILE } : snapshot;
  } catch {
    return snapshot;
  }
}
