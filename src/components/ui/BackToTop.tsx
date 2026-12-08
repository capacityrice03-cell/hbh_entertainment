"use client";

import { usePathname } from "next/navigation";
import { scrollToY } from "@/components/providers/SmoothScrollProvider";

/**
 * 右下角的「TOP」回到最上面按鈕，一直都在、全站每一頁都有（Rice 2026-12-09：「我覺得TOP可以一直都存在，官網首頁也做一顆」
 * →「全站標配(都有)」）。放在 src/app/layout.tsx，所以新頁面不用另外加。
 * 起因：曾甜頁點「主持/活動 邀約洽詢」跳到最底、網址變成 …/#contact 之後「很難拉回最上面，重整也還是在底部」。
 * - 按了捲回最上面，同時把網址後面的 #錨點 拿掉，之後重新整理就不會又跳回去。
 * - 捲動交給全站的平滑捲動（scrollToY）；「減少動態效果」的使用者會直接跳到最上面。
 * - 配色看網址自己決定："brand" 公司深藍（一般頁面）；"stage" 暖棕黑＋橘色（曾甜的頁面）。提案簡報頁不放。
 * - z-40：在固定頁首（z-50）、照片燈箱（z-50 以上）的下面，燈箱打開時不會浮在照片上。
 */
const TONE = {
  brand:
    "bg-brand-navy text-white shadow-[0_8px_20px_-6px_rgba(31,58,110,0.55)] ring-1 ring-white/60 hover:bg-brand-blue focus-visible:outline-brand-navy",
  stage:
    "bg-stage-ink-2 text-stage-accent shadow-[0_8px_24px_-6px_rgba(0,0,0,0.7)] ring-1 ring-stage-cream/25 hover:bg-stage-accent hover:text-stage-ink focus-visible:outline-stage-accent",
} as const;

export default function BackToTop() {
  const pathname = usePathname() ?? "/";
  // 提案簡報頁右下角已經有自己的換頁按鈕（DeckNav），同一個位置不再放 TOP
  if (pathname.startsWith("/proposal/")) return null;
  // 曾甜的頁面是暖棕黑底，用那一頁的配色；其他頁都用公司深藍
  const tone: keyof typeof TONE = pathname.startsWith("/sweety80419") || pathname.startsWith("/hosts/") ? "stage" : "brand";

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
      className={`fixed right-4 bottom-5 z-40 flex h-14 w-14 print:hidden flex-col items-center justify-center rounded-full transition duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none md:right-8 md:bottom-8 ${TONE[tone]}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V6" />
        <path d="M6 11.5 12 5.5l6 6" />
      </svg>
      <span className="-mt-0.5 text-[10px] leading-none font-bold tracking-[0.12em]">TOP</span>
    </button>
  );
}
