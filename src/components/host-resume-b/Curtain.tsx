"use client";

import { motion } from "motion/react";

/**
 * 幕布升起：照片捲到才從下往上一層層露出來（clip-path）。
 * 「減少動態效果」的使用者由 globals.css 的 [data-curtain] 規則直接顯示。
 */
export default function Curtain({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      data-curtain
      className={className}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
