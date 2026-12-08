// 主持人履歷頁：曾甜。還在調整，Rice 2026-12-08：「等到都做好了再上線也不遲，最終是要全公開的」。
// 現在：不收錄（noindex）、不在選單、不在 sitemap，只有拿到網址的人看得到。
// 公開時要做：拿掉下面的 robots、site.ts 的 NAV 和 sitemap.ts 把註解的那一行加回來。
// 這個網址（/hosts/tseng-tian/）是正式網址；B 版（/hosts/tseng-tian-b/）是另一種設計，同一份文字。
// Rice 2026-12-08：這頁先乾淨呈現曾甜本人，不放好不好娛樂的 Logo、公司名、公司色，所以不用官網共用的頁首、聯絡區、頁尾；
// 標題和分享卡片也不帶公司名（官網之後做一個區塊連結過來）。
// 文字還是草稿，放在 src/constants/hostTsengTian.ts。還沒做：其他段落（企業與品牌活動、擅長類型、常見問題、完整經歷、影片）。
import type { Metadata } from "next";
import Link from "next/link";
import Closing, { Colophon } from "@/components/host-resume/Closing";
import Hero from "@/components/host-resume/Hero";
import Stats from "@/components/host-resume/Stats";
import Timeline from "@/components/host-resume/Timeline";
import { notoSansTC } from "@/components/host-resume/fonts";
import JsonLd from "@/components/seo/JsonLd";
import { HOST, HOST_PATH, HOST_SAME_AS, HOST_TIMELINE } from "@/constants/hostTsengTian";
import { SITE_URL, breadcrumbLd } from "@/constants/site";

const TITLE = `${HOST.name}｜主持人`; // 草稿
const DESCRIPTION = `${HOST.name}，${HOST.titles.join("、")}。`; // 草稿

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  applicationName: null, // 全站 layout 設的是公司名，這頁不要
  alternates: { canonical: HOST_PATH },
  robots: { index: false }, // 調整期間不給搜尋引擎收錄，公開時拿掉
  // 分享卡片：用她的主視覺照片，不用全站的公司 Logo 圖（所以不呼叫 shareMeta）
  openGraph: {
    type: "website",
    locale: "zh_TW",
    title: TITLE,
    description: DESCRIPTION,
    url: HOST_PATH,
    images: [{ url: HOST.photo.src, width: HOST.photo.w, height: HOST.photo.h, alt: HOST.photo.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [HOST.photo.src],
  },
};

// 讓搜尋引擎確定「這個曾甜」是誰：連到她本人的 IG、維基條目、Wikidata
const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: HOST.name,
  jobTitle: HOST.titles[0],
  url: `${SITE_URL}${HOST_PATH}`,
  image: `${SITE_URL}${HOST.photo.src}`,
  sameAs: HOST_SAME_AS,
};

export default function HostTsengTianPage() {
  return (
    <div className={`${notoSansTC.variable} relative flex flex-1 flex-col bg-stage-ink text-stage-cream`}>
      <JsonLd data={breadcrumbLd(`主持人 ${HOST.name}`, HOST_PATH)} />
      <JsonLd data={personLd} />
      {/* 沒有頁首：只有右上角一個預覽用的小連結，切換 A／B 版給 Rice 比較，上線前拿掉 */}
      <Link
        href="/hosts/tseng-tian-b/"
        className="absolute top-4 right-5 z-20 text-xs tracking-wider text-stage-accent underline underline-offset-4 transition-colors hover:text-stage-cream lg:top-6 lg:right-8"
      >
        看 B 版
      </Link>

      <main id="main" className="flex-1">
        <Hero />
        <Stats />
        <section className="overflow-x-clip bg-stage-ink py-16 md:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Timeline entries={HOST_TIMELINE} />
          </div>
        </section>
        <Closing />
      </main>

      <Colophon />
    </div>
  );
}
