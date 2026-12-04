import { NextResponse } from "next/server";
import { getSpotifySnapshot } from "@/lib/spotify";

export const dynamic = "force-dynamic";

function getCacheControl(snapshot: {
  configured: boolean;
  expired?: boolean;
  rateLimited?: boolean;
  retryAfterSeconds?: number;
}): string {
  if (snapshot.rateLimited) {
    const cooldown = Math.max(30, Math.min(snapshot.retryAfterSeconds ?? 60, 3600));
    return `public, s-maxage=${cooldown}, stale-while-revalidate=${cooldown}`;
  }
  if (!snapshot.configured || snapshot.expired) {
    return "public, s-maxage=300, stale-while-revalidate=60";
  }
  return "public, s-maxage=20, stale-while-revalidate=40";
}

export async function GET() {
  try {
    const snapshot = await getSpotifySnapshot();
    return NextResponse.json(snapshot, {
      status: 200,
      headers: {
        "Cache-Control": getCacheControl(snapshot),
      },
    });
  } catch {
    return NextResponse.json(
      {
        configured: false,
        nowPlaying: null,
        recentTracks: [],
        topTracks: [],
        playlists: [],
        fetchedAt: new Date().toISOString(),
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=60",
        },
      }
    );
  }
}
