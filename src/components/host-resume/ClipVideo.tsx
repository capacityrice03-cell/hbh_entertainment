"use client";

import { useEffect, useRef } from "react";
import { optimizedSrc, withBase } from "@/lib/image-loader";

/**
 * 沒有聲音的精華片段：捲到畫面裡才開始載入、自動播放、重複播；捲走就暫停（省流量和電）。
 * 還沒播之前顯示封面圖。「減少動態效果」的使用者不自動播，改成顯示播放控制列讓人自己按。
 */
export default function ClipVideo({
  src,
  poster,
  w,
  h,
  label,
  className,
}: {
  src: string;
  poster: string;
  w: number;
  h: number;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.controls = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={withBase(src)}
      poster={optimizedSrc(poster, 1080)}
      width={w}
      height={h}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className={`block h-auto w-full bg-stage-ink ${className ?? ""}`}
    />
  );
}
