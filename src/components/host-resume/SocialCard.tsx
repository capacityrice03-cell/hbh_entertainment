"use client";

import Image from "next/image";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import type { HostSocialLayers } from "@/constants/hostTsengTian";

const SIZES = "(min-width: 1024px) 500px, (min-width: 640px) 50vw, 100vw";

/**
 * 社群設計圖，拆成三層疊起來：底、人物、數字和圖示。捲到這張圖時人物「彈入」，其他兩層不動。
 * 伺服器輸出的 HTML 是完整的圖（Google、沒開 JS 的人看到的就是成品）；瀏覽器載入後才把人物藏起來等進場。
 * 「減少動態效果」的使用者不做動畫。
 * 人物在圖的邊緣被裁切（IG 右邊和下面、FB 下面），所以只從被裁的那一邊進來、放大的基準點也釘在那一邊，
 * 動的過程才不會露出裁切的斷面。
 */
export default function SocialCard({ layers, delay = 0 }: { layers: HostSocialLayers; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const reduce = useReducedMotion();
  // 進度 0 → 1；彈簧會衝過 1 再回來，放大倍率跟著衝一下，就是「彈」的感覺
  const p = useMotionValue(1);
  const fromRight = layers.enter === "right";
  const shift = useTransform(p, (v) => `${Math.max(0, 1 - v) * (fromRight ? 34 : 30)}%`);
  const scale = useTransform(p, (v) => 0.84 + 0.16 * v);
  const opacity = useTransform(p, (v) => Math.min(1, Math.max(0, v * 4)));

  useEffect(() => {
    if (!reduce) p.set(0);
  }, [reduce, p]);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(p, 1, { type: "spring", stiffness: 190, damping: 13, mass: 0.9, delay });
    return () => controls.stop();
  }, [inView, reduce, delay, p]);

  return (
    <span ref={ref} className="relative block overflow-hidden rounded-[24px] md:rounded-[32px]">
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
    </span>
  );
}
