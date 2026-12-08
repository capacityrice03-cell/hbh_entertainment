"use client";

import { motion, useScroll } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import type { HostPhoto, TimelineEntry } from "@/constants/hostTsengTian";
import Reveal from "@/components/host-resume/Reveal";
import Curtain from "./Curtain";

// 版面尺寸（線和節點的位置要和年份字高對得上）：
// 電腦版：年份欄 300px | 線 64px | 內容；年份字高 104px，li 上方留 4rem → 年份中心在 4rem+52px；線在 x=332px
// 手機版：線在最左（11px），年份在內容上方；年份字高 60px，li 上方留 3rem → 年份中心在 3rem+30px

const FILTER = "sepia(.1) saturate(.9) contrast(1.04)";
// 往右出血到視窗邊（超過 80rem 的容器之後，加上容器自己的 2rem 內距）
const BLEED = "lg:-mr-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))]";

function Year({ year }: { year: string }) {
  return (
    <p
      aria-hidden="true"
      className="font-bodoni text-[3rem] leading-none font-normal tracking-tight text-stage-cream lg:text-[6.5rem]"
    >
      <span className="text-stage-cream/30">{year.slice(0, 2)}</span>
      {year.slice(2)}
    </p>
  );
}

// 節點：最新的一筆是雙圈，其餘是小圓。線走到才填上橘色
function Node({ major }: { major: boolean }) {
  const viewport = { once: true, margin: "0px 0px -35% 0px" } as const;
  if (major) {
    return (
      <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full border border-stage-accent bg-stage-ink">
        <motion.span
          data-node
          className="h-[10px] w-[10px] rounded-full"
          initial={{ backgroundColor: "#120e0c", scale: 0.6 }}
          whileInView={{ backgroundColor: "#f0824a", scale: 1 }}
          viewport={viewport}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </span>
    );
  }
  return (
    <motion.span
      data-node
      className="block h-[13px] w-[13px] rounded-full border-[1.5px] border-stage-cream"
      initial={{ backgroundColor: "#120e0c" }}
      whileInView={{ backgroundColor: "#f0824a", borderColor: "#f0824a" }}
      viewport={viewport}
      transition={{ duration: 0.4, ease: "easeOut" }}
    />
  );
}

function Photo({ img, sizes }: { img: HostPhoto; sizes: string }) {
  return (
    <Image
      src={img.src}
      alt={img.alt}
      width={img.w}
      height={img.h}
      sizes={sizes}
      className="block h-auto w-full"
      style={{ filter: FILTER }}
    />
  );
}

function EntryText({ entry }: { entry: TimelineEntry }) {
  return (
    <div className="max-w-[46rem] lg:pt-[33px]">
      <h2 className="font-serifb text-xl leading-snug text-balance text-stage-cream md:text-3xl md:leading-tight lg:text-[2rem]">
        {entry.title}
      </h2>
      {entry.lines.length > 0 && (
        <ul className="mt-5 max-w-[34rem] md:mt-6">
          {entry.lines.map((l) => (
            <li key={l} className="border-t border-stage-line py-2.5 text-[15px] leading-relaxed text-stage-mute md:py-3 md:text-base">
              {l}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function EntryPhotos({ entry, index }: { entry: TimelineEntry; index: number }) {
  const { photos } = entry;
  if (!photos) return null;
  const biggest = index === 0;
  return (
    <div className="mt-10 md:mt-12">
      {/* 最大的舞台：往左壓過脊線 40px、往右出血到視窗邊，只留左側兩個圓角 */}
      <Curtain
        className={`overflow-hidden rounded-[24px] border border-stage-line md:rounded-[28px] ${
          biggest ? `lg:-ml-10 lg:rounded-r-none lg:border-r-0 ${BLEED}` : "lg:ml-0 lg:max-w-[560px]"
        }`}
      >
        <Photo
          img={photos.main}
          sizes={biggest ? "(min-width: 1280px) 1000px, (min-width: 1024px) 70vw, 90vw" : "(min-width: 1024px) 560px, 90vw"}
        />
      </Curtain>

      {photos.small.length > 0 && (
        <div className="mt-6 grid items-start gap-6 sm:grid-cols-2 sm:gap-8 md:mt-8">
          {photos.small.map((p, i) => (
            <Curtain
              key={p.src}
              delay={i * 0.15}
              className={`overflow-hidden rounded-[24px] border border-stage-line md:rounded-[28px] ${i % 2 === 1 ? "sm:mt-14" : ""}`}
            >
              <Photo img={p} sizes="(min-width: 1280px) 420px, (min-width: 640px) 40vw, 90vw" />
            </Curtain>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Timeline({ entries }: { entries: readonly TimelineEntry[] }) {
  const ref = useRef<HTMLDivElement>(null);
  // 整條時間軸捲過畫面 65% 的位置時，橘線從頭長到尾
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });

  return (
    <div ref={ref} className="relative">
      {/* 脊線：1px 底線＋2px 橘色進度線；尾端漸隱 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[calc(2.5rem+24px)] bottom-0 left-[11px] z-0 w-[2px] -translate-x-1/2 lg:top-[calc(4rem+52px)] lg:left-[332px]"
        style={{
          maskImage: "linear-gradient(to bottom, #000 calc(100% - 4rem), transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 calc(100% - 4rem), transparent)",
        }}
      >
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-stage-line" />
        <motion.div data-spine className="absolute inset-0 origin-top bg-stage-accent" style={{ scaleY: scrollYProgress }} />
      </div>

      <ol>
        {entries.map((entry, i) => (
          <li
            key={entry.year}
            className="relative py-10 pl-9 lg:grid lg:grid-cols-[300px_64px_minmax(0,1fr)] lg:py-16 lg:pl-0"
          >
            {/* 節點：垂直位置對齊年份的中心 */}
            <span
              aria-hidden="true"
              className="absolute top-[calc(2.5rem+24px)] left-[11px] z-10 -translate-x-1/2 -translate-y-1/2 lg:top-[calc(4rem+52px)] lg:left-[332px]"
            >
              <Node major={i === 0} />
            </span>

            <div className="lg:col-start-1 lg:text-right">
              <div className="mb-4 lg:sticky lg:top-28 lg:mb-0">
                <Reveal y={14}>
                  <span className="sr-only">{entry.year}</span>
                  <Year year={entry.year} />
                </Reveal>
              </div>
            </div>

            <div className="relative z-[1] lg:col-start-3">
              <Reveal>
                <EntryText entry={entry} />
              </Reveal>
              <EntryPhotos entry={entry} index={i} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
