import assert from 'node:assert/strict';
import { test } from 'node:test';
import nowPlaying from '../netlify/functions/now-playing.mjs';

test('only publishes music from the configured Discord presence', async (t) => {
  let userId;
  t.mock.method(globalThis, 'fetch', async (url) => {
    assert.equal(url, 'https://api.lanyard.rest/v1/users/123456789123456789');
    return Response.json({ success: true, data });
  });
  globalThis.Netlify = { env: { get: () => userId } };
  t.after(() => { delete globalThis.Netlify; });

  const request = new Request('https://example.com/.netlify/functions/now-playing');
  assert.equal((await nowPlaying(request)).status, 204);

  userId = '123456789123456789';
  const data = { activities: [{ type: 0, name: 'Editor', details: 'Private workspace' }] };
  assert.deepEqual(await (await nowPlaying(request)).json(), { track: null });

  data.activities.push({ type: 2, name: 'Amazon Music', details: 'Track', state: 'Artist' });
  const response = await nowPlaying(request);
  assert.match(response.headers.get('Netlify-CDN-Cache-Control'), /max-age=30/);
  assert.deepEqual(await response.json(), { track: { source: 'Amazon Music', title: 'Track', artist: 'Artist' } });

  data.listening_to_spotify = true;
  data.spotify = { song: 'Another track', artist: 'Another artist' };
  assert.equal((await (await nowPlaying(request)).json()).track.source, 'Spotify');

  data.activities = null;
  assert.equal((await nowPlaying(request)).status, 502);
});
