"use client";

import React, { useState } from "react";

const YOUTUBE_VIDEO_ID = "m0wd3DLCELo";

export default function EnglishTypingTutorialCard() {
  const [playingVideo, setPlayingVideo] = useState(false);

  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-lg">
      {playingVideo ? (
        <div className="relative aspect-video w-full bg-black">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
            title="Sarkari Selection English Typing Tutorial"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
          {/* Exact YouTube Cover Thumbnail */}
          <img
            src={`https://i.ytimg.com/vi_webp/${YOUTUBE_VIDEO_ID}/maxresdefault.webp`}
            onError={(e) => {
              e.currentTarget.src = `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`;
            }}
            alt="Sarkari Selection English Typing Tutorial"
            className="h-full w-full object-cover"
          />

          {/* Top Gradient Overlay Header */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/80 via-black/45 to-transparent px-4 py-3 text-white">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black text-blue-900 ring-2 ring-amber-400 shadow">
                SS
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-sm font-bold tracking-tight sm:text-base">
                  Sarkari Selection English Typing Tutorial
                </p>
                <p className="text-[11px] text-slate-200">Sarkari Selection</p>
              </div>
            </div>
          </div>

          {/* Center YouTube Play Button */}
          <button
            type="button"
            onClick={() => setPlayingVideo(true)}
            aria-label="Play Sarkari Selection English Typing Tutorial Video"
            className="group absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition"
          >
            <span className="flex h-14 w-20 items-center justify-center rounded-2xl bg-[#ff0000] text-white shadow-2xl transition-transform duration-200 group-hover:scale-110">
              <i className="fa-solid fa-play text-2xl ml-1"></i>
            </span>
          </button>

          {/* Bottom-right Watch on YouTube pill */}
          <a
            href={`https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-lg bg-black/75 px-3 py-1.5 text-xs font-bold text-white hover:bg-black transition"
          >
            <span>Watch on</span>
            <i className="fa-brands fa-youtube text-red-500 text-sm"></i>
            <span>YouTube</span>
          </a>
        </div>
      )}
    </div>
  );
}
