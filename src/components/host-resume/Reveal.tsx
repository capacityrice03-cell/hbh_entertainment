"use client";

import { motion } from "motion/react";

/**
 * 捲到才淡入、輕輕上移一次。
 * 「減少動態效果」的使用者由 globals.css 的 [data-reveal] 規則直接顯示，不需要在這裡判斷（避免伺服器和瀏覽器輸出不一致）。
 */
export default function Reveal({
  children,
  className,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
