import Image from "next/image";
import { HOST } from "@/constants/hostTsengTian";

// 黑底照片融進頁面底色：左、右、上、下邊緣淡出（照片右下角的賽事 Logo 也一起淡掉），再用 lighten 把照片的純黑換成頁面底色，看不到方框邊緣
const FADE = "linear-gradient(to right, transparent, #000 16%, #000 80%, transparent), linear-gradient(to bottom, transparent, #000 5%, #000 66%, transparent)";

/** 主視覺：蘋果式大字＋一張黑底照片。電腦版文字在左、照片在右；手機版照片在上 */
export default function Hero() {
  return (
    <section className="relative overflow-x-clip bg-stage-ink">
      <div className="mx-auto grid max-w-7xl items-center px-5 pt-10 pb-10 md:pt-14 md:pb-16 lg:min-h-[min(100svh,50rem)] lg:grid-cols-12 lg:px-8 lg:py-16">
        <div className="stage-photo relative -mx-5 bg-stage-ink lg:order-2 lg:col-span-7 lg:mx-0 lg:justify-self-end">
          <Image
            src={HOST.photo.src}
            alt={HOST.photo.alt}
            width={HOST.photo.w}
            height={HOST.photo.h}
            priority
            sizes="(min-width: 1024px) 820px, 100vw"
            className="block h-auto w-full lg:w-[820px] lg:max-w-none"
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
          <p className="stage-rise text-xs font-semibold tracking-[0.2em] text-stage-accent md:text-sm" style={{ "--d": "0.1s" } as React.CSSProperties}>
            {HOST.en}
          </p>
          <h1
            className="font-stage stage-rise mt-2 text-[clamp(3.5rem,13vw,8.5rem)] leading-[1.05] tracking-[0.04em] text-stage-cream md:mt-3"
            style={{ "--d": "0.2s" } as React.CSSProperties}
          >
            {HOST.name}
          </h1>
          {/* 名字下面：五個半透明標籤（她做的事），不放整句頭銜 */}
          <ul
            className="stage-rise mt-4 flex flex-wrap gap-2 md:mt-6 md:gap-2.5"
            style={{ "--d": "0.35s" } as React.CSSProperties}
          >
            {HOST.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-stage-cream/20 bg-stage-cream/10 px-3.5 py-1.5 text-sm leading-none text-stage-cream/90 backdrop-blur-sm md:px-4 md:py-2 md:text-[15px]"
              >
                {t}
              </li>
            ))}
          </ul>
          <div className="stage-rise mt-6 md:mt-9" style={{ "--d": "0.5s" } as React.CSSProperties}>
            <a
              href="#contact"
              className="inline-block rounded-full bg-stage-accent px-6 py-2.5 text-sm font-semibold text-stage-ink transition-transform hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none md:px-8 md:py-3.5 md:text-base"
            >
              {HOST.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
