import { HOST_INTRO } from "@/constants/hostTsengTian";
import { HOST_HISTORY, HOST_HISTORY_OTHER, HOST_HISTORY_TITLE } from "@/constants/hostTsengTianHistory";
import { keepTogether } from "./keepTogether";

// 「過往主持經歷」：整份經歷用文字列出來（Rice 2026-12-08：「過往經歷也要列出」）。
// 故意不做動畫、不收合：每一筆都直接寫在頁面上，搜尋引擎和 AI 才讀得到。
// 版面：左邊年份（或分類），右邊清單；電腦版清單排兩欄，手機一欄。

function Group({ head, items }: { head: React.ReactNode; items: readonly string[] }) {
  return (
    <div className="grid gap-x-10 gap-y-3 border-b border-stage-line py-7 md:grid-cols-[132px_minmax(0,1fr)] md:py-9">
      <h3 className="text-[1.75rem] leading-none font-semibold tracking-tight text-stage-cream tabular-nums md:text-4xl">
        {head}
      </h3>
      <ul className="text-[15px] leading-relaxed text-stage-cream/85 md:columns-2 md:gap-x-10 md:text-base">
        {items.map((item) => (
          <li key={item} className="break-inside-avoid py-[5px] text-balance">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function History() {
  return (
    <section id="history" className="bg-stage-ink px-5 py-14 md:py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-stage text-3xl leading-tight text-stage-cream md:text-[2.5rem]">{HOST_HISTORY_TITLE}</h2>
        {/* 標題下面一段：尾牙、記者會這幾場的客戶名稱（Rice 2026-12-09：「把三段只留第三段，移至過往主持經歷」） */}
        <p className="mt-5 max-w-3xl text-[15px] leading-[1.85] text-pretty text-stage-cream/85 md:mt-6 md:text-base">
          {keepTogether(HOST_INTRO.historyNote, HOST_INTRO.keep)}
        </p>
        <div className="mt-8 border-t border-stage-line md:mt-10">
          {HOST_HISTORY.map((g) => (
            <Group
              key={g.year}
              head={
                <>
                  <span className="text-stage-cream/30">{g.year.slice(0, 2)}</span>
                  {g.year.slice(2)}
                </>
              }
              items={g.items}
            />
          ))}
          {HOST_HISTORY_OTHER.map((g) => (
            <Group
              key={g.label}
              head={<span className="font-stage text-xl font-normal tracking-normal md:text-2xl">{g.label}</span>}
              items={g.items}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
