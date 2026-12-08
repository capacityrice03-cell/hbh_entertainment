import Image from "next/image";
import Link from "next/link";
import { HOST, HOST_COMPANY_LOGO, HOST_CONTACT_QR, HOST_LEGAL_LINKS } from "@/constants/hostTsengTian";
import { SITE } from "@/constants/site";
import Reveal from "./Reveal";

/** A 版結尾區：同一個暖棕黑底，一條細線、一個標題（後面接公司 Logo）、Email 和一小張 QR；公司資訊只有標題後面那個 Logo */
export default function Closing() {
  const { email } = SITE.contact;

  return (
    <section id="contact" className="bg-stage-ink px-5 pt-6 pb-12 md:pt-10 md:pb-16 lg:px-8">
      <Reveal className="mx-auto max-w-4xl border-t border-stage-line pt-10 md:pt-14">
        {/* 手機、平板：左邊文字（標題後面接 Logo）、QR 在下面或右邊。
            電腦（lg 以上）：三欄，左邊文字、中間 Logo、右邊 QR（Rice 2026-12-09：「電腦版的變成logo應該要在中間，qrcode可以小一點」）。
            第一版把 Logo 放在整個區塊的正中央，Rice：「LOGO位置不對，左右間距 還有上下的平衡」→ 改成：
            左右＝放在「左邊文字的右緣」和「QR 的左緣」正中間（兩邊空白一樣寬）；上下＝中心跟 QR 的中心同一條線。
            做法：左欄寬度跟著內容（auto）、中間欄吃掉剩下的（1fr）Logo 在裡面置中；QR 和 Logo 都貼第一列的底，Logo 比 QR 矮 16px 所以往上墊 8px。
            第二列只放「掃描加入 LINE」那行字（QR 那一塊在電腦版用 contents 拆開成兩個格子） */}
        <div className="grid gap-9 md:grid-cols-[1fr_auto] md:items-end md:gap-16 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:grid-rows-[1fr_auto] lg:gap-x-0 lg:gap-y-3">
          <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            {/* 標題後面接公司 Logo（電腦版不顯示這個，改用中間那一欄的）：比標題高一點、底部跟標題的字對齊，點了回官網首頁。
                mb 是把 Logo 底部從行框底往上推到字的底部；很窄的手機放不下時 Logo 會掉到下一行 */}
            <div className="flex flex-wrap items-end gap-x-3 gap-y-3 md:gap-x-6">
              <h2 className="font-stage text-3xl leading-tight text-stage-cream md:text-[2.5rem]">{HOST.closingTitle}</h2>
              <Link
                href={HOST_COMPANY_LOGO.href}
                className="mb-[5px] block shrink-0 transition-opacity hover:opacity-80 md:mb-[7px] lg:hidden"
              >
                <Image
                  src={HOST_COMPANY_LOGO.src}
                  alt={SITE.name}
                  width={HOST_COMPANY_LOGO.w}
                  height={HOST_COMPANY_LOGO.h}
                  sizes="212px"
                  className="h-12 w-auto max-w-none md:h-16"
                />
              </Link>
            </div>
            {/* 她的身分一行小字，下面是合作項目：五個半透明標籤，每個兩個字、一樣寬、排一列 */}
            <p className="mt-3 text-sm tracking-wide text-stage-mute md:mt-4 md:text-base">{HOST.roles}</p>
            <ul className="mt-4 grid w-fit grid-cols-5 gap-1.5 md:mt-5 md:gap-2.5">
              {HOST.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-stage-cream/20 bg-stage-cream/10 px-3 py-2.5 text-center text-sm leading-none whitespace-nowrap text-stage-cream/90 backdrop-blur-sm md:px-5 md:text-[15px]"
                >
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-sm text-stage-mute">Email</span>
              <a
                href={`mailto:${email}`}
                className="text-base break-all text-stage-cream underline decoration-stage-line underline-offset-4 transition-colors hover:decoration-stage-accent"
              >
                {email}
              </a>
            </p>
          </div>

          {/* 電腦版的 Logo：在中間欄置中，底部貼第一列的底再往上墊 8px（中心對齊 QR 的中心） */}
          <Link
            href={HOST_COMPANY_LOGO.href}
            className="col-start-2 row-start-1 mb-2 hidden self-end justify-self-center transition-opacity hover:opacity-80 lg:block"
          >
            <Image
              src={HOST_COMPANY_LOGO.src}
              alt={SITE.name}
              width={HOST_COMPANY_LOGO.w}
              height={HOST_COMPANY_LOGO.h}
              sizes="264px"
              className="h-20 w-auto max-w-none"
            />
          </Link>

          <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-3 lg:contents">
            {/* QR 圖可以點：手機沒辦法掃自己螢幕上的 QR，點了直接開 LINE 加好友。電腦版小一點（96px） */}
            <a
              href={HOST_CONTACT_QR.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block h-[112px] w-[112px] shrink-0 overflow-hidden rounded-[14px] bg-stage-cream lg:col-start-3 lg:row-start-1 lg:h-24 lg:w-24 lg:self-end lg:rounded-xl"
            >
              {/* 照頁面配色重畫的 QR（米白底、深棕圓點），圖本身四周已經留白，所以不再加內距。
                  sizes 故意寫大一倍：QR 要夠清楚才掃得到，讓瀏覽器拿大一級的縮圖 */}
              <Image src={HOST_CONTACT_QR.styledSrc} alt={HOST_CONTACT_QR.alt} fill sizes="256px" className="object-contain" />
            </a>
            <p className="text-sm text-stage-mute lg:col-start-3 lg:row-start-2">{HOST_CONTACT_QR.caption}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/** 頁尾：只有兩個很小、很淡的連結 */
export function Colophon() {
  return (
    <footer className="bg-stage-ink pb-8 text-center text-xs text-stage-mute/80">
      <nav className="flex justify-center gap-5">
        {HOST_LEGAL_LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="underline-offset-2 transition-colors hover:text-stage-cream hover:underline">
            {l.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
