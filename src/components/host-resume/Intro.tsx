import { HOST_INTRO } from "@/constants/hostTsengTian";
import Reveal from "./Reveal";

// 「主持介紹」：一句話講清楚曾甜是誰、主持什麼（Rice 2026-12-09 選的 B 版，字在 hostTsengTian.ts 的 HOST_INTRO）。
// 整句是真的文字（不是圖），搜尋引擎和 AI 讀得到；段落標題畫面上不顯示。
// 之後三段介紹文字定稿，接在這一句下面。

/** 把句子切開，keep 裡的詞各自包起來不換行（《寶島神很大》這類不會被拆成兩行） */
function keepTogether(text: string, keep: readonly string[]) {
  const escaped = keep.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text
    .split(new RegExp(`(${escaped.join("|")})`))
    .filter(Boolean)
    .map((part, i) =>
      keep.includes(part) ? (
        <span key={i} className="whitespace-nowrap">
          {part}
        </span>
      ) : (
        part
      ),
    );
}

export default function Intro() {
  return (
    <section aria-labelledby="intro-title" className="bg-stage-ink px-5 pt-10 md:pt-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 id="intro-title" className="sr-only">
            {HOST_INTRO.title}
          </h2>
          <p className="max-w-4xl border-t border-stage-line pt-8 text-xl leading-[1.75] font-semibold text-stage-cream md:pt-12 md:text-[2rem] md:leading-[1.6]">
            {keepTogether(HOST_INTRO.lead, HOST_INTRO.keep)}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
