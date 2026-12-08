import Image from "next/image";
import { HOST } from "@/constants/hostTsengTian";

// 去背的人物照（透明底）：只有最下面（身體被照片邊緣切平的地方）往下淡出，融進頁面底色
const FADE = "linear-gradient(to bottom, #000 84%, transparent)";

/**
 * 主視覺：大字＋一張去背人物照（Rice 2026-12-09：「要把曾甜做去背啦」），字和人疊成三層。
 *
 * 三個圖層（Rice 2026-12-09：「曾甜最高（不會被蓋過）中層曾甜圖案，下層是主持人，稍微讓曾甜的圖片左側去壓到人」
 * 「讓圖片左-30度出現時，是夾在曾甜字樣和主持人的之間」）：
 *   下層 z-0 「HOST 主持人」 → 中層 z-10 人物照 → 上層 z-20 名字「曾甜」。
 * 三個要比得到高低，包住它們的外層都不能有自己的 z-index（不然兩行字會綁在同一層）。
 *
 * 位置：人物正的時候，左邊的肩膀、頭髮（電腦版是手臂）稍微壓到「人」字的右半邊。
 * （原本還有往左斜的一段，整個人蓋過「主持人」、被「曾甜」蓋住；Rice 2026-12-09 取消左斜，現在只有正的和往右斜。
 *   Rice 也說過「不需要硬要壓到，有分層就好」，之後要放鬆位置可以直接調。）
 * - 手機、平板：照片在上、字在下。字往上拉 18vw 疊進照片下緣；照片往右移一點，讓人的左緣落在「人」字上
 *   （「主持人」的位置是固定的 px、照片寬度跟著螢幕變，所以位移寫成「固定 px − 35vw」，各種寬度都壓在同一個地方）。
 *   照片往右移了，往右斜時手會超出螢幕右邊，所以右斜那一段再往左補回來（--stage-right-fix，用在 globals.css 的動畫裡）。
 * - 電腦：字和照片疊在同一格，整組置中；字靠照片下緣，照片的左邊比字的左邊多 6px（她的上臂剛好壓到「人」字右半邊）。
 */
export default function Hero() {
  return (
    // overflow-clip（上下左右都裁）：人物轉斜、放大時會超出這一區，裁在這一區裡，不蓋到下面的數字
    <section className="relative overflow-clip bg-stage-ink">
      <div className="mx-auto max-w-7xl px-5 pt-10 pb-10 md:pt-14 md:pb-16 lg:flex lg:min-h-[min(100svh,50rem)] lg:items-center lg:px-8 lg:py-16">
        {/* 電腦版：這一組寬 41rem（＝字的左邊到她右手肘，看得到的範圍）拿來置中；照片本身 820px 會往右超出去，右邊那段是透明的 */}
        <div className="lg:mx-auto lg:grid lg:w-[41rem] lg:max-w-full lg:items-center">
          <div
            className="stage-photo relative z-10 -mx-5 translate-x-[calc(182px_-_35vw)] translate-y-1.5 [--stage-right-fix:calc(35vw_-_182px)] md:translate-x-[calc(232px_-_35vw)] md:[--stage-right-fix:0px] lg:col-start-1 lg:row-start-1 lg:mx-0 lg:ml-1.5 lg:translate-x-0 lg:translate-y-0"
          >
            <Image
              src={HOST.photoCut.src}
              alt={HOST.photoCut.alt}
              width={HOST.photoCut.w}
              height={HOST.photoCut.h}
              priority
              sizes="(min-width: 1024px) 820px, 100vw"
              className="stage-breathe block h-auto w-full lg:w-[820px] lg:max-w-none"
              style={{ maskImage: FADE, WebkitMaskImage: FADE }}
            />
          </div>

          {/* 電腦版字靠照片下緣（self-end）：往左斜時頭會經過照片中段，名字放中段會蓋到臉，放下面只蓋到手臂 */}
          <div className="-mt-[18vw] lg:col-start-1 lg:row-start-1 lg:mt-0 lg:mb-6 lg:self-end lg:justify-self-start">
            {/* 「HOST」小字＋旁邊一個大一點的藝術字「主持人」。藝術字是去背圖片（買的字型只能當圖片用，不能當網頁字型），alt 是真的文字 */}
            <p className="stage-rise relative z-0 flex items-end gap-3 text-stage-accent md:gap-4" style={{ "--d": "0.1s" } as React.CSSProperties}>
              <span className="pb-1 text-xs font-semibold tracking-[0.2em] md:pb-1.5 md:text-sm">{HOST.en}</span>
              <Image
                src={HOST.roleImage.src}
                alt={HOST.roleImage.alt}
                width={HOST.roleImage.w}
                height={HOST.roleImage.h}
                priority
                sizes="(min-width: 768px) 160px, 128px"
                className="h-10 w-auto md:h-[3.25rem]"
              />
            </p>
            <h1
              className="font-stage stage-rise relative z-20 mt-2 w-fit text-[clamp(3.5rem,13vw,8.5rem)] leading-[1.05] tracking-[0.04em] text-stage-cream md:mt-3"
              style={{ "--d": "0.2s" } as React.CSSProperties}
            >
              {HOST.name}
            </h1>
            {/* 名字下面不放頭銜、標籤、按鈕（Rice 2026-12-08：標籤移到最下面「期待與您的合作」下方） */}
          </div>
        </div>
      </div>
    </section>
  );
}
