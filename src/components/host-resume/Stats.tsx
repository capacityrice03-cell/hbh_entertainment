import { HOST_SOCIALS, HOST_STATS_MAIN, HOST_STATS_SIDE, type HostStat } from "@/constants/hostTsengTian";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import SocialCard from "./SocialCard";

const NUM = "text-[2.75rem] leading-none md:text-[clamp(4rem,6.5vw,6.5rem)]";

function Num({ s }: { s: HostStat }) {
  return (
    <p className="flex shrink-0 items-baseline gap-1.5 font-semibold tracking-tight text-stage-cream md:gap-3">
      <span className="flex items-baseline">
        <CountUp to={s.value} className={NUM} />
        {s.suffix && <span className={NUM}>{s.suffix}</span>}
      </span>
      <span className="font-stage text-base whitespace-nowrap text-stage-accent md:text-[clamp(1.25rem,2.2vw,2rem)]">{s.unit}</span>
    </p>
  );
}

/**
 * 超大數字：不加框、不加裝飾。傳說對決的三個數字併成一整塊、共用一句小字；寶島神很大另外一塊。
 * 電腦版靠留白分開，手機版用 1px 細線分列；下面是她的社群。
 */
export default function Stats() {
  const main = HOST_STATS_MAIN;
  const side = HOST_STATS_SIDE;
  return (
    <section className="bg-stage-ink pb-4 md:pb-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="grid border-b border-stage-line md:gap-y-14 md:border-b-0 lg:grid-cols-4 lg:gap-x-8">
            <div className="border-t border-stage-line py-5 md:border-t-0 md:py-0 lg:col-span-3">
              <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-3 md:gap-x-12 lg:grid lg:grid-cols-3 lg:gap-x-8">
                {main.items.map((s) => (
                  <li key={s.unit}>
                    <Num s={s} />
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[13px] leading-relaxed text-stage-cream md:mt-5 md:text-base">{main.lines[0]}</p>
              <p className="max-w-2xl text-[13px] leading-relaxed text-pretty text-stage-mute md:text-base">{main.lines[1]}</p>
              <p className="mt-1 text-xs leading-relaxed text-stage-mute/75 md:text-[13px]">
                {main.notes.map((n, i) => (
                  <span key={n} className="whitespace-nowrap">
                    {i === 0 ? main.notesLabel : ""}
                    {n}
                    {i < main.notes.length - 1 ? "、" : ""}
                  </span>
                ))}
              </p>
            </div>
            <div className="flex items-baseline gap-5 border-t border-stage-line py-5 md:block md:border-t-0 md:py-0">
              <Num s={side.item} />
              <p className="text-[13px] leading-relaxed text-pretty text-stage-mute md:mt-5 md:text-base">{side.label}</p>
            </div>
          </div>
          {/* 社群：兩張設計圖，整張可點，捲到時人物彈入；圖下面一行真的文字（搜尋引擎讀得到） */}
          <ul className="mt-8 grid max-w-5xl gap-x-6 gap-y-5 text-sm sm:grid-cols-2 md:mt-14">
            {HOST_SOCIALS.map((s, i) => (
              <li key={s.platform}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group block">
                  <SocialCard layers={s.layers} delay={i * 0.18} />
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
