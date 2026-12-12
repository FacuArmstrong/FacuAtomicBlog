import type { APIRoute } from "astro";

export const prerender = false;

const CLIENT_ID = import.meta.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = import.meta.env.SPOTIFY_CLIENT_SECRET;
const REFRESH_TOKEN = import.meta.env.SPOTIFY_REFRESH_TOKEN;

async function getAccessToken() {
  const basic = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64");
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: REFRESH_TOKEN,
    }),
  });
  return res.json();
}

export const GET: APIRoute = async () => {
  try {
    const { access_token } = await getAccessToken();

    const [nowRes, recentRes] = await Promise.all([
      fetch("https://api.spotify.com/v1/me/player/currently-playing", {
        headers: { Authorization: `Bearer ${access_token}` },
      }),
      fetch("https://api.spotify.com/v1/me/player/recently-played?limit=2", {
        headers: { Authorization: `Bearer ${access_token}` },
      }),
    ]);

    const recentData = recentRes.ok ? await recentRes.json() : { items: [] };
    const recentTracks = recentData.items || [];

    let isPlaying = false;
    let current = null;
    let previous = null;

    if (nowRes.status === 200) {
      const nowData = await nowRes.json();
      if (nowData?.item) {
        isPlaying = nowData.is_playing;
        current = nowData.item;
        previous = recentTracks[0]?.track || null;
      }
    }

    if (!current && recentTracks.length > 0) {
      current = recentTracks[0].track;
      previous = recentTracks[1]?.track || null;
    }

    return new Response(
      JSON.stringify({
        isPlaying,
        current: current
          ? {
              name: current.name,
              artist: current.artists.map((a: any) => a.name).join(", "),
              album: current.album.name,
              cover: current.album.images?.[0]?.url || "",
              url: current.external_urls.spotify,
            }
          : null,
        previous: previous
          ? {
              name: previous.name,
              artist: previous.artists.map((a: any) => a.name).join(", "),
              url: previous.external_urls.spotify,
            }
          : null,
      }),
      {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (e) {
    return new Response(JSON.stringify({ error: "Spotify error" }), { status: 500 });
  }
};
