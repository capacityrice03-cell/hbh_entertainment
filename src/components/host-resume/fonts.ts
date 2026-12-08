import { Noto_Sans_TC } from "next/font/google";

// 主持人履歷頁的中文大標字型（粗黑體）。
// 中文字型檔很大，所以不預載；瀏覽器只會下載頁面實際用到的那幾個字的切片。
export const notoSansTC = Noto_Sans_TC({
  weight: "700",
  display: "swap",
  preload: false,
  variable: "--font-noto-tc",
});
