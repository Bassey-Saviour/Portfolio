import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { SPOTIFY_SCOPES } from "@/lib/spotify";

export const dynamic = "force-dynamic";

const DEFAULT_REDIRECT_URI = "http://127.0.0.1:3000/api/spotify/callback";

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV !== "development" || Boolean(process.env.VERCEL)) {
    return NextResponse.json({ error: "Not available outside development." }, { status: 404 });
  }

  const redirectUri = process.env.SPOTIFY_REDIRECT_URI?.trim() || DEFAULT_REDIRECT_URI;
  const targetOrigin = new URL(redirectUri).origin;
  if (
    request.nextUrl.hostname === "localhost" &&
    new URL(redirectUri).hostname === "127.0.0.1"
  ) {
    return NextResponse.redirect(`${targetOrigin}${request.nextUrl.pathname}`);
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim();
  if (!clientId) {
    return new NextResponse(
      `SPOTIFY_CLIENT_ID is not set in .env.local.\nAdd SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to my-portfolio/.env.local, restart dev server, and visit this URL again.`,
      { status: 400, headers: { "Content-Type": "text/plain; charset=utf-8" } }
    );
  }

  const state = crypto.randomBytes(16).toString("hex");

  const params = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    scope: SPOTIFY_SCOPES,
    redirect_uri: redirectUri,
    state,
    show_dialog: "true",
  });

  const response = NextResponse.redirect(
    `https://accounts.spotify.com/authorize?${params.toString()}`
  );
  response.cookies.set("spotify_oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });
  return response;
}
