"use client";

import Image from "next/image";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import type { HostSocialLayers } from "@/constants/hostTsengTian";

const SIZES = "(min-width: 1024px) 500px, (min-width: 640px) 50vw, 100vw";
const SPRING = { type: "spring", stiffness: 190, damping: 13, mass: 0.9 } as const;

/**
 * 社群設計圖，拆成四層疊起來：底、人物、數字、平台圖示。捲到這張圖時人物「彈入」，
 * 圖示同時從人物的對面彈進來（Rice 2026-12-09：「把它們各自做成，和人物的對向彈入」），底和數字不動。
 * 每次捲進畫面都彈一次（Rice 2026-12-08：「滑過就會彈、不會只彈那一下」）；電腦上滑鼠移到圖上也會彈一下。
 * 伺服器輸出的 HTML 是完整的圖（Google、沒開 JS 的人看到的就是成品）；瀏覽器載入後才把人物藏起來等進場。
 * 「減少動態效果」的使用者不做動畫。
 * 人物在圖的邊緣被裁切（IG 右邊和下面、FB 下面），所以只從被裁的那一邊進來、放大的基準點也釘在那一邊，
 * 動的過程才不會露出裁切的斷面。
 */
export default function SocialCard({ layers, delay = 0 }: { layers: HostSocialLayers; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  // 進度 0 → 1；彈簧會衝過 1 再回來，放大倍率跟著衝一下，就是「彈」的感覺
  const p = useMotionValue(1);
  const fromRight = layers.enter === "right";
  const shift = useTransform(p, (v) => `${Math.max(0, 1 - v) * (fromRight ? 34 : 30)}%`);
  const scale = useTransform(p, (v) => 0.84 + 0.16 * v);
  const opacity = useTransform(p, (v) => Math.min(1, Math.max(0, v * 4)));
  // 圖示：跟人物同一個進度，方向相反（人物從右邊來、圖示就從左邊來；人物從下面來、圖示就從上面來）。
  // 圖示小，放大倍率的起伏給大一點（0.5 → 1，衝過頭時約 1.1），彈的感覺才看得出來
  const iconShift = useTransform(p, (v) => `${-Math.max(0, 1 - v) * (fromRight ? 30 : 34)}%`);
  const iconScale = useTransform(p, (v) => 0.5 + 0.5 * v);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let shown = false;
    let controls: ReturnType<typeof animate> | undefined;
    p.set(0);
    // 進場線在畫面下緣往上 25%：圖捲過這條線才彈
    const enter = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || shown) return;
        shown = true;
        controls = animate(p, 1, { ...SPRING, delay });
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    // 整張圖完全離開畫面才把人物藏回去，下次捲回來再彈；所以在進場線附近來回捲不會閃
    const leave = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) return;
      shown = false;
      controls?.stop();
      p.set(0);
    });
    enter.observe(el);
    leave.observe(el);
    return () => {
      enter.disconnect();
      leave.disconnect();
      controls?.stop();
    };
  }, [reduce, delay, p]);

  // 電腦上滑鼠移到圖上也彈一下（人物不消失，只是縮一點再彈回來）
  const bounce = () => {
    if (reduce || p.get() < 0.9) return;
    p.set(0.6);
    animate(p, 1, SPRING);
  };

  return (
    <span
      ref={ref}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") bounce();
      }}
      className="relative block overflow-hidden rounded-[24px] md:rounded-[32px]"
    >
      <Image
        src={layers.base}
        alt={layers.alt}
        width={layers.w}
        height={layers.h}
        sizes={SIZES}
        className="block h-auto w-full"
      />
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 block will-change-transform"
        style={{
          x: fromRight ? shift : 0,
          y: fromRight ? 0 : shift,
          scale,
          opacity,
          transformOrigin: layers.origin,
        }}
      >
        <Image src={layers.person} alt="" fill sizes={SIZES} />
      </motion.span>
      <Image src={layers.num} alt="" fill sizes={SIZES} aria-hidden="true" />
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 block will-change-transform"
        style={{
          x: fromRight ? iconShift : 0,
          y: fromRight ? 0 : iconShift,
          scale: iconScale,
          opacity,
          transformOrigin: layers.iconOrigin,
        }}
      >
        <Image src={layers.icon} alt="" fill sizes={SIZES} />
      </motion.span>
    </span>
  );
}
