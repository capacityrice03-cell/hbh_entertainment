"use client";

import { useEffect, useState } from "react";
import { scrollToY } from "@/components/providers/SmoothScrollProvider";

/**
 * 曾甜頁右下角的「TOP」回到最上面按鈕（Rice 2026-12-09：點「主持/活動 邀約洽詢」跳到最底、網址變成 …/#contact 之後
 * 「很難拉回最上面，重整也還是在底部」「有些網頁好像右下角會放的TOP向上的箭頭」）。
 * - 往下捲超過約一個畫面才出現，回到上面就收起來。
 * - 按了捲回最上面，同時把網址後面的 #contact 拿掉，之後重新整理就不會又跳到最底。
 * - 捲動交給全站的平滑捲動（scrollToY）；「減少動態效果」的使用者會直接跳到最上面。
 */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    scrollToY(0);
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="回到最上面"
      tabIndex={show ? 0 : -1}
      className={`fixed right-4 bottom-5 z-40 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-stage-ink-2 text-stage-accent shadow-[0_8px_24px_-6px_rgba(0,0,0,0.7)] ring-1 ring-stage-cream/25 transition duration-300 hover:-translate-y-1 hover:bg-stage-accent hover:text-stage-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stage-accent motion-reduce:transition-none md:right-8 md:bottom-8 ${
        show ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V6" />
        <path d="M6 11.5 12 5.5l6 6" />
      </svg>
      <span className="-mt-0.5 text-[10px] leading-none font-bold tracking-[0.12em]">TOP</span>
    </button>
  );
}
