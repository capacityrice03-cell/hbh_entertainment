// 主持人履歷頁：曾甜，B 版「節目單」（預覽版，還沒上線，和 A 版 /hosts/tseng-tian/ 並排比較用）。
// 上線前要做：選定 A 或 B 版後，拿掉另一版和頁首的「看 A 版」連結、拿掉下面的 robots noindex、
// sitemap.ts 加這一頁和 UPDATED 日期、加 JsonLd（Person＋breadcrumbLd）、中文大標字型換成昭源宋體子集。
// 文字全部是草稿，放在 src/constants/hostTsengTian.ts（和 A 版共用）。
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/host-resume-b/Hero";
import PaperArch from "@/components/host-resume-b/PaperArch";
import Stats from "@/components/host-resume-b/Stats";
import Timeline from "@/components/host-resume-b/Timeline";
import { bodoni, notoSerifTC } from "@/components/host-resume-b/fonts";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import { HOST, HOST_TIMELINE } from "@/constants/hostTsengTian";
import { SITE, shareMeta } from "@/constants/site";

const TITLE = `${HOST.name}｜主持人｜${SITE.name}`; // 草稿
const PATH_B = "/hosts/tseng-tian-b/";

export const metadata: Metadata = {
  title: TITLE,
  description: `${HOST.name}，${HOST.titles.join("、")}。`, // 草稿
  alternates: { canonical: PATH_B },
  robots: { index: false }, // 預覽階段不給搜尋引擎收錄，上線前拿掉
  ...shareMeta(TITLE, PATH_B),
};

export default function HostTsengTianBPage() {
  return (
    <div className={`${bodoni.variable} ${notoSerifTC.variable} flex flex-1 flex-col bg-stage-ink text-stage-cream`}>
      {/* 這頁是深色底，官網原本的白色頁首會很突兀：只在這頁換成深色底＋白字 Logo */}
      <header className="border-b border-stage-line bg-stage-ink">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 lg:px-8">
          <Link href="/" className="flex items-center" aria-label={`${SITE.name} 首頁`}>
            <Image src="/images/proposal/logo-light.png" alt={SITE.name} width={1225} height={746} className="h-11 w-auto md:h-14" />
          </Link>
          <div className="flex items-center gap-5 md:gap-8">
            {/* 預覽用：切換 A／B 版給 Rice 比較，上線前拿掉 */}
            <Link
              href="/hosts/tseng-tian/"
              className="text-sm font-medium tracking-wider text-stage-accent underline underline-offset-4 transition-colors hover:text-stage-cream"
            >
              看 A 版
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
        <section className="overflow-x-clip bg-stage-ink pt-8 pb-32 md:pt-12 md:pb-44">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Timeline entries={HOST_TIMELINE} />
          </div>
        </section>
        <PaperArch />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
