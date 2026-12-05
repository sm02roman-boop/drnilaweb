"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, Play, X } from "lucide-react";
import { getDictionary } from "@/data/dictionary";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import type { Locale, Video } from "@/types";

function embedSrc(video: Video, width: number): string {
  if (video.facebookId) {
    const href = encodeURIComponent(`https://www.facebook.com/reel/${video.facebookId}/`);
    return `https://www.facebook.com/plugins/video.php?href=${href}&show_text=false&autoplay=true&width=${width}`;
  }
  return `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`;
}

/** Largest size that shows the whole video on this screen, at the video's own shape. */
function frameFor(video: Video): { width: number; height: number } {
  const ratio = video.ratio ?? 16 / 9;
  const width = Math.round(Math.min(window.innerWidth - 32, 860, window.innerHeight * 0.74 * ratio));
  return { width, height: Math.round(width / ratio) };
}

function watchHref(video: Video): string {
  return video.facebookId ? `https://www.facebook.com/reel/${video.facebookId}/` : `https://www.youtube.com/watch?v=${video.youtubeId}`;
}

/**
 * Videos open in an overlay, so the grid never shifts. It sits in a portal so that no transformed ancestor can trap it. The provider loads only after a click, which keeps the page
 * fast and makes no third-party request until then. Closing removes the player, which stops the video.
 */
export function VideoGrid({ videos, locale }: { videos: Video[]; locale: Locale }) {
  const t = getDictionary(locale);
  const [active, setActive] = useState<Video | null>(null);
  const [frame, setFrame] = useState({ width: 0, height: 0 });
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useBodyScrollLock(active !== null);

  useEffect(() => {
    if (!active) return;
    closeButton.current?.focus();
    const trigger = opener.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [active]);

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <li key={video.id} className="panel card-link flex flex-col overflow-hidden rounded-2xl">
            <button
              type="button"
              onClick={(event) => {
                opener.current = event.currentTarget;
                setFrame(frameFor(video));
                setActive(video);
              }}
              aria-label={`${t.blog.playVideo}: ${video.title[locale]}`}
              className="group relative block aspect-video overflow-hidden bg-ink"
            >
              {video.thumbnail && (
                <>
                  {/* Covers come in several shapes. The blurred copy fills the sides so the whole cover stays visible. */}
                  <Image src={video.thumbnail} alt="" fill loading="lazy" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="scale-110 object-cover opacity-70 blur-xl" />
                  <Image src={video.thumbnail} alt="" fill loading="lazy" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-contain transition-transform duration-300 group-hover:scale-[1.03]" />
                </>
              )}
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-12 items-center justify-center rounded-full bg-white/90 text-accent shadow-float transition-transform duration-200 group-hover:scale-105">
                  <Play className="size-5" aria-hidden="true" />
                </span>
              </span>
            </button>
            <p className="flex-1 px-4 pt-3 font-semibold leading-snug text-ink">{video.title[locale]}</p>
            <a href={watchHref(video)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-1.5 px-4 py-2 text-sm font-medium text-accent underline-offset-4 hover:underline">
              <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
              {t.videos.watchOn}
            </a>
          </li>
        ))}
      </ul>

      {active &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={active.title[locale]}
            onClick={(event) => event.target === event.currentTarget && setActive(null)}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/80 p-4"
          >
            <div className="flex max-w-full flex-col gap-3" style={{ width: frame.width }}>
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold leading-snug text-white">{active.title[locale]}</p>
                <button ref={closeButton} type="button" onClick={() => setActive(null)} aria-label={t.videos.close} className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-ink shadow-soft">
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              <div className="relative overflow-hidden rounded-2xl bg-black" style={{ width: frame.width, height: frame.height }}>
                <p role="status" className="absolute inset-0 flex animate-pulse items-center justify-center text-sm text-white/80">
                  {t.system.loading}
                </p>
                <iframe
                  src={embedSrc(active, frame.width)}
                  title={active.title[locale]}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                  className="relative size-full border-0"
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
