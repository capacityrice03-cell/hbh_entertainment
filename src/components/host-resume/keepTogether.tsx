/**
 * 把句子切開，keep 裡的詞各自包起來不換行（《寶島神很大》、記者會這類不會被拆成兩行）。
 * 只影響畫面上斷行的位置，字一個都不改。數字區的定位句和「主持介紹」三段共用。
 */
export function keepTogether(text: string, keep: readonly string[]) {
  const escaped = keep.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text
    .split(new RegExp(`(${escaped.join("|")})`))
    .filter(Boolean)
    .map((part, i) =>
      keep.includes(part) ? (
        <span key={i} className="whitespace-nowrap">
          {part}
        </span>
      ) : (
        part
      ),
    );
}
