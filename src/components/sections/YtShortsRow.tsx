"use client";

import Image from "next/image";
import { useState } from "react";

// 首頁「AI自動化社群更新」IG 那排下面的 YouTube Shorts（帳號 2 @hbh_trip；Rice 2026-12-09：「在IG下方崁入帳號2的YT short」）。
// 一開始只放直式封面＋播放鈕，點了才把那一格換成 YouTube 播放器、直接在頁面上播（不先載入 4 個播放器，首頁才不會變慢）。
// 一次只播一支：點另一支，前一支變回封面。
// 影片清單由 scripts/fetch-yt.mjs 每天自動抓（src/constants/ytFeed.json），不要手改。

export type ShortItem = {
  id: string;
  title: string;
  permalink: string;
  image: string;
  /** 顯示用的日期，例如 2026/12/08（台灣時間） */
  dateText: string;
  dateIso: string;
};

export default function YtShortsRow({ items }: { items: ShortItem[] }) {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    // 手機、平板左右滑（播放器太窄會不好按，所以不擠成一排 4 格）；電腦一排 4 格，不滿 4 支時置中
    <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:justify-center lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
      {items.map((v) => (
        <li key={v.id} className="w-[60%] shrink-0 snap-start sm:w-[40%] md:w-[30%] lg:w-[calc((100%-3.75rem)/4)]">
          <div className="h-full overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5">
            <div className="relative aspect-[9/16] overflow-hidden bg-brand-navy">
              {playing === v.id ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0`}
                  title={v.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(v.id)}
                  aria-label={`播放影片：${v.title}`}
                  className="group absolute inset-0 block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-yellow"
                >
                  <Image
                    src={v.image}
                    alt={`YouTube Shorts：${v.title}`}
                    fill
                    sizes="(min-width: 1152px) 270px, (min-width: 1024px) 23vw, (min-width: 768px) 30vw, (min-width: 640px) 40vw, 60vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 ring-2 ring-white/80 transition-colors group-hover:bg-[#ff0000]"
                  >
                    <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-white">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>
              )}
            </div>
            <div className="p-3">
              <time dateTime={v.dateIso} className="text-[11px] text-muted md:text-xs">
                {v.dateText}
              </time>
              <h4 className="mt-1 line-clamp-2 text-sm leading-snug font-bold text-brand-navy">
                <a href={v.permalink} target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue">
                  {v.title}
                </a>
              </h4>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
