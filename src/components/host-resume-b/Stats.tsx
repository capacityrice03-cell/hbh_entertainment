import { HOST_STATS } from "@/constants/hostTsengTian";
import CountUp from "@/components/host-resume/CountUp";
import Reveal from "@/components/host-resume/Reveal";

// 票根兩端的半圓缺口：圓形蓋住外框，只留朝內的半圓
const NOTCH =
  "absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-stage-line bg-stage-ink";

/** 三個數字做成一張票根：細外框、虛線分欄、兩端半圓缺口 */
export default function Stats() {
  return (
    <section className="bg-stage-ink pb-20 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="relative rounded-[6px] border border-stage-line bg-stage-ink-2">
            <span aria-hidden="true" className={`${NOTCH} -left-[11px] [clip-path:inset(0_0_0_50%)]`} />
            <span aria-hidden="true" className={`${NOTCH} -right-[11px] [clip-path:inset(0_50%_0_0)]`} />
            <ul className="grid divide-y divide-dashed divide-stage-cream/25 md:grid-cols-3 md:divide-x md:divide-y-0">
              {HOST_STATS.map((s) => (
                <li
                  key={s.unit}
                  className="flex items-baseline gap-5 px-7 py-6 md:block md:px-10 md:py-12 lg:px-12"
                >
                  <p className="flex shrink-0 items-baseline gap-2 text-stage-cream md:gap-3">
                    <CountUp
                      to={s.value}
                      className="font-bodoni text-[3.5rem] leading-none font-medium tracking-tight md:text-[clamp(3.5rem,7vw,6.5rem)]"
                    />
                    <span className="font-serifb text-xl text-stage-accent md:text-[clamp(1.25rem,2.2vw,2rem)]">{s.unit}</span>
                  </p>
                  <p className="text-sm leading-relaxed text-pretty text-stage-mute md:mt-5 md:text-[0.9375rem]">{s.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
