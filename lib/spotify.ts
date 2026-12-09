export interface SpotifyTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  albumArt: string | null;
  url: string | null;
  durationMs?: number;
  progressMs?: number;
  isPlaying?: boolean;
}

export interface SpotifyRecentTrack extends SpotifyTrack {
  playedAt: string;
}

export interface SpotifyPlaylist {
  id: string;
  name: string;
  trackCount: number | null;
  image: string | null;
  url: string | null;
  owner: string;
}

export interface SpotifySnapshot {
  configured: boolean;
  expired?: boolean;
  rateLimited?: boolean;
  retryAfterSeconds?: number;
  nowPlaying: SpotifyTrack | null;
  recentTracks: SpotifyRecentTrack[];
  topTracks: SpotifyTrack[];
  playlists: SpotifyPlaylist[];
  fetchedAt: string;
}

interface RawSpotifyImage {
  url?: string;
}

interface RawSpotifyArtist {
  name?: string;
}

interface RawSpotifyTrack {
  id?: string;
  type?: string;
  name?: string;
  duration_ms?: number;
  artists?: RawSpotifyArtist[];
  album?: {
    name?: string;
    images?: RawSpotifyImage[];
  };
  external_urls?: {
    spotify?: string;
  };
}

interface RawSpotifyContext {
  type?: string;
  uri?: string;
}

interface RawSpotifyPlaylist {
  id?: string;
  name?: string;
  public?: boolean | null;
  images?: RawSpotifyImage[];
  external_urls?: {
    spotify?: string;
  };
  owner?: {
    display_name?: string;
  };
  // Spotify renamed `tracks` -> `items` in the Feb 2026 Web API update.
  items?: { total?: number };
  tracks?: { total?: number };
}

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const API_BASE = "https://api.spotify.com/v1";
const FETCH_TIMEOUT_MS = 5000;

function parseRetryAfter(headerValue: string | null): number {
  if (!headerValue) return 60;
  const numeric = Number.parseInt(headerValue, 10);
  if (Number.isFinite(numeric) && numeric > 0) {
    return numeric;
  }
  const timestamp = Date.parse(headerValue);
  if (Number.isFinite(timestamp)) {
    return Math.max(1, Math.ceil((timestamp - Date.now()) / 1000));
  }
  return 60;
}

export const SPOTIFY_SCOPES = [
  "user-read-currently-playing",
  "user-read-playback-state",
  "user-read-recently-played",
  "user-top-read",
  "playlist-read-private",
].join(" ");

export function getSpotifyCredentials() {
  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim();
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET?.trim();
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN?.trim();
  return { clientId, clientSecret, refreshToken };
}

export function isSpotifyConfigured(): boolean {
  const { clientId, clientSecret, refreshToken } = getSpotifyCredentials();
  return Boolean(clientId && clientSecret && refreshToken);
}

function pickImage(images?: RawSpotifyImage[]): string | null {
  if (!images || images.length === 0) return null;
  return images[1]?.url ?? images[0]?.url ?? null;
}

function extractPlaylistId(context?: RawSpotifyContext | null): string | null {
  if (context?.type !== "playlist" || !context.uri) return null;
  const parts = context.uri.split(":");
  const idx = parts.indexOf("playlist");
  return idx !== -1 && parts[idx + 1] ? parts[idx + 1] : null;
}

function mapTrack(raw: RawSpotifyTrack): SpotifyTrack | null {
  if (!raw?.id || !raw?.name) return null;
  return {
    id: raw.id,
    title: raw.name,
    artist: raw.artists?.map((a) => a.name).filter(Boolean).join(", ") || "Unknown Artist",
    album: raw.album?.name ?? "",
    albumArt: pickImage(raw.album?.images),
    url: raw.external_urls?.spotify ?? null,
    durationMs: raw.duration_ms,
  };
}

async function getAccessToken(): Promise<
  | { ok: true; accessToken: string }
  | { ok: false; expired: boolean; rateLimited?: boolean; retryAfterSeconds?: number }
> {
  const { clientId, clientSecret, refreshToken } = getSpotifyCredentials();
  if (!clientId || !clientSecret || !refreshToken) {
    return { ok: false, expired: false };
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  let res: Response;
  try {
    res = await fetch(TOKEN_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
  } catch {
    return { ok: false, expired: false };
  }

  if (res.status === 429) {
    return {
      ok: false,
      expired: false,
      rateLimited: true,
      retryAfterSeconds: parseRetryAfter(res.headers.get("retry-after")),
    };
  }

  if (!res.ok) {
    let expired = false;
    try {
      const errBody = (await res.json()) as { error?: string };
      expired = errBody?.error === "invalid_grant";
    } catch {
      expired = false;
    }
    return { ok: false, expired };
  }

  const data = (await res.json()) as { access_token?: string };
  if (!data.access_token) {
    return { ok: false, expired: false };
  }

  return { ok: true, accessToken: data.access_token };
}

type SpotifyGetResult<T> =
  | { ok: true; data: T | null }
  | { ok: false; rateLimited: true; retryAfterSeconds: number };

async function spotifyGet<T>(path: string, accessToken: string): Promise<SpotifyGetResult<T>> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
  } catch {
    return { ok: true, data: null };
  }

  if (res.status === 429) {
    return {
      ok: false,
      rateLimited: true,
      retryAfterSeconds: parseRetryAfter(res.headers.get("retry-after")),
    };
  }

  if (res.status === 204 || !res.ok) {
    return { ok: true, data: null };
  }

  try {
    return { ok: true, data: (await res.json()) as T };
  } catch {
    return { ok: true, data: null };
  }
}

