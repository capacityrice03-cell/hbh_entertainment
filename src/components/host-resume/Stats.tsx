import Image from "next/image";
import { HOST, HOST_INTRO, HOST_SOCIALS, HOST_STATS_MAIN, type HostStat } from "@/constants/hostTsengTian";
import CountUp from "./CountUp";
import { keepTogether } from "./keepTogether";
import Reveal from "./Reveal";
import SocialCard from "./SocialCard";

const NUM = "text-[2.75rem] leading-none md:text-[clamp(4rem,6.5vw,6.5rem)]";

// 每一點前面的小圓點（橘色，跟數字的單位同色）
const POINT =
  "relative pl-4 before:absolute before:top-[0.7em] before:left-0.5 before:h-1 before:w-1 before:rounded-full before:bg-stage-accent md:pl-5 md:before:h-[5px] md:before:w-[5px]";

function Num({ s }: { s: HostStat }) {
  return (
    <p className="flex shrink-0 items-baseline gap-1.5 font-semibold tracking-tight text-stage-cream md:gap-3">
      <span className="flex items-baseline">
        <CountUp to={s.value} className={NUM} />
        {s.suffix && <span className={NUM}>{s.suffix}</span>}
      </span>
      <span className="font-stage text-base whitespace-nowrap text-stage-accent md:text-[clamp(1.25rem,2.2vw,2rem)]">{s.unit}</span>
    </p>
  );
}

/**
 * 超大數字：不加框、不加裝飾。傳說對決的三個數字併成一整塊、共用三行小字。
 * 電腦版三個數字平均排開，手機版上下各一條 1px 細線；下面是她的社群。
 */
export default function Stats() {
  const main = HOST_STATS_MAIN;
  return (
    <section className="bg-stage-ink pb-4 md:pb-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="border-b border-stage-line md:border-b-0">
            <div className="border-t border-stage-line py-5 md:border-t-0 md:py-0">
              <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-3 md:gap-x-12 lg:grid lg:grid-cols-3 lg:gap-x-8">
                {main.items.map((s) => (
                  <li key={s.unit}>
                    <Num s={s} />
                  </li>
                ))}
              </ul>
              {/* 數字下面五點（Rice 2026-12-09 給的排法：每點前面一個點，同一種字）。
                  前三點是原本的三行（字沒動），第 4、5 點是 HOST_INTRO.points。點是畫出來的，不算在文字裡 */}
              <ul className="mt-3 max-w-2xl space-y-1 text-[13px] leading-relaxed text-pretty text-stage-cream md:mt-5 md:space-y-1.5 md:text-base">
                <li className={POINT}>{main.lines[0]}</li>
                <li className={POINT}>{keepTogether(main.lines[1], HOST_INTRO.keep)}</li>
                <li className={POINT}>
                  {main.notes.map((n, i) => (
                    <span key={n} className="whitespace-nowrap">
                      {i === 0 ? main.notesLabel : ""}
                      {n}
                      {i < main.notes.length - 1 ? "、" : ""}
                    </span>
                  ))}
                </li>
                {HOST_INTRO.points.map((t) => (
                  <li key={t} className={POINT}>
                    {keepTogether(t, HOST_INTRO.keep)}
                  </li>
                ))}
              </ul>
            </div>
            {/* 「7 年 寶島神很大」Rice 2026-12-08 說先刪除；資料還在 HOST_STATS_SIDE（B 版在用），要加回來再放這裡 */}
          </div>
          {/* 社群：兩張設計圖，整張可點，捲到時人物彈入；圖下面一行真的文字（搜尋引擎讀得到） */}
          <ul className="mt-8 grid max-w-5xl gap-x-6 gap-y-5 text-sm sm:grid-cols-2 md:mt-14">
            {HOST_SOCIALS.map((s, i) => (
              <li key={s.platform}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group block">
                  <SocialCard layers={s.layers} delay={i * 0.18} />
                  <span className="mt-3 flex items-baseline gap-2 px-1 text-stage-mute transition-colors group-hover:text-stage-cream">
                    <span className="font-semibold tracking-wider text-stage-accent">{s.platform}</span>
                    <span>{s.name}</span>
                    <span className="font-semibold text-stage-cream">{s.count}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {/* 邀約按鈕（Rice 2026-12-09：「fb曾甜粉絲頁 下方加一個按鈕 主持/活動 邀約洽詢 聯至最底下」）：點了捲到最下面的聯絡區 */}
          {/* 按鈕是一張小圖（Rice：「按鈕設計小顆的做成和上方風格相符的圖片吧」），字在圖裡，替代文字是同一句 */}
          {/* 位置（Rice 2026-12-09：「這一個貼圖置中，網頁版另設置」）：手機在畫面正中間；
              電腦、平板兩張圖並排時，放在兩張圖合起來的正中間下面（外層 max-w-5xl 跟上面兩張圖同寬） */}
          {/* 大小：手機寬 306px（圖的 1/3，字高跟換字體前一樣）、電腦平板 345px；螢幕比 346px 窄時跟著縮，不會超出畫面。
              兩邊加箭頭後圖變寬（Rice 2026-12-09：「箭頭改兩邊都有」），所以改用寬度定大小 */}
          {/* 動態（Rice 2026-12-09：「做落下下墜的動態感」）：貼圖一直重複「掉下來、落地彈兩下」，寫在 globals.css 的 .stage-drop */}
          <div className="max-w-5xl">
            <a
              href="#contact"
              className="mx-auto mt-6 block w-fit transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 md:mt-8"
            >
              <Image
                src={HOST.ctaInquiryImage.src}
                alt={HOST.ctaInquiry}
                width={HOST.ctaInquiryImage.w}
                height={HOST.ctaInquiryImage.h}
                sizes="(min-width: 768px) 345px, 306px"
                className="stage-drop h-auto w-[306px] max-w-full md:w-[345px]"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
