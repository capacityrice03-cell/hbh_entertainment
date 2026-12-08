// 主持人履歷頁：曾甜（預覽用）。
// 這裡的文字全部是草稿（Rice 還沒定稿），逐字來自「預覽文字.md」，改措辭要先問 Rice。
// 沒有放進來的：娛樂城、賭城節目、健康、年齡、感情等私人話題。

const IMG = "/images/hosts/tseng-tian";

export type HostPhoto = { src: string; w: number; h: number; alt: string };

export const HOST_PATH = "/hosts/tseng-tian/";

// 她本人的公開帳號和條目（2026-12-08 查證存在），給結構化資料的 sameAs 用
export const HOST_SAME_AS = [
  "https://www.instagram.com/sweety80419/",
  "https://www.facebook.com/sweety56123/",
  "https://zh.wikipedia.org/wiki/曾甜",
  "https://www.wikidata.org/wiki/Q65060318",
] as const;

export const HOST = {
  en: "HOST", // 草稿
  name: "曾甜", // 草稿
  titles: [
    "傳說對決職業聯賽官方主持人", // 草稿（她 IG 簡介原文）
    "三立台灣台《寶島神很大》主持人", // 草稿
    "夢想家啦啦隊 Formosa Sexy", // Rice 2026-12-08 選的寫法（她 IG 簡介有這一項）
  ],
  cta: "邀約主持", // 草稿
  photo: {
    src: `${IMG}/apl-2026.jpg`,
    w: 1567,
    h: 1045,
    alt: "曾甜戴著耳機麥克風，雙手在頭上比愛心",
  } satisfies HostPhoto,
} as const;

// 結尾區用：LINE QR 圖和官網「聯絡我們」區是同一張（src/components/sections/Contact.tsx）；
// 隱私權政策、服務條款的連結和字沿用官網頁尾（src/components/layout/Footer.tsx）。Email 用 SITE.contact.email。
export const HOST_CONTACT_QR = {
  src: "/images/line-qr-haobuhao.jpg",
  alt: "LINE 加好友 QR Code",
  caption: "掃描加入 LINE",
} as const;

export const HOST_LEGAL_LINKS = [
  { label: "隱私權政策", href: "/privacy/" },
  { label: "服務條款", href: "/terms/" },
] as const;

// 草稿
// Rice 2026-12-08 晚定的字，逐字照用。notes 是旁邊的小字，每一項不會被拆開換行。
export type HostStat = { value: number; suffix?: string; unit: string; label: string; notes?: readonly string[] };
export const HOST_STATS: readonly HostStat[] = [
  { value: 6, unit: "年", label: "傳說對決-官方賽事主持人！", notes: ["2020 年至今"] },
  { value: 7, unit: "年", label: "電視節目 寶島神很大主持人" },
  { value: 20, suffix: "+", unit: "場次", label: "傳說對決 海內外主持賽事與活動" },
  { value: 4, unit: "屆", label: "國際賽", notes: ["APL 2023", "AIC 2024", "APL 2025", "APL 2026"] },
];

// 她的社群（Rice 2026-12-08 提供帳號和追蹤數；FB 是把分享短網址解析後的粉專正式網址）
// card 是設計圖（去背照＋平台圖示＋手寫感數字）。追蹤數變了：改 count 和 alt，
// 再照「素材\_claude工作\host-resume\social-cards\README.md」重出圖，覆蓋 public 裡同名的檔。
export const HOST_SOCIALS = [
  {
    platform: "IG",
    name: "sweety80419",
    count: "21.9萬",
    href: "https://www.instagram.com/sweety80419/",
    card: {
      src: `${IMG}/social-ig-notext.png`,
      w: 1200,
      h: 900,
      alt: "曾甜 Instagram 帳號 sweety80419，追蹤 21.9萬",
    } satisfies HostPhoto,
  },
  {
    platform: "FB",
    name: "曾甜粉絲頁",
    count: "54萬",
    href: "https://www.facebook.com/sweety56123/",
    card: {
      src: `${IMG}/social-fb-notext.png`,
      w: 1200,
      h: 900,
      alt: "曾甜 Facebook 粉絲專頁「曾甜粉絲頁」，追蹤 54萬",
    } satisfies HostPhoto,
  },
] as const;

export type TimelineEntry = {
  year: string;
  /** 年份還沒確認時標註，畫面上年份照常顯示 */
  yearNote?: string;
  title: string;
  /** 其他行；原稿用「／」分隔的項目，這裡拆成一項一行 */
  lines: readonly string[];
  /** 有照片的年份才會做成大圓角區塊 */
  photos?: { main: HostPhoto; small: readonly HostPhoto[] };
};

// 新到舊，2026 在最上面。全部草稿。
export const HOST_TIMELINE: readonly TimelineEntry[] = [
  {
    year: "2026",
    title: "傳說對決十週年總決賽，台北大巨蛋",
    lines: ["傳說對決 APL 2026 國際賽，越南峴港", "傳說對決城市賽五站", "六都電競總決賽，連續第三年"],
    photos: {
      main: {
        src: `${IMG}/gcs-final-stage.jpg`,
        w: 1567,
        h: 1045,
        alt: "曾甜在傳說對決 GCS 總冠軍賽舞台訪問選手",
      },
      small: [
        {
          src: `${IMG}/apl-2026-grand-final.jpg`,
          w: 1567,
          h: 1045,
          alt: "曾甜在傳說對決 APL 2026 國際賽總決賽場館，伸手介紹後方的舞台",
        },
        {
          src: `${IMG}/major-six-2026.jpg`,
          w: 1567,
          h: 1045,
          alt: "曾甜在六都電競舞台上拿著麥克風，旁邊站著四位來賓",
        },
      ],
    },
  },
  {
    year: "2025",
    title: "傳說對決 APL 國際賽，泰國曼谷",
    // 第 2 行是配合照片加的（照片是 2025 夏季總冠軍賽，IG 2025-10-25 貼文寫的賽事名稱和場地），草稿
    lines: ["累計第 6 次主持職業聯賽總冠軍賽", "傳說對決 GCS 夏季職業聯賽總冠軍賽，台北和平籃球館"],
    photos: {
      main: {
        src: `${IMG}/gcs-2025-summer-throne.jpg`,
        w: 1567,
        h: 1045,
        alt: "曾甜穿白色禮服，坐在傳說對決 GCS 賽事舞台的藍色王座上",
      },
      small: [],
    },
  },
  {
    year: "2024",
    title: "傳說對決 AIC 國際賽，越南胡志明市",
    lines: ["台北國際電玩展 神魔之塔主舞台", "六都電競總決賽"],
  },
  {
    year: "2023",
    title: "第一次主持國際賽：傳說對決 APL，泰國曼谷",
    lines: ["劍湖山跨年晚會主持，連續第二年"],
  },
  {
    year: "2022",
    title: "劍湖山跨年晚會主持",
    lines: ["傳說對決夏季總決賽主持"],
  },
  {
    year: "2021",
    title: "第一次主持傳說對決夏季總決賽",
    lines: [],
  },
  {
    year: "2020",
    title: "加入傳說對決職業聯賽主持",
    lines: [],
  },
  {
    year: "2019",
    yearNote: "待確認",
    title: "加入三立《寶島神很大》主持群",
    lines: [],
  },
  {
    year: "2014",
    title: "離開台南的廟會舞台，北上發展",
    lines: [],
  },
];
