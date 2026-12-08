import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/host-resume/Reveal";
import { HOST, HOST_CONTACT_QR, HOST_LEGAL_LINKS } from "@/constants/hostTsengTian";
import { SITE } from "@/constants/site";

// 票根缺口：圓形用米紙色蓋住票的邊，只留朝內的半圓（和數字那張票根同一個做法）
const NOTCH = "absolute h-5 w-5 rounded-full bg-stage-paper";

/** B 版結尾區：接在米紙區裡，一張深色的票，右邊是撕下來的票根（LINE QR），不放公司資訊 */
export default function Closing() {
  const { email } = SITE.contact;

  return (
    <section id="contact" className="bg-stage-paper px-5 pb-6 lg:px-8">
      <Reveal className="mx-auto max-w-3xl">
        <div className="grid rounded-[6px] bg-stage-ink text-stage-cream md:grid-cols-[1fr_auto]">
          <div className="p-7 md:p-10">
            <h2 className="font-serifb text-2xl leading-tight md:text-[2rem]">{HOST.cta}</h2>
            <p className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-bodoni text-base text-stage-mute italic">Email</span>
              <a
                href={`mailto:${email}`}
                className="text-[15px] break-all underline decoration-stage-line underline-offset-4 transition-colors hover:decoration-stage-accent md:text-base"
              >
                {email}
              </a>
            </p>
            <a
              href={`mailto:${email}?subject=${encodeURIComponent("合作洽詢")}`}
              className="mt-6 inline-block rounded-full bg-stage-accent px-6 py-2.5 text-sm font-semibold text-stage-ink transition-transform hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
            >
              寄信洽詢
            </a>
          </div>

          {/* 票根：手機在下面（上緣虛線），電腦在右邊（左緣虛線） */}
          <div className="relative flex items-center gap-4 border-t border-dashed border-stage-cream/25 px-7 py-6 md:flex-col md:justify-center md:gap-3 md:border-t-0 md:border-l md:px-10 md:py-10">
            <span aria-hidden="true" className={`${NOTCH} top-0 left-0 -translate-x-1/2 -translate-y-1/2`} />
            <span
              aria-hidden="true"
              className={`${NOTCH} top-0 right-0 translate-x-1/2 -translate-y-1/2 md:top-auto md:right-auto md:bottom-0 md:left-0 md:-translate-x-1/2 md:translate-y-1/2`}
            />
            <div className="relative h-[112px] w-[112px] shrink-0 overflow-hidden rounded-[6px] bg-white">
              <Image src={HOST_CONTACT_QR.src} alt={HOST_CONTACT_QR.alt} fill sizes="112px" className="object-contain p-1.5" />
            </div>
            <p className="text-sm text-stage-mute">{HOST_CONTACT_QR.caption}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/** 頁尾：只有兩個很小、很淡的連結（米紙底） */
export function Colophon() {
  return (
    <footer className="bg-stage-paper pt-6 pb-8 text-center text-xs text-stage-ink-mute">
      <nav className="flex justify-center gap-5">
        {HOST_LEGAL_LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="underline-offset-2 transition-colors hover:text-stage-ink-text hover:underline">
            {l.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
