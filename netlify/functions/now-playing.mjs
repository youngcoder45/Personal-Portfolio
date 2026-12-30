export default async function nowPlaying(request) {
  if (request.method !== 'GET') {
    return new Response(null, { status: 405, headers: { Allow: 'GET' } });
  }

  const userId = Netlify.env.get('DISCORD_USER_ID')?.trim();
  if (!/^\d{17,20}$/.test(userId ?? '')) return new Response(null, { status: 204 });

  try {
    const response = await fetch(`https://api.lanyard.rest/v1/users/${userId}`, {
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return new Response(null, { status: 502 });

    const { success, data } = await response.json();
    if (!success || !Array.isArray(data?.activities)) return new Response(null, { status: 502 });

    const spotify = data.listening_to_spotify === true ? data.spotify : null;
    const activity = data.activities.find((item) => item?.type === 2 && typeof item.details === 'string');
    const source = spotify ? 'Spotify' : activity?.name;
    const title = spotify ? spotify.song : activity?.details;
    const artist = spotify ? spotify.artist : activity?.state;
    const track = typeof source === 'string' && source.trim() && typeof title === 'string' && title.trim()
      ? { source, title, artist: typeof artist === 'string' ? artist : '' }
      : null;

    return Response.json({ track }, {
      headers: { 'Netlify-CDN-Cache-Control': 'public, max-age=30, durable' },
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
