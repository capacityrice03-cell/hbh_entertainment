import Image from "next/image";
import { HOST_SOCIALS, HOST_STATS } from "@/constants/hostTsengTian";
import CountUp from "@/components/host-resume/CountUp";
import Reveal from "@/components/host-resume/Reveal";

// 票根兩端的半圓缺口：圓形蓋住外框，只留朝內的半圓
const NOTCH =
  "absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-stage-line bg-stage-ink";

const NUM = "font-bodoni text-[2.75rem] leading-none font-medium tracking-tight md:text-[clamp(3rem,5.5vw,5.5rem)]";

/** 四個數字做成一張票根：細外框、虛線分欄、兩端半圓缺口；下面一行是她的社群 */
export default function Stats() {
  return (
    <section className="bg-stage-ink pb-14 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="relative rounded-[6px] border border-stage-line bg-stage-ink-2">
            <span aria-hidden="true" className={`${NOTCH} -left-[11px] [clip-path:inset(0_0_0_50%)]`} />
            <span aria-hidden="true" className={`${NOTCH} -right-[11px] [clip-path:inset(0_50%_0_0)]`} />
            <ul className="grid divide-y divide-dashed divide-stage-cream/25 md:grid-cols-4 md:divide-x md:divide-y-0">
              {HOST_STATS.map((s) => (
                <li key={s.label} className="flex items-baseline gap-4 px-6 py-4 md:block md:px-6 md:py-10 lg:px-9 lg:py-12">
                  <p className="flex shrink-0 items-baseline gap-2 text-stage-cream md:gap-2.5">
                    <span className="flex items-baseline">
                      <CountUp to={s.value} className={NUM} />
                      {s.suffix && <span className={NUM}>{s.suffix}</span>}
                    </span>
                    <span className="font-serifb text-lg text-stage-accent md:text-[clamp(1.125rem,1.8vw,1.75rem)]">{s.unit}</span>
                  </p>
                  <div className="md:mt-5">
                    <p className="text-[13px] leading-relaxed text-pretty text-stage-mute md:text-[0.9375rem]">{s.label}</p>
                    {s.notes && (
                      <p className="mt-1 text-xs leading-relaxed text-stage-mute/75">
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
          </div>
          {/* 社群：兩張設計圖，整張可點；圖下面一行真的文字（搜尋引擎讀得到） */}
          <ul className="mx-auto mt-8 grid max-w-5xl gap-x-6 gap-y-5 text-sm sm:grid-cols-2 md:mt-12">
            {HOST_SOCIALS.map((s) => (
              <li key={s.platform}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group block">
                  <Image
                    src={s.card.src}
                    alt={s.card.alt}
                    width={s.card.w}
                    height={s.card.h}
                    sizes="(min-width: 1024px) 500px, (min-width: 640px) 50vw, 100vw"
                    className="block h-auto w-full rounded-[6px] border border-stage-line"
                  />
                  <span className="mt-3 flex items-baseline justify-center gap-2 text-stage-mute transition-colors group-hover:text-stage-cream">
                    <span className="font-bodoni text-base text-stage-accent italic">{s.platform}</span>
                    <span>{s.name}</span>
                    <span className="font-serifb text-stage-cream">{s.count}</span>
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
