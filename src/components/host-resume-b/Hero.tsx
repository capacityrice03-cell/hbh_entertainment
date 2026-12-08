import Image from "next/image";
import { HOST } from "@/constants/hostTsengTian";

// 黑底照片融進頁面底色：四邊淡出，再用 lighten 把照片的純黑換成頁面底色，看不到方框邊緣
const FADE =
  "linear-gradient(to right, transparent, #000 16%, #000 80%, transparent), linear-gradient(to bottom, transparent, #000 5%, #000 66%, transparent)";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** B 版主視覺：宋體大名字、Bodoni 斜體小標、兩行頭銜用細線隔開，像節目單封面 */
export default function Hero() {
  return (
    <section className="relative overflow-x-clip bg-stage-ink">
      <div className="mx-auto grid max-w-7xl items-center px-5 pt-6 pb-10 md:pt-10 md:pb-14 lg:grid-cols-12 lg:px-8 lg:py-12">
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
              filter: "sepia(.1) saturate(.9) contrast(1.04)",
            }}
          />
        </div>

        <div className="relative z-10 mt-2 lg:order-1 lg:col-span-5 lg:mt-0">
          <p
            className="stage-rise font-bodoni flex items-center gap-4 text-lg tracking-[0.22em] text-stage-accent italic"
            style={delay(0.1)}
          >
            <span aria-hidden="true" className="h-px w-6 bg-stage-accent" />
            {HOST.en}
          </p>
          <h1
            className="font-serifb stage-rise mt-4 text-[clamp(5rem,13vw,10rem)] leading-[1.05] tracking-[0.06em] text-stage-cream"
            style={delay(0.2)}
          >
            {HOST.name}
          </h1>
          <div className="stage-rise mt-7 max-w-[26rem]" style={delay(0.35)}>
            {HOST.titles.map((t) => (
              <p key={t} className="border-t border-stage-line py-3 text-base leading-snug text-stage-mute md:text-lg">
                {t}
              </p>
            ))}
          </div>
          <div className="stage-rise mt-8" style={delay(0.5)}>
            <a
              href="#contact"
              className="inline-block rounded-full bg-stage-accent px-7 py-3 text-base font-semibold text-stage-ink transition-transform hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
            >
              {HOST.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
