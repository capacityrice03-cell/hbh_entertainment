import { Bodoni_Moda, Noto_Serif_TC } from "next/font/google";

// 主持人履歷頁 B 版（節目單）字型。
// 數字、英文：Bodoni Moda（高反差襯線，含斜體）。
// 中文大標：Noto Serif TC 只是「預覽用」。定稿後要換成昭源宋體（Chiron Sung HK）子集，見 設計方向.md 第 3 節。
// 中文字型檔很大，所以不預載；瀏覽器只會下載頁面實際用到的字的切片。
export const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-bodoni",
});

export const notoSerifTC = Noto_Serif_TC({
  weight: ["600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-noto-serif-tc",
});
