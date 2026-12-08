import Image from "next/image";
import Curtain from "./Curtain";

const FILTER = "sepia(.1) saturate(.9) contrast(1.04)";

// 米紙轉場區：頂端大弧蓋在深色上，兩張直幅照片拱門裁切。沒有任何文字。
// 照片尺寸來自 public/images/hosts/tseng-tian/ 的原檔（1108×1477、1045×1567）
const ARCHES = [
  {
    src: "/images/hosts/tseng-tian/portrait-silver.jpg",
    w: 1108,
    h: 1477,
    alt: "曾甜穿銀色上衣，雙手抓著頭上的墨鏡，吐舌頭看向旁邊",
    pos: "50% 12%",
    offset: "",
  },
  {
    src: "/images/hosts/tseng-tian/portrait-studio.jpg",
    w: 1045,
    h: 1567,
    alt: "曾甜穿米色針織背心，坐在地板上側頭微笑",
    pos: "32% 22%",
    offset: "md:mt-24",
  },
] as const;

export default function PaperArch() {
  return (
    <section className="relative z-10 -mt-12 rounded-t-[56px] bg-stage-paper pt-20 pb-14 md:-mt-24 md:rounded-t-[120px] md:pt-32 md:pb-20">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-10 px-5 md:flex-row md:items-start md:justify-center md:gap-20 lg:px-8">
        {ARCHES.map((a, i) => (
          <Curtain
            key={a.src}
            delay={i * 0.18}
            className={`relative aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-t-[999px] rounded-b-[20px] border border-stage-ink-text/15 md:max-w-[380px] md:flex-1 ${a.offset}`}
          >
            <Image
              src={a.src}
              alt={a.alt}
              width={a.w}
              height={a.h}
              sizes="(min-width: 768px) 380px, 340px"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: a.pos, filter: FILTER }}
            />
          </Curtain>
        ))}
      </div>
    </section>
  );
}
