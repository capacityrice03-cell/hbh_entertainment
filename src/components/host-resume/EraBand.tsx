import type { EraPhoto } from "@/constants/hostTsengTian";
import PhotoLoop from "./PhotoLoop";
import Reveal from "./Reveal";
import { Year } from "./Timeline";

// 時間軸中間的「一個時期」區塊（例：2020–2024 傳說對決）：年份＋標題＋介紹，下面是左右無限滑動的照片帶。
// 照片帶左右貼到螢幕邊（不放在置中的容器裡）；文字照時間軸的容器寬度對齊。
// 放在兩段 Timeline 中間：上一段的橘線尾端會淡出，下一段的橘線從它自己的第一個節點開始。
export default function EraBand({
  era,
}: {
  era: {
    id: string;
    years: string;
    title: string;
    intro: string;
    /** 介紹是一句一行的短句：放不下時只在逗號、空格換行 */
    introKeepPhrases?: boolean;
    highlight?: string;
    /** 照片帶給螢幕閱讀器的名稱；沒給就用「年份 主持現場照片」 */
    photosLabel?: string;
    photos: readonly EraPhoto[];
  };
}) {
  return (
    <section id={`era-${era.id}`} aria-labelledby={`era-${era.id}-title`} className="py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal y={14}>
          <span className="sr-only">{era.years}</span>
          <Year year={era.years} />
        </Reveal>
        <Reveal className="mt-6 lg:mt-10 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-x-16">
          {/* 標題裡的 \n 會換行（whitespace-pre-line）。break-keep：標題只在空格和標點換行，不把「啦啦隊」這種詞拆成兩行（Rice 2026-12-09：「注意斷行的問題」）；真的放不下才硬斷 */}
          <h3
            id={`era-${era.id}-title`}
            className="font-stage text-2xl leading-snug text-balance break-keep whitespace-pre-line [overflow-wrap:anywhere] text-stage-cream md:text-4xl md:leading-tight"
          >
            {era.title}
          </h3>
          <div className="mt-4 max-w-[38em] lg:mt-1">
            {/* 介紹裡的 \n 會換行 */}
            {/* introKeepPhrases：介紹是一句一行的短句時用。放不下只在逗號、空格換行，不會把最後兩三個字（例：「APL。」）單獨甩到下一行 */}
            <p
              className={`text-[15px] leading-[1.85] whitespace-pre-line text-stage-cream/85 md:text-lg md:leading-[1.8] ${
                era.introKeepPhrases ? "break-keep [overflow-wrap:anywhere]" : ""
              }`}
            >
              {/* 介紹裡用 [[ ]] 包起來的字畫成橘色、放大一級（例：[[台灣]]；Rice 2026-12-09：「加顏色」「字放大」）。
                  leading-none：放大的字不把那一行撐高 */}
              {era.intro.split(/\[\[(.+?)\]\]/).map((part, i) =>
                i % 2 === 1 ? (
                  <span key={i} className="text-[1.3em] leading-none font-semibold text-stage-accent">
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </p>
            {/* 要特別凸顯的一句（例：得獎）：另起一行、字大一級、橘色 */}
            {era.highlight && (
              <p className="mt-3 text-[17px] leading-relaxed font-medium text-balance text-stage-accent md:mt-4 md:text-[22px]">{era.highlight}</p>
            )}
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-9 lg:mt-12">
        <PhotoLoop photos={era.photos} label={era.photosLabel ?? `${era.years} 主持現場照片`} />
        <div className="mx-auto mt-4 max-w-7xl px-5 lg:px-8">
          <p className="text-xs text-stage-mute md:text-sm">← 左右滑動看更多 →</p>
        </div>
      </Reveal>
    </section>
  );
}
