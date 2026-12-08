"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { EraPhoto } from "@/constants/hostTsengTian";

// 一排、左右無限循環的照片帶（做法抄自 ui/LoopingWall：整組重複 3 份，停在中間那份，
// 滑到接近兩端就悄悄往回跳「一份的寬度」，畫面一模一樣）。
// 跟 LoopingWall 不同的地方：不洗牌、照資料順序；一排；照片固定高度、寬度照比例；
// 3 份一開始就都在頁面裡（沒有洗牌，不用等瀏覽器端才補），所以預設位置（第 1 份開頭）和跳到中間那份看起來一樣，不會閃。
// 照片只有 1 張時不循環。

const HEIGHT = { base: 260, sm: 300, lg: 360 } as const;

export default function PhotoLoop({ photos, label }: { photos: readonly EraPhoto[]; label: string }) {
  const scroller = useRef<HTMLUListElement>(null);
  const setWidth = useRef(0);
  const loop = photos.length > 1;

  useEffect(() => {
    const el = scroller.current;
    if (!el || !loop) return;

    // 一份的寬度 = 第二份第一張的位置 − 第一份第一張的位置（包含照片間距）
    const measure = () => {
      const first = el.children[0] as HTMLElement | undefined;
      const second = el.children[photos.length] as HTMLElement | undefined;
      if (first && second) setWidth.current = second.offsetLeft - first.offsetLeft;
    };
    // 停在中間那份的開頭（第一張照片對齊左邊文字）
    const start = () => {
      measure();
      el.scrollLeft = setWidth.current;
    };
    let dragging = false;
    let startX = 0;
    let startScroll = 0;
    let moved = false;

    // 以畫面中心點的位置判斷（單位：一份寬度）。停下來時拉回中間那份；滑動途中只有快到盡頭才跳，避免打斷滑動
    const wrapWithin = (low: number, high: number) => {
      const w = setWidth.current;
      if (!w) return;
      const c = (el.scrollLeft + el.clientWidth / 2) / w;
      let shift = 0;
      if (c < low) shift = w;
      else if (c > high) shift = -w;
      if (!shift) return;
      el.scrollLeft += shift;
      if (dragging) startScroll += shift;
    };
    const wrap = () => wrapWithin(0.4, 2.6);
    const settle = () => {
      if (!dragging) wrapWithin(1, 2);
    };

    start();
    el.addEventListener("scroll", wrap, { passive: true });
    el.addEventListener("scrollend", settle);
    const ro = new ResizeObserver(() => {
      // 視窗大小改變時，維持在同樣的相對位置
      const old = setWidth.current;
      const ratio = old ? el.scrollLeft / old : 1;
      measure();
      if (old) el.scrollLeft = ratio * setWidth.current;
      else start();
    });
    ro.observe(el);
    // 照片載入完寬度才確定（有 width/height 的比例，通常一開始就對，這裡是保險）
    const onLoad = () => measure();
    el.addEventListener("load", onLoad, true);

    // 電腦版用滑鼠按住拖曳
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      el.scrollLeft = startScroll - dx;
      wrap();
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = "";
      settle();
    };
    const noDrag = (e: DragEvent) => e.preventDefault();
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    el.addEventListener("dragstart", noDrag);
    const stopClick = (e: MouseEvent) => {
      if (moved) e.preventDefault();
    };
    el.addEventListener("click", stopClick, true);

    return () => {
      el.removeEventListener("scroll", wrap);
      el.removeEventListener("scrollend", settle);
      ro.disconnect();
      el.removeEventListener("load", onLoad, true);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      el.removeEventListener("dragstart", noDrag);
      el.removeEventListener("click", stopClick, true);
    };
  }, [loop, photos.length]);

  // 從事件發生的元素往上找到整個區塊，再找裡面的捲動列（不在渲染時碰 ref）
  const step = useCallback((from: HTMLElement, dir: 1 | -1) => {
    const el = from.closest("[role=region]")?.querySelector<HTMLElement>("[data-photo-loop]");
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }, []);

  const copies = loop ? [0, 1, 2] : [1];

  return (
    <div className="relative" role="region" aria-roledescription="輪播" aria-label={label}>
      <ul
        ref={scroller}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            step(e.currentTarget, -1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            step(e.currentTarget, 1);
          }
        }}
        data-photo-loop
        className="flex cursor-grab items-start gap-3 overflow-x-auto overscroll-x-contain pl-5 select-none [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-stage-accent md:gap-4 lg:pl-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))] [&::-webkit-scrollbar]:hidden"
      >
        {copies.flatMap((c) =>
          photos.map((p) => {
            const r = p.w / p.h;
            const photo = (
              <div
                style={{ aspectRatio: `${p.w} / ${p.h}` }}
                className="relative h-[260px] overflow-hidden rounded-[22px] bg-stage-ink-2 sm:h-[300px] md:rounded-[28px] lg:h-[360px]"
              >
                <Image
                  src={p.src}
                  alt={c === 1 ? p.alt : ""}
                  fill
                  draggable={false}
                  sizes={`(min-width: 1024px) ${Math.round(r * HEIGHT.lg)}px, (min-width: 640px) ${Math.round(r * HEIGHT.sm)}px, ${Math.round(r * HEIGHT.base)}px`}
                  className="pointer-events-none object-cover"
                />
              </div>
            );
            // 照片下面的圖說：年月＋賽事名稱，再一句她貼文的原話。寬度跟著照片（w-0 min-w-full：圖說不會把這一格撐寬）
            const caption = (p.label || p.quote) && (
              <div className="mt-3 w-0 min-w-full px-1">
                {/* break-keep：小標只在空格和間隔點換行，不把人名、賽事名拆成兩行；真的放不下才硬斷 */}
                {/* whitespace-pre-line：小標裡的 \n 會換行 */}
                <p className="text-xs leading-snug break-keep whitespace-pre-line [overflow-wrap:anywhere] text-stage-cream/90 md:text-sm">
                  {p.date && <span className="mr-2 text-stage-mute tabular-nums">{p.date}</span>}
                  {p.label}
                </p>
                {p.quote && (
                  <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-stage-mute md:text-[13px]">「{p.quote}」</p>
                )}
              </div>
            );
            return (
              <li key={`${c}-${p.src}`} aria-hidden={c !== 1 || undefined} className="shrink-0">
                {p.href ? (
                  // 整格連到她的 IG 原貼文；重複的那兩份不給鍵盤停
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={c === 1 ? undefined : -1}
                    draggable={false}
                    className="block rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stage-accent md:rounded-[28px]"
                  >
                    {photo}
                    {caption}
                  </a>
                ) : (
                  <>
                    {photo}
                    {caption}
                  </>
                )}
              </li>
            );
          }),
        )}
      </ul>

      {/* 左右箭頭（平板以上顯示；手機用手指滑） */}
      {loop &&
        ([-1, 1] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={(e) => step(e.currentTarget, dir)}
            aria-label={dir === -1 ? "往左看更多照片" : "往右看更多照片"}
            className={`absolute top-[150px] hidden h-11 w-11 lg:top-[180px] -translate-y-1/2 items-center justify-center rounded-full bg-stage-cream/90 text-stage-ink transition-colors hover:bg-stage-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stage-accent sm:flex ${
              dir === -1 ? "left-3 lg:left-6" : "right-3 lg:right-6"
            }`}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
              <path d={dir === -1 ? "M12.5 4.5 7 10l5.5 5.5" : "M7.5 4.5 13 10l-5.5 5.5"} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ))}
    </div>
  );
}
