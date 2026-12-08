import Image from "next/image";
import { HOST } from "@/constants/hostTsengTian";

// 黑底照片融進頁面底色：左、右、上、下邊緣淡出（照片右下角的賽事 Logo 也一起淡掉），再用 lighten 把照片的純黑換成頁面底色，看不到方框邊緣
const FADE = "linear-gradient(to right, transparent, #000 16%, #000 80%, transparent), linear-gradient(to bottom, transparent, #000 5%, #000 66%, transparent)";

/** 主視覺：蘋果式大字＋一張黑底照片。電腦版文字在左、照片在右；手機版照片在上 */
export default function Hero() {
  return (
    // overflow-clip（上下左右都裁）：照片轉斜、放大時四個角會超出這一區，裁在這一區裡，不蓋到下面的數字
    <section className="relative overflow-clip bg-stage-ink">
      <div className="mx-auto grid max-w-7xl items-center px-5 pt-10 pb-10 md:pt-14 md:pb-16 lg:min-h-[min(100svh,50rem)] lg:grid-cols-12 lg:px-8 lg:py-16">
        {/* before：一塊比照片大的頁面底色。照片的黑底是靠 lighten 跟「這個外框裡的底色」混掉的，
            照片轉斜、放大超出外框的地方沒有底色可以混，會露出一塊比較黑的角；所以把底色往外多鋪一圈（上下 50%、左右 32%；圓心在照片下緣，斜的時候上半部會甩到左右、下面兩個角會甩到下方） */}
        <div className="stage-photo relative -mx-5 bg-stage-ink before:absolute before:-inset-x-[32%] before:-inset-y-[50%] before:bg-stage-ink before:content-[''] lg:order-2 lg:col-span-7 lg:mx-0 lg:justify-self-end">
          <Image
            src={HOST.photo.src}
            alt={HOST.photo.alt}
            width={HOST.photo.w}
            height={HOST.photo.h}
            priority
            sizes="(min-width: 1024px) 820px, 100vw"
            className="stage-breathe block h-auto w-full lg:w-[820px] lg:max-w-none"
            style={{
              maskImage: FADE,
              WebkitMaskImage: FADE,
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
              mixBlendMode: "lighten",
            }}
          />
        </div>

        <div className="relative z-10 mt-2 lg:order-1 lg:col-span-5 lg:mt-0">
          {/* 「HOST」小字＋旁邊一個大一點的藝術字「主持人」。藝術字是去背圖片（買的字型只能當圖片用，不能當網頁字型），alt 是真的文字 */}
          <p className="stage-rise flex items-end gap-3 text-stage-accent md:gap-4" style={{ "--d": "0.1s" } as React.CSSProperties}>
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
            className="font-stage stage-rise mt-2 text-[clamp(3.5rem,13vw,8.5rem)] leading-[1.05] tracking-[0.04em] text-stage-cream md:mt-3"
            style={{ "--d": "0.2s" } as React.CSSProperties}
          >
            {HOST.name}
          </h1>
          {/* 名字下面不放頭銜、標籤、按鈕（Rice 2026-12-08：標籤移到最下面「期待與您的合作」下方） */}
        </div>
      </div>
    </section>
  );
}
