"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

const SPRING = { type: "spring", stiffness: 170, damping: 12, mass: 0.9 } as const;

/**
 * 首頁曾甜特區的人物：捲到這一區時從框裡「彈」出來（先縮在框下面，彈簧衝出框外再回到定位）。
 * 做法同曾甜頁的 SocialCard：伺服器輸出的 HTML 是完整畫面，瀏覽器載入後才把人物藏起來等進場；
 * 整塊離開畫面才藏回去，下次再彈。「減少動態效果」的使用者不做動畫。
 */
export default function HostFeaturePop({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const p = useMotionValue(1);
  const y = useTransform(p, (v) => `${Math.max(0, 1 - v) * 38}%`);
  const scale = useTransform(p, (v) => 0.82 + 0.18 * v);
  const opacity = useTransform(p, (v) => Math.min(1, Math.max(0, v * 4)));

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let shown = false;
    let controls: ReturnType<typeof animate> | undefined;
    p.set(0);
    // 觀察「整塊按鈕框」（人物的外層）：捲過畫面下緣往上 20% 才彈
    const frame = el.parentElement as HTMLElement;
    const enter = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || shown) return;
        shown = true;
        controls = animate(p, 1, SPRING);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    const leave = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) return;
      shown = false;
      controls?.stop();
      p.set(0);
    });
    enter.observe(frame);
    leave.observe(frame);
    return () => {
      enter.disconnect();
      leave.disconnect();
      controls?.stop();
    };
  }, [reduce, p]);

  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{ y, scale, opacity, transformOrigin: "50% 100%" }}
    >
      {children}
    </motion.span>
  );
}
