import Image from "next/image";
import { HOST_SOCIALS, HOST_STATS } from "@/constants/hostTsengTian";
import CountUp from "./CountUp";
import Reveal from "./Reveal";

const NUM = "text-[3.25rem] leading-none md:text-[clamp(4rem,6.5vw,6.5rem)]";

/** 四個超大數字：不加框、不加裝飾，電腦版只靠留白分開，手機版用 1px 細線分列；下面一行是她的社群 */
export default function Stats() {
  return (
    <section className="bg-stage-ink pb-4 md:pb-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <ul className="grid border-b border-stage-line md:grid-cols-2 md:gap-x-12 md:gap-y-14 md:border-b-0 lg:grid-cols-4 lg:gap-x-8">
            {HOST_STATS.map((s) => (
              <li
                key={s.label}
                className="flex items-baseline gap-5 border-t border-stage-line py-5 md:block md:border-t-0 md:py-0"
              >
                <p className="flex shrink-0 items-baseline gap-1.5 font-semibold tracking-tight text-stage-cream md:gap-3">
                  <span className="flex items-baseline">
                    <CountUp to={s.value} className={NUM} />
                    {s.suffix && <span className={NUM}>{s.suffix}</span>}
                  </span>
                  <span className="font-stage text-xl text-stage-accent md:text-[clamp(1.25rem,2.2vw,2rem)]">{s.unit}</span>
                </p>
                <div className="md:mt-5">
                  <p className="text-[13px] leading-relaxed text-pretty text-stage-mute md:text-base">{s.label}</p>
                  {s.notes && (
                    <p className="mt-1 text-xs leading-relaxed text-stage-mute/75 md:text-[13px]">
                      {s.notes.map((n, i) => (
                        <span key={n} className="whitespace-nowrap">
                          {n}
                          {i < s.notes!.length - 1 ? "、" : ""}
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {/* 社群：兩張設計圖，整張可點；圖下面一行真的文字（搜尋引擎讀得到） */}
          <ul className="mt-8 grid max-w-5xl gap-x-6 gap-y-5 text-sm sm:grid-cols-2 md:mt-14">
            {HOST_SOCIALS.map((s) => (
              <li key={s.platform}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group block">
                  <Image
                    src={s.card.src}
                    alt={s.card.alt}
                    width={s.card.w}
                    height={s.card.h}
                    sizes="(min-width: 1024px) 500px, (min-width: 640px) 50vw, 100vw"
                    className="block h-auto w-full rounded-[24px] md:rounded-[32px]"
                  />
                  <span className="mt-3 flex items-baseline gap-2 px-1 text-stage-mute transition-colors group-hover:text-stage-cream">
                    <span className="font-semibold tracking-wider text-stage-accent">{s.platform}</span>
                    <span>{s.name}</span>
                    <span className="font-semibold text-stage-cream">{s.count}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
