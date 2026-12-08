import Image from "next/image";
import { HOST } from "@/constants/hostTsengTian";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/**
 * B 版主視覺，像節目單封面。
 * 手機：置中、對稱——英文小標夾細線、宋體大名字，下面是一張拱門形的照片，再來兩行頭銜用細線隔開，最後一顆小按鈕。
 * 電腦：文字在左、照片在右（照片黑底融進頁面，四邊淡出）。
 * 文字外層用 contents，手機時每一塊都跟照片排在同一條直排裡，電腦時回到左邊那一欄。
 */
export default function Hero() {
  return (
    <section className="relative overflow-x-clip bg-stage-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 pt-12 pb-10 text-center md:pt-14 md:pb-14 lg:grid lg:grid-cols-12 lg:items-center lg:px-8 lg:py-12 lg:text-left">
        <div className="contents lg:relative lg:z-10 lg:order-1 lg:col-span-5 lg:mt-0 lg:block">
          <p
            className="stage-rise font-bodoni order-1 flex items-center gap-3 text-base tracking-[0.22em] text-stage-accent italic lg:gap-4 lg:text-lg"
            style={delay(0.1)}
          >
            <span aria-hidden="true" className="h-px w-6 bg-stage-accent" />
            {HOST.en}
            <span aria-hidden="true" className="h-px w-6 bg-stage-accent lg:hidden" />
          </p>
          <h1
            className="font-serifb stage-rise order-1 mt-2 text-[clamp(4.5rem,22vw,10rem)] leading-[1.05] tracking-[0.12em] text-stage-cream lg:mt-4 lg:text-[clamp(5rem,13vw,10rem)] lg:pl-0 lg:tracking-[0.06em] pl-[0.12em]"
            style={delay(0.2)}
          >
            {/* 手機：字距是放在每個字右邊，置中時會偏左，左邊補一樣寬的空白拉回來 */}
            {HOST.name}
          </h1>
          <div className="stage-rise order-3 mt-7 w-full max-w-[22rem] lg:mt-7 lg:max-w-[26rem]" style={delay(0.35)}>
            {HOST.titles.map((t) => (
              <p key={t} className="border-t border-stage-line py-2.5 text-[15px] leading-snug text-stage-mute lg:py-3 lg:text-lg">
                {t}
              </p>
            ))}
          </div>
          <div className="stage-rise order-4 mt-6 lg:mt-8" style={delay(0.5)}>
            <a
              href="#contact"
              className="inline-block rounded-full bg-stage-accent px-6 py-2.5 text-sm font-semibold text-stage-ink transition-transform hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none lg:px-7 lg:py-3 lg:text-base"
            >
              {HOST.cta}
            </a>
          </div>
        </div>

        {/* 照片：手機是正方形拱門（人物置中，雙手比的愛心完整留下）；電腦版還原成黑底融進頁面 */}
        <div className="stage-photo relative order-2 mt-6 aspect-square w-full max-w-[340px] overflow-hidden rounded-t-[999px] rounded-b-[18px] border border-stage-line bg-stage-ink lg:order-2 lg:col-span-7 lg:mt-0 lg:aspect-auto lg:w-auto lg:max-w-none lg:justify-self-end lg:overflow-visible lg:rounded-none lg:border-0">
          <Image
            src={HOST.photo.src}
            alt={HOST.photo.alt}
            width={HOST.photo.w}
            height={HOST.photo.h}
            priority
            sizes="(min-width: 1024px) 820px, 340px"
            className="stage-fade-lg absolute inset-0 block h-full w-full object-cover object-[42%_50%] lg:static lg:h-auto lg:w-[820px] lg:max-w-none"
            style={{ mixBlendMode: "lighten", filter: "sepia(.1) saturate(.9) contrast(1.04)" }}
          />
        </div>
      </div>
    </section>
  );
}
