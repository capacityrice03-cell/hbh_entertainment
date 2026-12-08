import { HOST_INTRO } from "@/constants/hostTsengTian";
import Reveal from "./Reveal";
import { keepTogether } from "./keepTogether";

// 「主持介紹」三段（Rice 2026-12-09 選的版本1，每段一句、用名字當主詞；字在 hostTsengTian.ts 的 HOST_INTRO.paragraphs）。
// 都是真的文字（不是圖），搜尋引擎和 AI 讀得到；段落標題畫面上不顯示。
// 一句定位（HOST_INTRO.lead）不放這裡：Rice 2026-12-09 說跟數字下面那三行「整合就好，放在6年20+底下」，在 Stats.tsx。
// 手機上下排，電腦三欄並排。

export default function Intro() {
  return (
    <section aria-labelledby="intro-title" className="bg-stage-ink px-5 pt-10 md:pt-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 id="intro-title" className="sr-only">
            {HOST_INTRO.title}
          </h2>
          <div className="grid max-w-5xl gap-x-10 gap-y-4 border-t border-stage-line pt-8 text-[15px] leading-[1.85] text-pretty text-stage-cream/80 md:pt-12 md:text-base lg:grid-cols-3">
            {HOST_INTRO.paragraphs.map((t) => (
              <p key={t}>{keepTogether(t, HOST_INTRO.keep)}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
