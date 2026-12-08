// 主持人履歷頁：曾甜。還在調整，Rice 2026-12-08：「等到都做好了再上線也不遲，最終是要全公開的」。
// 現在：不收錄（noindex）、不在選單、不在 sitemap，只有拿到網址的人看得到。
// 公開時要做：拿掉下面的 robots、site.ts 的 NAV 和 sitemap.ts 把註解的那一行加回來。
// 這個網址（/hosts/tseng-tian/）是正式網址；B 版（/hosts/tseng-tian-b/）是另一種設計，同一份文字。
// 文字還是草稿，放在 src/constants/hostTsengTian.ts。還沒做：其他段落（企業與品牌活動、擅長類型、常見問題、完整經歷、影片）。
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/host-resume/Hero";
import Stats from "@/components/host-resume/Stats";
import Timeline from "@/components/host-resume/Timeline";
import { notoSansTC } from "@/components/host-resume/fonts";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import Contact from "@/components/sections/Contact";
import { HOST, HOST_PATH, HOST_SAME_AS, HOST_TIMELINE } from "@/constants/hostTsengTian";
import { SITE, SITE_URL, breadcrumbLd, shareMeta } from "@/constants/site";

const TITLE = `${HOST.name}｜主持人｜${SITE.name}`; // 草稿

export const metadata: Metadata = {
  title: TITLE,
  description: `${HOST.name}，${HOST.titles.join("、")}。`, // 草稿
  alternates: { canonical: HOST_PATH },
  robots: { index: false }, // 調整期間不給搜尋引擎收錄，公開時拿掉
  ...shareMeta(TITLE, HOST_PATH),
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
    <div className={`${notoSansTC.variable} flex flex-1 flex-col bg-stage-ink text-stage-cream`}>
      <JsonLd data={breadcrumbLd(`主持人 ${HOST.name}`, HOST_PATH)} />
      <JsonLd data={personLd} />
      {/* 這頁是深色底，官網原本的白色頁首會很突兀：只在這頁換成深色底＋白字 Logo */}
      <header className="border-b border-stage-line bg-stage-ink">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 lg:px-8">
          <Link href="/" className="flex items-center" aria-label={`${SITE.name} 首頁`}>
            <Image src="/images/proposal/logo-light.png" alt={SITE.name} width={1225} height={746} className="h-11 w-auto md:h-14" />
          </Link>
          <div className="flex items-center gap-5 md:gap-8">
            {/* 預覽用：切換 A／B 版給 Rice 比較，上線前拿掉 */}
            <Link
              href="/hosts/tseng-tian-b/"
              className="text-sm font-medium tracking-wider text-stage-accent underline underline-offset-4 transition-colors hover:text-stage-cream"
            >
              看 B 版
            </Link>
            <Link href="/" className="text-sm font-medium tracking-wider text-stage-mute transition-colors hover:text-stage-cream">
              ← 回首頁
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        <Hero />
        <Stats />
        <section className="overflow-x-clip bg-stage-ink py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Timeline entries={HOST_TIMELINE} />
          </div>
        </section>
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
