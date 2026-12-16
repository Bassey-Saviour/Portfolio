"use client";

import React, { useEffect, useRef, useState } from "react";
import { BookItem, CurrentlyItem, personalData } from "@/data/personal";
import type {
  SpotifyPlaylist,
  SpotifyRecentTrack,
  SpotifySnapshot,
  SpotifyTrack,
} from "@/lib/spotify";

type SpotifySubView = "now" | "recent" | "top" | "playlists";

function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  if (!Number.isFinite(diffMs) || diffMs < 0) return "";
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function getBookCoverCandidates(book: BookItem): string[] {
  const candidates: string[] = [];
  if (book.cover) {
    candidates.push(book.cover);
  }
  const cleanIsbn = book.isbn?.replace(/[^0-9Xx]/g, "");
  if (cleanIsbn) {
    candidates.push(
      `https://covers.openlibrary.org/b/isbn/${cleanIsbn}-M.jpg?default=false`
    );
  }
  return candidates;
}

function BookCover({ book }: { book: BookItem }) {
  const candidates = getBookCoverCandidates(book);
  const [failedIndex, setFailedIndex] = useState(0);
  const currentSrc = candidates[failedIndex];

  if (currentSrc) {
    return (
      <img
        src={currentSrc}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setFailedIndex((prev) => prev + 1)}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between bg-[#1F3A62] p-2.5 text-[#F1EFE8]"
    >
      <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#F1EFE8]/70">
        {book.genre || "Book"}
      </span>
      <span className="line-clamp-3 font-display text-xs font-bold leading-tight tracking-tight">
        {book.title}
      </span>
    </div>
  );
}

export default function CurrentlyWidget() {
  const items = personalData.currently?.items || [];
  const books = personalData.currently?.books || [];
  const [activeId, setActiveId] = useState(items[0]?.id || "listening");
  const [spotify, setSpotify] = useState<SpotifySnapshot | null>(null);
  const [isLoadingSpotify, setIsLoadingSpotify] = useState(true);
  const [spotifyView, setSpotifyView] = useState<SpotifySubView>("now");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const controller = new AbortController();
    let timerId: number | undefined;

    async function fetchSpotify() {
      let nextDelayMs: number | null = 60_000;

      try {
        const res = await fetch("/api/spotify", {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = (await res.json()) as SpotifySnapshot;
          if (!controller.signal.aborted) {
            setSpotify(data);
            if (!data.configured || data.expired) {
              nextDelayMs = null;
            } else if (data.rateLimited) {
              nextDelayMs = Math.max(30, data.retryAfterSeconds ?? 60) * 1000;
            }
          }
        }
      } catch {
        // Silently retain static fallback when offline or aborted.
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingSpotify(false);
        }
      }

      if (!controller.signal.aborted && nextDelayMs !== null) {
        timerId = window.setTimeout(fetchSpotify, nextDelayMs);
      }
    }

    fetchSpotify();
    return () => {
      controller.abort();
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, []);

  if (!items.length) return null;

  const fallbackListening = items.find((item) => item.id === "listening");
  const fallbackReading = items.find((item) => item.id === "reading");

  const primaryTrack: {
    title: string;
    subtitle: string;
    badge?: string;
    cover?: string | null;
    url?: string | null;
    kicker: string;
    isLivePlaying: boolean;
  } = (() => {
    if (spotify?.configured && spotify.nowPlaying) {
      return {
        title: spotify.nowPlaying.title,
        subtitle: spotify.nowPlaying.artist,
        badge: spotify.nowPlaying.album,
        cover: spotify.nowPlaying.albumArt,
        url: spotify.nowPlaying.url,
        kicker: spotify.nowPlaying.isPlaying
          ? "Now playing · Spotify"
          : "Paused · Spotify",
        isLivePlaying: Boolean(spotify.nowPlaying.isPlaying),
      };
    }

    if (spotify?.configured && spotify.recentTracks.length > 0) {
      const latest = spotify.recentTracks[0];
      return {
        title: latest.title,
        subtitle: latest.artist,
        badge: latest.album,
        cover: latest.albumArt,
        url: latest.url,
        kicker: `Last played · ${formatRelativeTime(latest.playedAt) || "Spotify"}`,
        isLivePlaying: false,
      };
    }

    return {
      title: fallbackListening?.title || "",
      subtitle: fallbackListening?.subtitle || "",
      badge: fallbackListening?.badge,
      cover: fallbackListening?.cover,
      url: fallbackListening?.url,
      kicker: "In rotation",
      isLivePlaying: true,
    };
  })();

  const availableSpotifyViews: Array<{ id: SpotifySubView; label: string }> = [
    { id: "now", label: "Now" },
    ...(spotify?.recentTracks?.length
      ? [{ id: "recent" as const, label: "Recent" }]
      : []),
    ...(spotify?.topTracks?.length
      ? [{ id: "top" as const, label: "Favorites" }]
      : []),
    ...(spotify?.playlists?.length
      ? [{ id: "playlists" as const, label: "Playlists" }]
      : []),
  ];

  const activeSpotifyView: SpotifySubView = availableSpotifyViews.some(
    (v) => v.id === spotifyView
  )
    ? spotifyView
    : "now";

  const readingBooks: BookItem[] =
    books.length > 0
      ? books
      : fallbackReading
      ? [
          {
            id: fallbackReading.id,
            title: fallbackReading.title,
            subtitle: fallbackReading.subtitle,
            author: fallbackReading.badge || "",
            status: "Reading",
            cover: fallbackReading.cover,
            url: fallbackReading.url,
            note: fallbackReading.details,
          },
        ]
      : [];

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % items.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = items.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const target = items[nextIndex];
    if (target) {
      setActiveId(target.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="currently" className="w-full min-h-50 my-12 sm:my-16">
      <div
        role="tablist"
        aria-label="Currently in rotation"
        className="mb-6 flex flex-nowrap items-center justify-center overflow-x-auto border-b border-[#171717]/15 gap-x-6 sm:gap-x-8"
      >
        {items.map((item, idx) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`currently-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`shrink-0 border-b-2 pb-3 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors duration-200 ${
                isSelected
                  ? "border-[#D92D27] text-[#171717]"
                  : "border-transparent text-[#66645D]/65 hover:text-[#171717]"
              }`}
            >
              {item.category}
            </button>
          );
        })}
      </div>

      {items.map((item: CurrentlyItem) => {
        const isActive = item.id === activeId;

        if (item.id === "listening") {
          return (
            <div
              key={item.id}
              id={`currently-panel-${item.id}`}
              role="tabpanel"
              aria-labelledby={`currently-tab-${item.id}`}
              hidden={!isActive}
            >
              {isActive && (
                <div className="animate-[softFadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both]">
                  {availableSpotifyViews.length > 1 && (
                    <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1">
                      {availableSpotifyViews.map((view) => {
                        const active = view.id === activeSpotifyView;
                        return (
                          <button
                            key={view.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSpotifyView(view.id)}
                            className={`font-mono text-[10px] font-normal uppercase tracking-[0.12em] transition-colors ${
                              active
                                ? "text-[#D92D27] underline decoration-[#D92D27] underline-offset-3 decoration-1"
                                : "text-[#66645D]/70 hover:text-[#171717]"
                            }`}
                          >
                            {view.label}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {activeSpotifyView === "now" && isLoadingSpotify && (
                    <div
                      aria-busy="true"
                      aria-label="Loading Spotify playback"
                      className="flex items-center gap-4 sm:gap-5"
                    >
                      <div className="relative aspect-square w-40 shrink-0 overflow-hidden rounded-sm bg-[#DEDAD0]/50 animate-pulse sm:w-40" />
                      <div className="min-w-0 flex-1 max-w-xs space-y-2.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#66645D]">
                          Syncing Spotify…
                        </p>
                        <div className="h-7 w-48 rounded-sm bg-[#DEDAD0]/80 animate-pulse sm:h-8 sm:w-56" />
                        <div className="h-4 w-32 rounded-sm bg-[#DEDAD0]/60 animate-pulse" />
                        <div className="h-3 w-24 rounded-sm bg-[#DEDAD0]/40 animate-pulse" />
                        <div className="pt-1">
                          <div className="h-3.5 w-28 rounded-sm bg-[#DEDAD0]/50 animate-pulse" />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeSpotifyView === "now" && !isLoadingSpotify && (
                    <div className="flex items-center gap-4 sm:gap-5">
                      <div className="relative aspect-square w-40 shrink-0 overflow-hidden rounded-sm bg-[#DEDAD0] sm:w-40">
                        {primaryTrack.cover && (
                          <img
                            src={primaryTrack.cover}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        )}
                        {primaryTrack.isLivePlaying && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-2 left-2 flex h-5.5 items-end gap-[2px] bg-[#171717]/15 px-1.5 py-1"
                          >
                            <i className="h-2 w-[2px] bg-[#F1EFE8] animate-[musicBar_0.8s_ease-in-out_infinite_alternate]" />
                            <i className="h-4 w-[2px] bg-[#F1EFE8] animate-[musicBar_1.1s_ease-in-out_infinite_alternate_0.2s]" />
                            <i className="h-3 w-[2px] bg-[#F1EFE8] animate-[musicBar_0.6s_ease-in-out_infinite_alternate_0.4s]" />
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D92D27]">
                          {primaryTrack.kicker}
                        </p>
                        <h3 className="mt-2 truncate font-display text-2xl font-bold leading-[1.05] tracking-tight text-[#171717] sm:text-3xl">
                          {primaryTrack.title}
                        </h3>
                        <p className="mt-0 truncate text-sm text-[#66645D]">
                          {primaryTrack.subtitle}
                        </p>
                        {primaryTrack.badge && (
                          <p className="mt-2 truncate font-mono text-[10px] uppercase tracking-[0.1em] text-[#171717]/65">
                            {primaryTrack.badge}
                          </p>
                        )}
                        {primaryTrack.url && (
                          <a
                            href={primaryTrack.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-block font-mono text-xs text-[#D92D27] transition-colors hover:text-[#171717]"
                            aria-label={`Open ${primaryTrack.title} on Spotify`}
                          >
                            Open in Spotify ↗
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {activeSpotifyView === "recent" && (
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {(spotify?.recentTracks || []).map(
                        (track: SpotifyRecentTrack) => (
                          <li
                            key={`${track.id}-${track.playedAt}`}
                            className="flex items-center gap-3 border-b border-[#171717]/10 pb-3"
                          >
                            <div className="h-12 w-12 shrink-0 overflow-hidden bg-[#DEDAD0]">
                              {track.albumArt && (
                                <img
                                  src={track.albumArt}
                                  alt=""
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover"
                                />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-display text-sm font-bold text-[#171717]">
                                {track.title}
                              </p>
                              <p className="truncate text-xs text-[#66645D]">
                                {track.artist}
                              </p>
                              <p className="mt-0.5 font-mono text-[10px] text-[#66645D]/75">
                                {formatRelativeTime(track.playedAt)}
                              </p>
                            </div>
                            {track.url && (
                              <a
                                href={track.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${track.title} on Spotify`}
                                className="shrink-0 font-mono text-xs text-[#D92D27] hover:text-[#171717]"
                              >
                                ↗
                              </a>
                            )}
                          </li>
                        )
                      )}
                    </ul>
                  )}

                  {activeSpotifyView === "top" && (
                    <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {(spotify?.topTracks || []).map(
                        (track: SpotifyTrack, idx: number) => (
                          <li
                            key={track.id}
                            className="flex items-center gap-3 border-b border-[#171717]/10 pb-3"
                          >
                            <span className="w-5 shrink-0 font-mono text-[11px] text-[#D92D27]">
                              0{idx + 1}
                            </span>
                            <div className="h-12 w-12 shrink-0 overflow-hidden bg-[#DEDAD0]">
                              {track.albumArt && (
                                <img
                                  src={track.albumArt}
                                  alt=""
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover"
                                />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-display text-sm font-bold text-[#171717]">
                                {track.title}
                              </p>
                              <p className="truncate text-xs text-[#66645D]">
                                {track.artist}
                              </p>
                            </div>
                            {track.url && (
                              <a
                                href={track.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${track.title} on Spotify`}
                                className="shrink-0 font-mono text-xs text-[#D92D27] hover:text-[#171717]"
                              >
                                ↗
                              </a>
                            )}
                          </li>
                        )
                      )}
                    </ol>
                  )}

                  {activeSpotifyView === "playlists" && (
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {(spotify?.playlists || []).map(
                        (playlist: SpotifyPlaylist) => (
                          <li
                            key={playlist.id}
                            className="flex items-center gap-3 border-b border-[#171717]/10 pb-3"
                          >
                            <div className="h-12 w-12 shrink-0 overflow-hidden bg-[#DEDAD0]">
                              {playlist.image && (
                                <img
                                  src={playlist.image}
                                  alt=""
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover"
                                />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-display text-sm font-bold text-[#171717]">
                                {playlist.name}
                              </p>
                              <p className="truncate font-mono text-[10px] uppercase tracking-[0.08em] text-[#66645D]">
                                {playlist.trackCount !== null
                                  ? `${playlist.trackCount} tracks`
                                  : "Playlist"}
                                {playlist.owner ? ` - ${playlist.owner}` : ""}
                              </p>
                            </div>
                            {playlist.url && (
                              <a
                                href={playlist.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${playlist.name} playlist on Spotify`}
                                className="shrink-0 font-mono text-xs text-[#D92D27] hover:text-[#171717]"
                              >
                                ↗
                              </a>
                            )}
                          </li>
                        )
                      )}
                    </ul>
                  )}
                </div>
              )}
            </div>
          );
        }

        if (item.id === "reading") {
          return (
            <div
              key={item.id}
              id={`currently-panel-${item.id}`}
              role="tabpanel"
              aria-labelledby={`currently-tab-${item.id}`}
              hidden={!isActive}
            >
              {isActive && (
                <div className="animate-[softFadeIn_0.4s_cubic-bezier(0.16,1,0.3,1)_both]">
                  <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                    {readingBooks.map((book) => (
                      <li
                        key={book.id}
                        className="flex items-start gap-4 border-b border-[#171717]/10 pb-5 md:border-b-0 md:pb-0"
                      >
                        <div className="aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-sm bg-[#DEDAD0] sm:w-25">
                          <BookCover
                            key={`${book.id}-${book.cover ?? ""}-${book.isbn ?? ""}`}
                            book={book}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px] uppercase tracking-[0.14em]">
                            {/* <span
                              className={
                                book.status === "Reading" ||
                                book.status === "Re-reading"
                                  ? "text-[#D92D27]"
                                  : "text-[#66645D]"
                              }
                            >
                              {book.status}
                            </span> */}
                            {typeof book.progress === "number" && (
                              <span className="text-[#66645D]">
                                · {book.progress}%
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1.5 font-display text-xl font-bold leading-[1.08] tracking-tight text-[#171717] sm:text-2xl">
                            {book.title}
                          </h3>
                          <p className="mt-1 text-sm text-[#171717]/80">
                            {book.author}
                          </p>
                          {(book.genre || book.year) && (
                            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#66645D]">
                              {[book.genre, book.year].filter(Boolean).join(" · ")}
                            </p>
                          )}
                          {book.note && (
                            <p className="mt-2 text-xs leading-relaxed text-[#66645D]">
                              {book.note}
                            </p>
                          )}
                          {book.url && (
                            <a
                              href={book.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open link for ${book.title}`}
                              className="mt-2 inline-block font-mono text-xs text-[#D92D27] transition-colors hover:text-[#171717]"
                            >
                              Open ↗
                            </a>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        }

        return (
          <div
            key={item.id}
            id={`currently-panel-${item.id}`}
            role="tabpanel"
            aria-labelledby={`currently-tab-${item.id}`}
            hidden={!isActive}
          >
            {isActive && (
              <div className="max-w-2xl animate-[softFadeIn_0.4s_cubic-bezier(0.16,1,0.3,1)_both]">
                {/* <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D92D27]">
                  {[item.category, item.badge].filter(Boolean).join(" · ")}
                </p> */}
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#66645D]">{item.subtitle}</p>
                {item.details && (
                  <p className="mt-2 text-xs leading-relaxed text-[#66645D]/85">
                    {item.details}
                  </p>
                )}
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open link for ${item.title}`}
                    className="mt-3 inline-block font-mono text-xs text-[#D92D27] transition-colors hover:text-[#171717]"
                  >
                    Github ↗
                  </a>
                )}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
