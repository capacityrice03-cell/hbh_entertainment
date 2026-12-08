import Image from "next/image";
import Link from "next/link";
import { HOST, HOST_COMPANY_LOGO, HOST_CONTACT_QR, HOST_LEGAL_LINKS } from "@/constants/hostTsengTian";
import { SITE } from "@/constants/site";
import Reveal from "./Reveal";

/** A 版結尾區：同一個暖棕黑底，一條細線、一個標題、Email 和一小張 QR，不放公司資訊 */
export default function Closing() {
  const { email } = SITE.contact;

  return (
    <section id="contact" className="bg-stage-ink px-5 pt-6 pb-12 md:pt-10 md:pb-16 lg:px-8">
      <Reveal className="mx-auto max-w-4xl border-t border-stage-line pt-10 md:pt-14">
        {/* 公司 Logo 試過四個位置（QR 旁邊等高、頁尾置中、標題後面、電腦版中間欄），Rice 2026-12-09 最後：
            「這個logo位置太勉強了，先拿掉好了」→ 這一區不放 Logo。後來只留公司名稱的字，放在下面的頁尾（Colophon）。 */}
        <div className="grid gap-9 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
          <div>
            <h2 className="font-stage text-3xl leading-tight text-stage-cream md:text-[2.5rem]">{HOST.closingTitle}</h2>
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

          <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-3">
            {/* QR 圖可以點：手機沒辦法掃自己螢幕上的 QR，點了直接開 LINE 加好友。電腦版小一點（96px，Rice：「qrcode可以小一點」） */}
            <a
              href={HOST_CONTACT_QR.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block h-[112px] w-[112px] shrink-0 overflow-hidden rounded-[14px] bg-stage-cream lg:h-24 lg:w-24 lg:rounded-xl"
            >
              {/* 照頁面配色重畫的 QR（米白底、深棕圓點），圖本身四周已經留白，所以不再加內距。
                  sizes 故意寫大一倍：QR 要夠清楚才掃得到，讓瀏覽器拿大一級的縮圖 */}
              <Image src={HOST_CONTACT_QR.styledSrc} alt={HOST_CONTACT_QR.alt} fill sizes="256px" className="object-contain" />
            </a>
            <p className="text-sm text-stage-mute">{HOST_CONTACT_QR.caption}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/** 頁尾：公司名稱的字（只有中文和英文兩行，沒有彩色圖形；Rice 2026-12-09），下面兩個很小、很淡的連結 */
export function Colophon() {
  return (
    <footer className="bg-stage-ink pb-8 text-center text-xs text-stage-mute/80">
      <Link
        href={HOST_COMPANY_LOGO.href}
        className="mx-auto mb-5 block w-fit opacity-80 transition-opacity hover:opacity-100 md:mb-6"
      >
        <Image
          src={HOST_COMPANY_LOGO.src}
          alt={SITE.name}
          width={HOST_COMPANY_LOGO.w}
          height={HOST_COMPANY_LOGO.h}
          sizes="364px"
          className="h-9 w-auto md:h-10"
        />
      </Link>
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
