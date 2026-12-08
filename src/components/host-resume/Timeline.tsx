"use client";

import { motion, useScroll } from "motion/react";
import Image from "next/image";
import { Fragment, useRef } from "react";
import type { HostPhoto, TimelineEntry } from "@/constants/hostTsengTian";
import ClipVideo from "./ClipVideo";
import Reveal from "./Reveal";

// 版面尺寸（線和節點的位置要和年份字高對得上）：
// 電腦版：年份欄 260px | 線 64px | 內容；年份字高 88px，li 上方留 4rem → 年份中心在 4rem+44px
// 手機版：線在最左（11px），年份在內容上方；年份字高 60px，li 上方留 3rem → 年份中心在 3rem+30px

export function Year({ year }: { year: string }) {
  return (
    <p
      aria-hidden="true"
      className="text-5xl leading-none font-semibold tracking-tight text-stage-cream tabular-nums lg:text-[5.5rem]"
    >
      <span className="text-stage-cream/30">{year.slice(0, 2)}</span>
      {/* 年份區間（例：2019–2026）：電腦版年份欄只有 260px，放不下就在「–」後面換行 */}
      {year
        .slice(2)
        .split(/(?<=–)/)
        .map((part, i) => (
          <Fragment key={part}>
            {i > 0 && <wbr />}
            {part}
          </Fragment>
        ))}
    </p>
  );
}

// 節點：普通年份是小圓點；最新、最大的舞台（2026）是雙圈。線走到才填上橘色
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

function Photo({ img, className, sizes }: { img: HostPhoto; className?: string; sizes: string }) {
  return (
    <Image
      src={img.src}
      alt={img.alt}
      width={img.w}
      height={img.h}
      sizes={sizes}
      className={`block h-auto w-full ${className ?? ""}`}
    />
  );
}

// 標題的換行（Rice 2026-12-08：手機上「第一次主持國際賽：傳／說對決 APL」斷在詞中間，「滑到就受不了」）：
// 「：」後面一定換行；用「，」分開的每一段盡量不拆開，放不下才整段掉到下一行。
// 窄螢幕整段放不下、一定要拆的時候，這些詞也不從中間斷（例：不會斷成「傳說／對決」「《寶島／神很大》」）。
const KEEP_TOGETHER = /(傳說對決|《[^》]+》|總決賽|總冠軍賽|職業聯賽|國際賽|大巨蛋)/;

function TitleText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(?<=：)/).map((row) => (
        <span key={row} className="block">
          {row.split(/(?<=，)/).map((seg) => (
            <span key={seg} className="inline-block">
              {seg.split(KEEP_TOGETHER).map((part, i) =>
                i % 2 === 1 ? (
                  <span key={`${part}-${i}`} className="whitespace-nowrap">
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}

function EntryBody({ entry }: { entry: TimelineEntry }) {
  const { title, intro, lines, photos, video } = entry;

  // 有照片的年份：大圓角區塊，照片（或影片）貼齊上緣，文字在下方
  if (photos) {
    // 有影片時影片放最上面，原本的大照片往下排到小照片的第一張（整列寬）
    const lower = video ? [photos.main, ...photos.small] : photos.small;
    return (
      <div className="max-w-[860px] overflow-hidden rounded-[32px] bg-stage-ink-2 md:rounded-[40px]">
        {video ? (
          <ClipVideo {...video} className="aspect-video object-cover" />
        ) : (
          <Photo
            img={photos.main}
            sizes="(min-width: 1280px) 860px, (min-width: 1024px) 60vw, 90vw"
            className="aspect-[3/2] object-cover"
          />
        )}
        <div className="p-6 md:p-10 lg:p-12">
          <h2 className="font-stage text-xl leading-snug text-balance text-stage-cream md:text-4xl md:leading-tight">
            <TitleText text={title} />
          </h2>
          {intro && (
            <p className="mt-4 max-w-[38em] text-[15px] leading-[1.85] text-stage-cream/85 md:mt-6 md:text-lg md:leading-[1.8]">
              {intro}
            </p>
          )}
          <div className="mt-4 space-y-1 text-[15px] leading-relaxed text-balance text-stage-mute md:mt-5 md:space-y-1.5 md:text-lg">
            {lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          {lower.length > 0 && (
            <div className="mt-9 grid gap-3 sm:grid-cols-2 md:mt-10 md:gap-4">
              {lower.map((p, i) => {
                const wide = Boolean(video) && i === 0;
                return (
                  <div key={p.src} className={wide ? "sm:col-span-2" : undefined}>
                    <Photo
                      img={p}
                      sizes={
                        wide
                          ? "(min-width: 1280px) 780px, (min-width: 1024px) 55vw, 80vw"
                          : "(min-width: 1280px) 380px, (min-width: 640px) 40vw, 80vw"
                      }
                      className="rounded-[22px] md:rounded-[28px]"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 沒有照片的年份：純文字，標題第一行對齊年份中心
  return (
    <div className="max-w-[860px] lg:pt-[25px]">
      <h2 className="font-stage text-xl leading-tight text-balance text-stage-cream md:text-3xl">
        <TitleText text={title} />
      </h2>
      {lines.length > 0 && (
        <div className="mt-2.5 space-y-1 text-[15px] leading-relaxed text-balance text-stage-mute md:text-lg">
          {lines.map((l) => (
            <p key={l}>{l}</p>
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
        className="pointer-events-none absolute top-[calc(2.5rem+24px)] bottom-0 left-[11px] z-0 w-[2px] -translate-x-1/2 lg:top-[calc(4rem+44px)] lg:left-[292px]"
        style={{
          maskImage: "linear-gradient(to bottom, #000 calc(100% - 4rem), transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 calc(100% - 4rem), transparent)",
        }}
      >
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-stage-line" />
        <motion.div data-spine className="absolute inset-0 origin-top bg-stage-accent" style={{ scaleY: scrollYProgress }} />
      </div>

      <ol>
        {entries.map((entry) => (
          <li
            key={entry.year}
            className="relative py-10 pl-9 lg:grid lg:grid-cols-[260px_64px_minmax(0,1fr)] lg:py-16 lg:pl-0"
          >
            {/* 節點：垂直位置對齊年份的中心 */}
            <span
              aria-hidden="true"
              className="absolute top-[calc(2.5rem+24px)] left-[11px] z-10 -translate-x-1/2 -translate-y-1/2 lg:top-[calc(4rem+44px)] lg:left-[292px]"
            >
              <Node major={Boolean(entry.photos)} />
            </span>

            <div className="lg:col-start-1 lg:text-right">
              <div className="mb-4 lg:sticky lg:top-28 lg:mb-0">
                <Reveal y={14}>
                  <span className="sr-only">{entry.year}</span>
                  <Year year={entry.year} />
                </Reveal>
              </div>
            </div>

            <div className="lg:col-start-3">
              <Reveal>
                <EntryBody entry={entry} />
              </Reveal>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
