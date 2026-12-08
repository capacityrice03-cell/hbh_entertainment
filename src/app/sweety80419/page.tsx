// 主持人履歷頁：曾甜。2026-12-08 深夜 Rice：「確定A，B留著」「A公開」→ 進選單、進 sitemap、開放搜尋引擎收錄。
// 要收回公開：加回 metadata 的 robots: { index: false }、site.ts 的 NAV 和 sitemap.ts 那一行註解掉。
// 還會邊公開邊修（Rice：「慢慢修改，聯絡方式最後處理」）。
// 這個網址（/sweety80419/）是正式網址；B 版（/hosts/tseng-tian-b/）是另一種設計，Rice 說留著，維持不收錄、不在選單，這頁不放連到 B 版的連結。
// Rice 2026-12-08：這頁先乾淨呈現曾甜本人，不放好不好娛樂的 Logo、公司名、公司色，所以不用官網共用的頁首、聯絡區、頁尾；
// 標題和分享卡片也不帶公司名（官網之後做一個區塊連結過來）。
// 文字還是草稿，放在 src/constants/hostTsengTian.ts。已做：過往主持經歷（History，資料在 hostTsengTianHistory.ts）。
// 一句定位（Rice 2026-12-09 選 B）放在數字下面、跟傳說對決那三行同一塊（Stats，Rice：「整合就好，放在6年20+底下」）；
// 三段介紹（Rice 選版本1）在邀約按鈕下面（Intro）。
// 還沒做：擅長類型、常見問題；2020–2024 橫式照片帶（EraBand）等 Rice 補照片才會出現。
import type { Metadata } from "next";
import Closing, { Colophon } from "@/components/host-resume/Closing";
import EraBand from "@/components/host-resume/EraBand";
import Hero from "@/components/host-resume/Hero";
import History from "@/components/host-resume/History";
import Intro from "@/components/host-resume/Intro";
import Stats from "@/components/host-resume/Stats";
import Timeline from "@/components/host-resume/Timeline";
import { notoSansTC } from "@/components/host-resume/fonts";
import JsonLd from "@/components/seo/JsonLd";
import {
  HOST,
  HOST_ERA,
  HOST_ERA_CHEER,
  HOST_ERA_SHOW,
  HOST_INTRO,
  HOST_PATH,
  HOST_SAME_AS,
  HOST_TIMELINE,
} from "@/constants/hostTsengTian";
import { SITE_URL, breadcrumbLd } from "@/constants/site";

// 區塊涵蓋的年份：2020～2024。HOST_ERA.photos 有照片才用區塊取代這五年的逐年列表
const ERA_START = 2020;
const ERA_END = 2024;
const hasEra = HOST_ERA.photos.length > 0;
// 年份可能是區間（例：「2019–2026」），用開始那一年判斷排在區塊前面還是後面
const startYear = (year: string) => parseInt(year, 10);

const TITLE = `${HOST.name}｜主持人`; // 草稿
const DESCRIPTION = `${HOST.name}，${HOST.titles.join("、")}。`; // 草稿

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  applicationName: null, // 全站 layout 設的是公司名，這頁不要
  alternates: { canonical: HOST_PATH },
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
  "@id": `${SITE_URL}${HOST_PATH}#person`,
  name: HOST.name,
  description: HOST_INTRO.lead, // 跟頁面上數字下面那句定位同一句（Rice 2026-12-09 選的 B 版）
  // 只列她做過的（簡歷和頁面上都有對應的經歷）
  knowsAbout: ["電競賽事主持", "活動主持", "電視節目主持", "記者會主持", "尾牙主持"],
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

      <main id="main" className="flex-1">
        <Hero />
        <Stats />
        {/* 主持介紹三段（Rice 2026-12-09 選版本1）；位置接在數字區、社群圖、邀約按鈕下面。一句定位在 Stats 的數字下面 */}
        <Intro />
        <section aria-labelledby="career-title" className="overflow-x-clip bg-stage-ink py-16 md:py-28">
          {/* 給搜尋引擎和螢幕閱讀器的段落標題（畫面上不顯示）：時間軸每一筆是它底下的 H3 */}
          <h2 id="career-title" className="sr-only">
            主持資歷
          </h2>
          {hasEra ? (
            <>
              {/* 2020–2024 改成橫向照片區塊：時間軸分成前後兩段，中間夾這個區塊 */}
              <div className="mx-auto max-w-7xl px-5 lg:px-8">
                <Timeline entries={HOST_TIMELINE.filter((e) => startYear(e.year) > ERA_END)} />
              </div>
              <EraBand era={HOST_ERA} />
              {/* 寶島神很大也是一個橫向區塊；時間軸裡同一筆（年份一樣）就不再顯示 */}
              <EraBand era={HOST_ERA_SHOW} />
              {/* 啦啦隊：接在節目主持人（寶島神很大）下面（Rice 2026-12-09） */}
              <EraBand era={HOST_ERA_CHEER} />
              <div className="mx-auto max-w-7xl px-5 lg:px-8">
                <Timeline
                  entries={HOST_TIMELINE.filter((e) => startYear(e.year) < ERA_START && e.year !== HOST_ERA_SHOW.timelineYear)}
                />
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <Timeline entries={HOST_TIMELINE} />
            </div>
          )}
        </section>
        <History />
        <Closing />
      </main>

      <Colophon />
    </div>
  );
}
