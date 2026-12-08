import { HOST_STATS } from "@/constants/hostTsengTian";
import CountUp from "./CountUp";
import Reveal from "./Reveal";

/** 三個超大數字：不加框、不加裝飾，電腦版只靠留白分開，手機版用 1px 細線分三列 */
export default function Stats() {
  return (
    <section className="bg-stage-ink pb-8 md:pb-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <ul className="grid border-b border-stage-line md:grid-cols-3 md:gap-12 md:border-b-0">
            {HOST_STATS.map((s) => (
              <li
                key={s.unit}
                className="flex items-baseline gap-5 border-t border-stage-line py-7 md:block md:border-t-0 md:py-0"
              >
                <p className="flex shrink-0 items-baseline gap-1.5 font-semibold tracking-tight text-stage-cream md:gap-3">
                  <CountUp to={s.value} className="text-[4.25rem] leading-none md:text-[clamp(4.5rem,9vw,8rem)]" />
                  <span className="font-stage text-2xl text-stage-accent md:text-[clamp(1.5rem,3vw,2.5rem)]">{s.unit}</span>
                </p>
                <p className="text-sm leading-relaxed text-pretty text-stage-mute md:mt-5 md:text-base">{s.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
