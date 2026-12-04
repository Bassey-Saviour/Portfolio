import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const DEFAULT_REDIRECT_URI = "http://127.0.0.1:3000/api/spotify/callback";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV !== "development" || Boolean(process.env.VERCEL)) {
    return NextResponse.json({ error: "Not available outside development." }, { status: 404 });
  }

  const { searchParams } = request.nextUrl;
  const error = searchParams.get("error");
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const storedState = request.cookies.get("spotify_oauth_state")?.value;

  if (error) {
    return new NextResponse(`Spotify authorization failed: ${error}`, {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  if (!code || !state || !storedState || state !== storedState) {
    return new NextResponse("Invalid or missing OAuth state/code. Restart at /api/spotify/auth.", {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim();
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET?.trim();
  const redirectUri = process.env.SPOTIFY_REDIRECT_URI?.trim() || DEFAULT_REDIRECT_URI;

  if (!clientId || !clientSecret) {
    return new NextResponse("Missing SPOTIFY_CLIENT_ID or SPOTIFY_CLIENT_SECRET in .env.local.", {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  let tokenRes: Response;
  try {
    tokenRes = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    const response = new NextResponse("Timed out communicating with Spotify.", {
      status: 504,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
    response.cookies.delete("spotify_oauth_state");
    return response;
  }

  if (!tokenRes.ok) {
    const details = await tokenRes.text();
    return new NextResponse(`Token exchange failed (${tokenRes.status}): ${details}`, {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const tokenData = (await tokenRes.json()) as {
    refresh_token?: string;
    scope?: string;
  };

  const refreshToken = tokenData.refresh_token ?? "";
  const safeToken = escapeHtml(refreshToken);
  const safeScope = escapeHtml(tokenData.scope ?? "");

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Spotify Connected — Portfolio Setup</title>
  <style>
    body { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; background: #F1EFE8; color: #171717; margin: 0; padding: 2.5rem 1.5rem; }
    main { max-width: 680px; margin: 0 auto; border: 1px solid #C8C4B9; background: #E9E6DD; padding: 2rem; }
    h1 { font-family: system-ui, sans-serif; font-size: 1.5rem; margin: 0 0 0.75rem; }
    p { line-height: 1.5; font-size: 0.9rem; color: #44423D; }
    pre { background: #171717; color: #F1EFE8; padding: 1rem; overflow-x: auto; font-size: 0.85rem; user-select: all; }
    .tag { display: inline-block; font-size: 0.72rem; letter-spacing: 0.1em; text-transform: uppercase; color: #D92D27; margin-bottom: 0.5rem; }
  </style>
</head>
<body>
  <main>
    <div class="tag">Development Setup Only</div>
    <h1>Spotify Refresh Token Ready</h1>
    <p>Copy this line into <code>my-portfolio/.env.local</code> (and your deployment environment variables like Vercel), then restart your dev server:</p>
    <pre>SPOTIFY_REFRESH_TOKEN=${safeToken}</pre>
    <p>Granted scopes: <code>${safeScope}</code></p>
    <p><a href="/">Return to portfolio →</a></p>
  </main>
</body>
</html>`;

  const response = new NextResponse(html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
  response.cookies.delete("spotify_oauth_state");
  return response;
}