export async function getSpotifySnapshot(): Promise<SpotifySnapshot> {
  const fetchedAt = new Date().toISOString();

  if (!isSpotifyConfigured()) {
    return {
      configured: false,
      nowPlaying: null,
      recentTracks: [],
      topTracks: [],
      playlists: [],
      fetchedAt,
    };
  }

  const tokenResult = await getAccessToken();
  if (!tokenResult.ok) {
    return {
      configured: true,
      expired: tokenResult.expired,
      ...(tokenResult.rateLimited
        ? {
            rateLimited: true,
            retryAfterSeconds: tokenResult.retryAfterSeconds,
          }
        : {}),
      nowPlaying: null,
      recentTracks: [],
      topTracks: [],
      playlists: [],
      fetchedAt,
    };
  }

  const { accessToken } = tokenResult;

  const [currentlyRes, recentRes, topRes, playlistsRes] = await Promise.allSettled([
    spotifyGet<{
      is_playing?: boolean;
      progress_ms?: number;
      context?: RawSpotifyContext | null;
      item?: RawSpotifyTrack | null;
    }>("/me/player/currently-playing", accessToken),
    spotifyGet<{
      items?: Array<{
        track?: RawSpotifyTrack;
        played_at?: string;
        context?: RawSpotifyContext | null;
      }>;
    }>("/me/player/recently-played?limit=50", accessToken),
    spotifyGet<{
      items?: RawSpotifyTrack[];
    }>("/me/top/tracks?time_range=short_term&limit=4", accessToken),
    spotifyGet<{
      items?: Array<RawSpotifyPlaylist | null>;
    }>("/me/playlists?limit=50", accessToken),
  ]);

  let rateLimited = false;
  let retryAfterSeconds = 0;
  for (const res of [currentlyRes, recentRes, topRes, playlistsRes]) {
    if (res.status === "fulfilled" && !res.value.ok && res.value.rateLimited) {
      rateLimited = true;
      retryAfterSeconds = Math.max(retryAfterSeconds, res.value.retryAfterSeconds);
    }
  }

  const currentlyData =
    currentlyRes.status === "fulfilled" && currentlyRes.value.ok
      ? currentlyRes.value.data
      : null;
  const recentData =
    recentRes.status === "fulfilled" && recentRes.value.ok
      ? recentRes.value.data
      : null;
  const topData =
    topRes.status === "fulfilled" && topRes.value.ok
      ? topRes.value.data
      : null;
  const playlistsData =
    playlistsRes.status === "fulfilled" && playlistsRes.value.ok
      ? playlistsRes.value.data
      : null;

  let nowPlaying: SpotifyTrack | null = null;
  if (currentlyData?.item) {
    const raw = currentlyData.item;
    if (!raw.type || raw.type === "track") {
      const mapped = mapTrack(raw);
      if (mapped) {
        nowPlaying = {
          ...mapped,
          isPlaying: Boolean(currentlyData.is_playing),
          progressMs: currentlyData.progress_ms ?? 0,
        };
      }
    }
  }

  const recentTracks: SpotifyRecentTrack[] = [];
  const seenRecentIds = new Set<string>();
  if (recentData?.items) {
    for (const entry of recentData.items) {
      if (!entry.track) continue;
      const mapped = mapTrack(entry.track);
      if (!mapped || seenRecentIds.has(mapped.id)) continue;
      seenRecentIds.add(mapped.id);
      recentTracks.push({
        ...mapped,
        playedAt: entry.played_at ?? fetchedAt,
      });
      if (recentTracks.length >= 4) break;
    }
  }

  const topTracks: SpotifyTrack[] = [];
  if (topData?.items) {
    for (const raw of topData.items) {
      const mapped = mapTrack(raw);
      if (mapped) topTracks.push(mapped);
    }
  }

  const recentPlaylistIds: string[] = [];
  const seenPlaylistIds = new Set<string>();
  const currentPlaylistId = extractPlaylistId(currentlyData?.context);
  if (currentPlaylistId) {
    seenPlaylistIds.add(currentPlaylistId);
    recentPlaylistIds.push(currentPlaylistId);
  }
  if (recentData?.items) {
    for (const entry of recentData.items) {
      const playlistId = extractPlaylistId(entry.context);
      if (playlistId && !seenPlaylistIds.has(playlistId)) {
        seenPlaylistIds.add(playlistId);
        recentPlaylistIds.push(playlistId);
      }
    }
  }

  const publicPlaylists: SpotifyPlaylist[] = [];
  const publicPlaylistMap = new Map<string, SpotifyPlaylist>();
  if (playlistsData?.items) {
    for (const raw of playlistsData.items) {
      if (!raw?.id || !raw?.name || raw.public !== true) continue;
      const mapped: SpotifyPlaylist = {
        id: raw.id,
        name: raw.name,
        trackCount: raw.items?.total ?? raw.tracks?.total ?? null,
        image: pickImage(raw.images),
        url: raw.external_urls?.spotify ?? null,
        owner: raw.owner?.display_name ?? "",
      };
      publicPlaylists.push(mapped);
      publicPlaylistMap.set(mapped.id, mapped);
    }
  }

  const playlists: SpotifyPlaylist[] = [];
  const addedPlaylistIds = new Set<string>();
  for (const id of recentPlaylistIds) {
    const match = publicPlaylistMap.get(id);
    if (match) {
      playlists.push(match);
      addedPlaylistIds.add(id);
      if (playlists.length >= 4) break;
    }
  }
  if (playlists.length < 4) {
    for (const playlist of publicPlaylists) {
      if (addedPlaylistIds.has(playlist.id)) continue;
      playlists.push(playlist);
      if (playlists.length >= 4) break;
    }
  }

  return {
    configured: true,
    ...(rateLimited ? { rateLimited: true, retryAfterSeconds } : {}),
    nowPlaying,
    recentTracks,
    topTracks,
    playlists,
    fetchedAt,
  };
}
