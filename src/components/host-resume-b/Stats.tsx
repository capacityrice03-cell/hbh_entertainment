import Image from "next/image";
import { HOST_SOCIALS, HOST_STATS_MAIN, HOST_STATS_SIDE, type HostStat } from "@/constants/hostTsengTian";
import CountUp from "@/components/host-resume/CountUp";
import Reveal from "@/components/host-resume/Reveal";

// 票根兩端的半圓缺口：圓形蓋住外框，只留朝內的半圓
const NOTCH =
  "absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-stage-line bg-stage-ink";

const NUM = "font-bodoni text-[2.75rem] leading-none font-medium tracking-tight md:text-[clamp(3rem,5.5vw,5.5rem)]";

function Num({ s }: { s: HostStat }) {
  return (
    <p className="flex shrink-0 items-baseline gap-2 text-stage-cream md:gap-2.5">
      <span className="flex items-baseline">
        <CountUp to={s.value} className={NUM} />
        {s.suffix && <span className={NUM}>{s.suffix}</span>}
      </span>
      <span className="font-serifb text-base whitespace-nowrap text-stage-accent md:text-[clamp(1.125rem,1.8vw,1.75rem)]">{s.unit}</span>
    </p>
  );
}

/**
 * 數字做成一張票根：細外框、虛線分欄、兩端半圓缺口。
 * 傳說對決的三個數字併成一大格、共用一句小字；寶島神很大是右邊（手機在下面）的小格。下面是她的社群。
 */
export default function Stats() {
  const main = HOST_STATS_MAIN;
  const side = HOST_STATS_SIDE;
  return (
    <section className="bg-stage-ink pb-14 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="relative rounded-[6px] border border-stage-line bg-stage-ink-2">
            <span aria-hidden="true" className={`${NOTCH} -left-[11px] [clip-path:inset(0_0_0_50%)]`} />
            <span aria-hidden="true" className={`${NOTCH} -right-[11px] [clip-path:inset(0_50%_0_0)]`} />
            <div className="grid divide-y divide-dashed divide-stage-cream/25 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              <div className="px-6 py-5 md:py-10 lg:col-span-3 lg:px-9 lg:py-12">
                <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-3 md:gap-x-12 lg:grid lg:grid-cols-3 lg:gap-x-8">
                  {main.items.map((s) => (
                    <li key={s.unit}>
                      <Num s={s} />
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[13px] leading-relaxed text-stage-cream md:mt-5 md:text-[0.9375rem]">{main.lines[0]}</p>
                <p className="max-w-2xl text-[13px] leading-relaxed text-pretty text-stage-mute md:text-[0.9375rem]">{main.lines[1]}</p>
                <p className="mt-1 text-xs leading-relaxed text-stage-mute/75">
                  {main.notes.map((n, i) => (
                    <span key={n} className="whitespace-nowrap">
                      {i === 0 ? main.notesLabel : ""}
                      {n}
                      {i < main.notes.length - 1 ? "、" : ""}
                    </span>
                  ))}
                </p>
              </div>
              <div className="flex items-baseline gap-4 px-6 py-4 md:py-10 lg:block lg:px-9 lg:py-12">
                <Num s={side.item} />
                <p className="text-[13px] leading-relaxed text-pretty text-stage-mute md:text-[0.9375rem] lg:mt-5">{side.label}</p>
              </div>
            </div>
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
