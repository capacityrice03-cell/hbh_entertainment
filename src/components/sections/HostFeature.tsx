import Image from "next/image";
import Link from "next/link";
import HostFeaturePop from "@/components/sections/HostFeaturePop";
import SectionTitle from "@/components/ui/SectionTitle";
import { HOME_FEATURE as F } from "@/constants/hostTsengTian";

/**
 * 首頁「曾甜特區」：整塊是一顆大按鈕（點了到曾甜頁）。
 * 外面的底沿用首頁淺色，裡面的框用曾甜頁的暖棕黑，像貼在首頁上的一張大貼紙。
 * 人物比框高：頭和手衝出上緣，下半身被下緣切掉（框外只有上方露出，所以只裁下緣）。
 * 層次：底「活動/尾牙」橘色字、名字「甜」的左半「舌」→ 人物（彈動）→「曾」、「甜」的右半「甘」、按鈕句在最上層
 * （Rice 2026-12-09：「甜字左右拆分成：舌(1),甘(2),曾甜本人圖(3)，做圖層分離：(2)最高>(3)>(1)最低」）。
 * 動態：人物不左右搖，只做大小彈動（globals.css 的 .home-host-pulse；Rice 2026-12-09：「不用左右 就大小彈動引人注目」）。
 */
// 名字兩層（nameBack、nameFront）共用的位置和大小
const NAME_POS = "absolute top-[6%] left-[5%] w-[38%] md:top-[12%] md:left-[6%] md:w-[26%]";

export default function HostFeature() {
  return (
    // overflow-x-clip：人物搖到最左最右也不會讓整頁左右捲動；上方不裁，人物才能衝出去
    <section id="host" className="relative scroll-mt-24 overflow-x-clip bg-brand-cream/60 pt-8 pb-16 md:pt-4 md:pb-24">
      <div className="mx-auto max-w-4xl px-4">
        {/* 區塊標題：跟首頁其他區同一個樣式（Rice 2026-12-09：「上方要有一個這個設計：主持人，可以被曾甜蓋過」）。
            人物在標題上面一層，彈大時手會蓋到標題 */}
        <SectionTitle title={F.title} en={F.titleEn} />
        <Link
          href={F.href}
          aria-label={F.label}
          className="group relative block rounded-[2rem] outline-offset-8 focus-visible:outline-3 focus-visible:outline-brand-orange-ink"
        >
          <span className="relative block aspect-[15/9] -rotate-[1.5deg] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:rotate-0 md:aspect-[3/1] motion-reduce:transition-none">
            {/* 框：暖棕黑底 */}
            <span
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden rounded-[2rem] bg-stage-ink shadow-[0_18px_40px_-14px_rgba(18,14,12,0.55)] ring-1 ring-stage-cream/10"
            >
              {/* 底圖：紙質顆粒＋人物後面一塊手刷色塊（美編設計師畫的，手機、電腦各一張，圖裡沒有字） */}
              <Image src={F.bgMobile.src} alt="" fill sizes="100vw" className="object-cover md:hidden" />
              <Image src={F.bgDesktop.src} alt="" fill sizes="(min-width: 896px) 864px, 100vw" className="hidden object-cover md:block" />
            </span>

            {/* 最下層：橘色「活動/尾牙」（滿黑體做成的圖） */}
            <Image
              src={F.role.src}
              alt=""
              width={F.role.w}
              height={F.role.h}
              aria-hidden="true"
              sizes="(min-width: 768px) 280px, 150px"
              className="absolute top-[49%] left-[6%] w-[37%] -rotate-6 md:top-[15%] md:right-[2%] md:left-auto md:w-[21%] md:rotate-6"
            />

            {/* 人物下面：名字「甜」的左半「舌」。位置、大小要跟下面的 nameFront 一模一樣，兩層才對得起來 */}
            <Image
              src={F.nameBack.src}
              alt=""
              width={F.nameBack.w}
              height={F.nameBack.h}
              aria-hidden="true"
              sizes="(min-width: 768px) 280px, 150px"
              className={NAME_POS}
            />

            {/* 人物：只裁下緣（clip-path 的上、左、右往外放很大）。圖往下多伸出一截，彈動縮小時下緣不會浮起來 */}
            <span className="absolute inset-0 block [clip-path:inset(-400%_-400%_0_-400%)]">
              <HostFeaturePop className="absolute right-[0%] bottom-[-12%] block aspect-[900/1013] h-[142%] md:right-[10%] md:h-[158%]">
                <Image
                  src={F.person.src}
                  alt=""
                  width={F.person.w}
                  height={F.person.h}
                  sizes="(min-width: 768px) 480px, 290px"
                  className="home-host-pulse block h-full w-full"
                  style={{ transformOrigin: "50% 90%" }}
                />
              </HostFeaturePop>
            </span>

            {/* 最上層：名字的「曾」、「甜」的右半「甘」、筆刷，還有按鈕句 */}
            <Image
              src={F.nameFront.src}
              alt=""
              width={F.nameFront.w}
              height={F.nameFront.h}
              aria-hidden="true"
              sizes="(min-width: 768px) 280px, 150px"
              className={NAME_POS}
            />
            <Image
              src={F.cta.src}
              alt=""
              width={F.cta.w}
              height={F.cta.h}
              aria-hidden="true"
              sizes="(min-width: 768px) 300px, 210px"
              className="absolute bottom-[8%] left-[5%] w-[38%] transition-transform duration-300 group-hover:translate-x-1 md:bottom-[12%] md:left-[6%] md:w-[30%]"
            />
          </span>
        </Link>
      </div>
    </section>
  );
}
