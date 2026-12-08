"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * 數字進入視窗才從 0 跳到定值。
 * 伺服器輸出的 HTML 直接就是定值（Google、沒開 JS 的人都看得到）；
 * 瀏覽器載入後才歸零再往上跳。「減少動態效果」的使用者維持定值不動。
 */
export default function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const value = useMotionValue(to);
  const shown = useTransform(value, (v) => Math.round(v));

  useEffect(() => {
    if (!reduce) value.set(0);
  }, [reduce, value]);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(value, to, { duration: 1.4, ease: "easeOut" });
    return () => controls.stop();
  }, [inView, reduce, to, value]);

  return (
    <span ref={ref} className={`relative inline-block tabular-nums ${className ?? ""}`}>
      {/* 看不見的定值，撐住寬度，數字跳動時旁邊的單位不會晃 */}
      <span className="invisible" aria-hidden="true">
        {to}
      </span>
      <motion.span className="absolute inset-0 text-left">{shown}</motion.span>
    </span>
  );
}
