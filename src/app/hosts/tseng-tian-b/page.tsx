// 主持人履歷頁：曾甜，B 版「節目單」（預覽版，還沒上線，和 A 版 /hosts/tseng-tian/ 並排比較用）。
// 上線前要做：選定 A 或 B 版後，拿掉另一版和右上角的「看 A 版」連結、拿掉下面的 robots noindex、
// sitemap.ts 加這一頁和 UPDATED 日期、加 JsonLd（Person＋breadcrumbLd）、中文大標字型換成昭源宋體子集。
// Rice 2026-12-08：這頁先乾淨呈現曾甜本人，不放好不好娛樂的 Logo、公司名、公司色，所以不用官網共用的頁首、聯絡區、頁尾；
// 標題和分享卡片也不帶公司名。
// 文字全部是草稿，放在 src/constants/hostTsengTian.ts（和 A 版共用）。
import type { Metadata } from "next";
import Link from "next/link";
import Closing, { Colophon } from "@/components/host-resume-b/Closing";
import Hero from "@/components/host-resume-b/Hero";
import PaperArch from "@/components/host-resume-b/PaperArch";
import Stats from "@/components/host-resume-b/Stats";
import Timeline from "@/components/host-resume-b/Timeline";
import { bodoni, notoSerifTC } from "@/components/host-resume-b/fonts";
import { HOST, HOST_TIMELINE } from "@/constants/hostTsengTian";

const TITLE = `${HOST.name}｜主持人`; // 草稿
const DESCRIPTION = `${HOST.name}，${HOST.titles.join("、")}。`; // 草稿
const PATH_B = "/hosts/tseng-tian-b/";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  applicationName: null, // 全站 layout 設的是公司名，這頁不要
  alternates: { canonical: PATH_B },
  robots: { index: false }, // 預覽階段不給搜尋引擎收錄，上線前拿掉
  // 分享卡片：用她的主視覺照片，不用全站的公司 Logo 圖（所以不呼叫 shareMeta）
  openGraph: {
    type: "website",
    locale: "zh_TW",
    title: TITLE,
    description: DESCRIPTION,
    url: PATH_B,
    images: [{ url: HOST.photo.src, width: HOST.photo.w, height: HOST.photo.h, alt: HOST.photo.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [HOST.photo.src],
  },
};

export default function HostTsengTianBPage() {
  return (
    <div className={`${bodoni.variable} ${notoSerifTC.variable} relative flex flex-1 flex-col bg-stage-ink text-stage-cream`}>
      {/* 沒有頁首：只有右上角一個預覽用的小連結，切換 A／B 版給 Rice 比較，上線前拿掉 */}
      <Link
        href="/hosts/tseng-tian/"
        className="absolute top-4 right-5 z-20 text-xs tracking-wider text-stage-accent underline underline-offset-4 transition-colors hover:text-stage-cream lg:top-6 lg:right-8"
      >
        看 A 版
      </Link>

      <main id="main" className="flex-1">
        <Hero />
        <Stats />
        <section className="overflow-x-clip bg-stage-ink pt-4 pb-24 md:pt-12 md:pb-44">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Timeline entries={HOST_TIMELINE} />
          </div>
        </section>
        <PaperArch />
        <Closing />
      </main>

      <Colophon />
    </div>
  );
}
