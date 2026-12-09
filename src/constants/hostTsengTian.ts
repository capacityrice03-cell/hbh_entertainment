// 主持人履歷頁：曾甜（預覽用）。
// 這裡的文字全部是草稿（Rice 還沒定稿），逐字來自「預覽文字.md」，改措辭要先問 Rice。
// 沒有放進來的：娛樂城、賭城節目、健康、年齡、感情等私人話題。

const IMG = "/images/hosts/tseng-tian";

export type HostPhoto = { src: string; w: number; h: number; alt: string };

export const HOST_PATH = "/sweety80419/";

// 她本人的公開帳號和條目（2026-12-08 查證存在），給結構化資料的 sameAs 用
export const HOST_SAME_AS = [
  "https://www.instagram.com/sweety80419/",
  "https://www.facebook.com/sweety56123/",
  "https://zh.wikipedia.org/wiki/曾甜",
  "https://www.wikidata.org/wiki/Q65060318",
] as const;

export const HOST = {
  en: "HOST", // 草稿
  // Rice 2026-12-08 深夜：HOST 旁邊加一個大一點、藝術字體的「主持人」（A 版），做成去背圖片（不嵌字型）。先試過滿黑體，Rice：「跟曾甜兩個字太搶了」，改用細線手寫的辰宇落雁體（OFL）。
  // 換字型、換字：素材/_claude工作/host-resume/font/make_label_image.py（preview 看全部候選，build <代號> 出圖），再複製到 public。
  roleImage: { src: `${IMG}/host-label.png`, w: 597, h: 199, alt: "主持人" } satisfies HostPhoto,
  name: "曾甜", // 草稿
  titles: [
    "傳說對決職業聯賽官方主持人", // 草稿（她 IG 簡介原文）
    "三立台灣台《寶島神很大》主持人", // 草稿
    "夢想家啦啦隊 Formosa Sexy", // Rice 2026-12-08 選的寫法（她 IG 簡介有這一項）
  ],
  // Rice 2026-12-08 深夜：A 版名字下面不放上面三行頭銜；這三個半透明標籤（逐字）放在最下面聯絡區「期待與您的合作」下方。
  // titles 還留著：B 版畫面、搜尋結果的頁面說明、結構化資料的職稱在用。
  // Rice 2026-12-08 深夜選的「版 3」：上面一行身分小字，下面五個兩個字的標籤（找她做什麼）。
  roles: "主持人・歌手・演員",
  tags: ["活動", "節目", "代言", "業配", "戲劇"],
  // A 版最下面聯絡區的標題（Rice 2026-12-08 深夜，逐字）。A 版名字下面的「邀約主持」按鈕已拿掉。
  closingTitle: "期待與您的合作",
  cta: "邀約主持", // 草稿。現在只有 B 版在用
  // A 版 IG／FB 兩張圖下面的按鈕，點了捲到最下面的聯絡區（Rice 2026-12-09 給的字，逐字）
  ctaInquiry: "主持/活動 邀約洽詢",
  // 按鈕做成圖片（Rice 2026-12-09：「按鈕設計小顆的做成和上方風格相符的圖片吧」）：跟上面 IG／FB 兩張圖同一套畫法
  // （同底色、同橘色）。圖是顯示大小的 3 倍。上面的 ctaInquiry 當圖片的替代文字（搜尋引擎、螢幕閱讀器讀這個）。
  // 改字或重出圖：素材/_claude工作/host-resume/social-cards/make_cta_button.py
  // 字體（Rice 2026-12-09 從對照表選「I」：「用i，底線重做」）：滿黑體，原本是清松手寫體。
  //   滿黑體的授權可以用在網站的「圖片」，不能當網頁字型載入，所以這句只能做成圖。
  // 箭頭（Rice：「加兩個向下的箭頭」→「箭頭改兩邊都有」）：字的左右兩邊各兩個手寫的向下箭頭。
  // 底線（Rice：「2底線顏色對調」）：兩段粗圓頭線，白字下面橘線、橘字下面白線。
  ctaInquiryImage: { src: `${IMG}/cta-inquiry.png`, w: 919, h: 175 },
  photo: {
    src: `${IMG}/apl-2026.jpg`,
    w: 1567,
    h: 1045,
    alt: "曾甜戴著耳機麥克風，雙手在頭上比愛心",
  } satisfies HostPhoto,
  // A 版首圖用的去背版（Rice 2026-12-09：「要把曾甜做去背啦」）：同一張照片、同樣大小，只留人物、背景透明，
  // 所以左右斜、放大縮小時只有人在動，不會有一整塊照片底跟著轉。上面的 photo（有背景的原圖）留給分享預覽圖、結構化資料和 B 版用。
  // 重做：素材/_claude工作/host-resume/cutouts/step3_hero_full.py
  photoCut: {
    src: `${IMG}/apl-2026-cut.png`,
    w: 1567,
    h: 1045,
    alt: "曾甜戴著耳機麥克風，雙手在頭上比愛心",
  } satisfies HostPhoto,
} as const;

// 結尾區用：LINE QR 是 Rice 的 LINE（Rice 2026-12-08 深夜指定；原圖和加好友網址在雲端
// 素材_claude03\素材_官網\素材_聯絡方式\「rice的line qrcode」），不再用官網「聯絡我們」區那張公司 LINE。
// href 是同一個 LINE 的加好友網址：手機沒辦法掃自己螢幕上的 QR，所以 A 版的 QR 圖可以直接點。
// 隱私權政策、服務條款的連結和字沿用官網頁尾（src/components/layout/Footer.tsx）。Email 用 SITE.contact.email。
// A 版另外有一張照頁面配色重畫的（Rice 2026-12-09：「那個qrcode你也能直接重製並配色吧？」）：styledSrc。
// 內容是同一個加好友網址（從原圖讀出來再重新產生），米白底、深棕圓點；做完再讀一次確認內容一樣、縮到 112px 也讀得到。
// 定位角不能改成橘色（縮小後讀不到）。重出圖：素材/_claude工作/host-resume/qr/make_qr.py。B 版還是用原圖 src。
export const HOST_CONTACT_QR = {
  src: `${IMG}/line-qr-rice.png`,
  styledSrc: `${IMG}/line-qr-rice-styled.png`,
  alt: "LINE 加好友 QR Code",
  caption: "掃描加入 LINE",
  href: "https://line.me/ti/p/pCq0Rt91QX",
} as const;

// 結尾區的公司 Logo（Rice 2026-12-09：「好不好娛樂的logo可以出現在最底下這邊，和qr code等大應該比例協調」）。
// 這是「A 版不放公司 Logo」的例外：只有最下面放一個，頁面其他地方照舊不放。
// 第一版放在 QR 右邊、跟 QR 等高，Rice 看了：「logo的高度比例好像跟旁邊的不太對，不要等大，拆開放」
// → 第二版獨立放在頁尾、置中，Rice：「底下logo加的好詭異好醜」「手機版加在與您合作後方，適中大小（可以稍小 但底部對齊）」
// → 第三版接在「期待與您的合作」標題後面、電腦版放中間欄；Rice 看了線上：「這個logo位置太勉強了，先拿掉好了」
// → 先拿掉。接著 Rice：「只留logo的中文和英文 這樣應該好擺放了吧」
// → 現在：只有「好不好娛樂／Haobuhao Entertainment」兩行字（從白字版 Logo 裁掉上面的彩色圖形），
//    小小一個放在頁尾、置中，在隱私權政策／服務條款上面，點了回官網首頁。
// 重裁：magick public\images\proposal\logo-light.png -crop 1225x316+0+430 +repage -trim +repage company-wordmark.png
export const HOST_COMPANY_LOGO = {
  src: `${IMG}/company-wordmark.png`,
  w: 1185,
  h: 262,
  href: "/",
} as const;

export const HOST_LEGAL_LINKS = [
  { label: "隱私權政策", href: "/privacy/" },
  { label: "服務條款", href: "/terms/" },
] as const;

// 草稿
// Rice 2026-12-08 晚定的字，逐字照用。notes 是旁邊的小字，每一項不會被拆開換行。
// Rice 2026-12-08 深夜再改：傳說對決的三個數字併成一整塊，共用一句小字；寶島神很大另外一塊。
export type HostStat = { value: number; suffix?: string; unit: string };
export const HOST_STATS_MAIN = {
  items: [
    { value: 6, unit: "年" },
    { value: 20, suffix: "+", unit: "場次" },
    { value: 4, unit: "屆國際賽" },
  ] as readonly HostStat[],
  // Rice 2026-12-08 深夜給的三行字，逐字（含 20"-26" 的寫法）。第一行、第二行各自一行。
  lines: ["傳說對決-官方賽事主持人", "20\"-26\"橫跨台灣、越南、泰國等海內外之賽事與活動"],
  // 第三行：「國際賽」後面直接接清單，每一項不會被拆開換行
  notesLabel: "國際賽",
  notes: ["APL 2023", "AIC 2024", "APL 2025", "APL 2026"],
} as const;
// 主持介紹的文字（A 版）。
// 經過（都是 Rice 2026-12-09）：先從三版裡選了一句定位 B → 看了預覽說跟數字下面那三行「整合就好，放在6年20+底下」
// → 再給了五點的寫法（每點前面一個點；第 4 點是 B 那句改短的，第 5 點是啦啦隊）。所以數字下面現在是五點（Stats.tsx）。
// lead＝B 那句完整版（用名字當主詞）。畫面上不顯示，只給結構化資料 Person 的 description 用。
// 三段介紹 Rice 選了版本1，後來說「把三段只留第三段，移至過往主持經歷」→ historyNote（History.tsx）。
// 尾牙、記者會的客戶名稱可以公開（Rice 2026-12-09）。活動名稱跟「過往主持經歷」清單同一種寫法。
// keep＝畫面上換行時不能被拆開的詞（只影響斷行位置，不改字）。
export const HOST_INTRO = {
  lead: "曾甜是活動主持人，主持尾牙、記者會、電競賽事與晚會，也是傳說對決官方賽事和三立《寶島神很大》的主持人。",
  // 數字下面第 4、5 點（Rice 2026-12-09 給的字，逐字；前 3 點是 HOST_STATS_MAIN 的 lines、notes）
  points: [
    // 第 4 點 Rice 2026-12-09 再改：原本「活動主持人，主持尾牙、記者會、電競賽事與晚會，三立《寶島神很大》的主持人」
    "電視節目主持人，記者會與尾牙、晚會等",
    "福爾摩沙夢想家啦啦隊 Formosa Sexy 成員",
  ],
  // 放在「過往主持經歷」標題下面的一段（原本三段介紹的第三段，Rice 2026-12-09：「把三段只留第三段，移至過往主持經歷」）
  historyNote:
    "曾甜主持過英威康科技 x 樺康智雲尾牙、成吉思汗尾牙晚宴、傳說對決 9 週年尋夢列車記者會、三國志戰略版四週年發佈會與劍湖山跨年晚會。",
  keep: [
    "電視節目主持人",
    "晚會等",
    "主持過",
    "《寶島神很大》",
    "的主持人",
    "電競賽事",
    "傳說對決",
    "福爾摩沙夢想家",
    "啦啦隊",
    "Formosa Sexy",
    "成員",
    "英威康科技",
    "樺康智雲",
    "成吉思汗",
    "尾牙晚宴",
    "9 週年",
    "尋夢列車",
    "三國志戰略版",
    "賽事與活動",
    "四週年",
    "發佈會",
    "劍湖山",
    "跨年晚會。",
    "記者會",
    "尾牙",
    "晚會",
  ],
} as const;
export const HOST_STATS_SIDE = {
  item: { value: 7, unit: "年" } as HostStat,
  label: "電視節目 寶島神很大主持人",
} as const;

// 她的社群（Rice 2026-12-08 提供帳號和追蹤數；FB 是把分享短網址解析後的粉專正式網址）
// card 是設計圖（去背照＋平台圖示＋手寫感數字）。追蹤數變了：改 count 和兩處 alt，
// 再照「素材\_claude工作\host-resume\social-cards\README.md」重出圖，覆蓋 public 裡同名的檔。
// layers 是同一張圖拆成三層（底、人物、數字和圖示），A 版用來做「人物彈入」；B 版用合好的 card。
export type HostSocialLayers = {
  base: string;
  person: string;
  num: string;
  /** 平台圖示自己一層（Rice 2026-12-09：「把它們各自做成，和人物的對向彈入」）：從人物的對面彈進來 */
  icon: string;
  /** 圖示的中心點（CSS transform-origin）：彈的時候以這一點放大縮小。數字來自 make_social_cards.py 印出的 center % */
  iconOrigin: string;
  w: number;
  h: number;
  alt: string;
  /** 人物從哪一邊進來：照片被裁切的那一邊 */
  enter: "right" | "bottom";
  /** 放大的基準點（CSS transform-origin），釘在被裁切的邊上 */
  origin: string;
};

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
    layers: {
      base: `${IMG}/social-ig-base.png`,
      person: `${IMG}/social-ig-person.png`,
      num: `${IMG}/social-ig-num.png`,
      icon: `${IMG}/social-ig-icon.png`,
      iconOrigin: "12.71% 16.94%",
      w: 1200,
      h: 900,
      alt: "曾甜 Instagram 帳號 sweety80419，追蹤 21.9萬",
      enter: "right",
      origin: "100% 100%",
    } satisfies HostSocialLayers,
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
    layers: {
      base: `${IMG}/social-fb-base.png`,
      person: `${IMG}/social-fb-person.png`,
      num: `${IMG}/social-fb-num.png`,
      icon: `${IMG}/social-fb-icon.png`,
      iconOrigin: "87.92% 16.11%",
      w: 1200,
      h: 900,
      alt: "曾甜 Facebook 粉絲專頁「曾甜粉絲頁」，追蹤 54萬",
      enter: "bottom",
      origin: "30% 100%",
    } satisfies HostSocialLayers,
  },
] as const;

export type TimelineEntry = {
  year: string;
  /** 年份還沒確認時標註，畫面上年份照常顯示 */
  yearNote?: string;
  title: string;
  /** 標題下面的一小段介紹（只有 A 版顯示，有照片的大區塊才放） */
  intro?: string;
  /** 其他行；原稿用「／」分隔的項目，這裡拆成一項一行 */
  lines: readonly string[];
  /** 有照片的年份才會做成大圓角區塊 */
  photos?: { main: HostPhoto; small: readonly HostPhoto[] };
  /** 這一年的影片（沒有聲音，捲到才自動播、重複播）。A 版放在區塊最上面，原本的大照片往下排；B 版不放 */
  video?: { src: string; poster: string; w: number; h: number; label: string };
};

// 新到舊，2026 在最上面。全部草稿。
export const HOST_TIMELINE: readonly TimelineEntry[] = [
  {
    year: "2026",
    title: "傳說對決十週年總決賽，台北大巨蛋",
    // Rice 2026-12-08 深夜給的重點，AI 補開頭的日期和賽事名稱、順句（Rice：「你可以補充、通順語句，我只是點出重點」）。
    // Rice 原話：「現場約7千名 刪除」「第一次辦在台北大巨蛋，賽事空前盛大」「曾甜主持功力紮實，在轉播台上，直播比賽的節奏拿捏得宜；」
    // 「賽後冠軍隊頒獎，甚至監聽耳機出了問題，仍臨危不亂，活動最需要的主持人特質，都在她身上了」。
    // 寫成整段、用名字當主詞，是要讓 AI 可以直接引用（Rice 看活動公司的主持人頁學的）。日期來源：4Gamers 報導。
    intro:
      "10 月 31 日，傳說對決職業聯賽總冠軍賽第一次辦在台北大巨蛋，賽事空前盛大。曾甜主持功力紮實，在轉播台上，直播比賽的節奏拿捏得宜。", // Rice 2026-12-09：「賽後冠軍隊頒獎時，監聽耳機甚至出了問題，仍臨危不亂。具備活動主持最需要的特質。」「這句先刪除好了，寫不順」→ 整句拿掉，前一句結尾的「；」改成「。」
    lines: ["傳說對決 APL 2026 國際賽，越南峴港", "傳說對決城市賽五站", "六都電競總決賽，連續第三年"],
    // Rice 2026-12-08 剪的主持精華（2026 大巨蛋那場，沒有聲音）。原檔在雲端 素材_claude03/素材_官網/素材_曾甜主頁/，
    // 轉檔做法見 素材/_claude工作/host-resume/video/README.md
    video: {
      src: "/videos/hosts/tseng-tian-dome-2026.mp4",
      poster: `${IMG}/dome-2026-poster.jpg`,
      w: 1280,
      h: 720,
      label: "曾甜主持傳說對決十週年總決賽的精華片段，沒有聲音",
    },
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
    // Rice 2026-12-08 深夜：「下一項是2019-2026三立電視台 電視節目寶島神很大  主持人」（接在 2020–2024 傳說對決後面）。
    // 節目名的書名號是 AI 加的。照片、影片等 Rice 給素材再放。開始年份（2019 或 2020）還是要請曾甜本人確認。
    year: "2019–2026",
    title: "三立電視台 電視節目《寶島神很大》主持人",
    lines: [],
  },
  {
    year: "2014",
    title: "離開台南的廟會舞台，北上發展",
    lines: [],
  },
];

// 2020–2024 的「橫跨多個國家」區塊（Rice 2026-12-08：左右無限滑動照片，文字濃縮主持經歷）。全部草稿。
// photos 是空的 → 頁面照舊（時間軸裡逐年列出 2024～2020）；有照片 → 這五年改成這個區塊，時間軸只留 2026、2025 和 2019、2014。
// 要補照片：往 photos 加 { src, w, h, alt }，照資料順序排列，建議 4 張以上（電腦寬螢幕才接得起來）。
/** 照片帶的一格：只有照片，或「照片＋她 IG 貼文的一句話」 */
export type EraPhoto = HostPhoto & {
  /** 貼文年月，例：2023.07 */
  date?: string;
  /** 賽事名稱（我們加的） */
  label?: string;
  /** 她貼文裡的原句 */
  quote?: string;
  /** 原貼文網址 */
  href?: string;
};

export const HOST_ERA = {
  id: "aov",
  years: "2020–2027", // Rice 2026-12-09 從「2020–2024」改的。注意：page.tsx 的 ERA_START／ERA_END（2020～2024）是決定時間軸哪幾年被這一塊取代，沒有跟著改
  title: "傳說對決官方賽事主持人", // 草稿
  intro:
    // Rice 2026-12-09 給的四行，一句一行（\n 會換行）。
    // 原本 AI 草稿是「…主持，隔年站上夏季總決賽舞台。2023 年…APL；2024 年…AIC。五年之間，主持的舞台從台灣延伸到泰國、越南。」
    // 第二句 Rice 再改：刪掉「第一次」，打的是「2023年於泰國曼谷主持APL。」；數字、英文和中文之間的空格是照前後兩句的寫法補的。
    // 最後一句的台灣、泰國、越南要加顏色（Rice：「台灣 泰國 越南 加顏色」）：用 [[ ]] 包起來，EraBand 會畫成橘色。
    // 「主持」和「APL」「AIC」中間是不換行空格（ ，看起來一樣）。
    "2020 年加入傳說對決職業聯賽主持。\n2023 年於泰國曼谷主持 APL。\n2024 年再到越南胡志明市主持 AIC。\n主持的舞台從[[台灣]]延伸到[[泰國]]、[[越南]]。",
  // 一句一行：窄手機放不下第二句時在「，」後面換行，不會只剩「APL。」一行
  introKeepPhrases: true,
  // 這個區塊只放傳說對決（Rice：「這邊2020-2024只是將同一個項目綜合」）；同期其他場次列在最下面的「過往主持經歷」。
  // Rice 2026-12-08 深夜：「只需要補充幾張精彩的圖文就好了，可以截圖包括文字，就做成輪播」。
  // 來源是她 IG（@sweety80419）2022–2024 的六篇貼文：照片是貼文的第一張，quote 是她貼文裡的原句
  // （只拿掉表情符號、主題標籤和中間幾行，沒有改字），label 是我們加的賽事名稱，href 連回原貼文。
  // 沒有直接放 IG 畫面截圖：截圖會帶到別人的留言，而且文字變成圖片，搜尋引擎讀不到。
  // 照片有主辦單位攝影師拍的，正式長期使用要請曾甜本人同意；2020、2021 還沒有照片。
  photos: [
    {
      src: `${IMG}/era/gcs-2022-summer-stage.jpg`,
      w: 1440,
      h: 960,
      alt: "曾甜穿白色禮服，靠在傳說對決 GCS 2022 夏季賽的獎盃旁",
      date: "2022.10",
      label: "GCS 夏季總冠軍賽",
      quote: "謝謝傳說對決 第二次主持總冠軍賽",
      href: "https://www.instagram.com/p/CjfKLeovd_m/",
    },
    {
      src: `${IMG}/era/gcs-2022-summer-backdrop.jpg`,
      w: 960,
      h: 1200,
      alt: "曾甜穿白色緞面禮服，站在活動背板前回頭",
      date: "2022.10",
      label: "GCS 夏季總冠軍賽",
      quote: "2022傳說對決GCS夏季總冠軍賽 一切很美好",
      href: "https://www.instagram.com/p/Cjh6u7PPD9H/",
    },
    {
      src: `${IMG}/era/apl-2023-bangkok.jpg`, // 原圖左右有白邊，已裁掉
      w: 801,
      h: 1200,
      alt: "曾甜穿白色平口禮服，在窗邊閉眼微笑",
      date: "2023.07",
      label: "APL 2023・泰國曼谷",
      quote: "我現在人在泰國主持傳說對決 APL2023超級職業聯賽 順利的話 要待上長達25天",
      href: "https://www.instagram.com/p/CuMl3IEvRu1/",
    },
    {
      src: `${IMG}/era/gcs-2023-summer-stage.jpg`,
      w: 1440,
      h: 958,
      alt: "曾甜在傳說對決 GCS 2023 夏季總冠軍賽舞台上拿著麥克風，旁邊是獎盃和另一位主持人",
      date: "2023.10",
      label: "GCS 夏季總冠軍賽",
      quote: "傳說對決GCS夏季職業聯賽圓滿落幕…非常開心自己持續有機會站上大舞台",
      href: "https://www.instagram.com/p/CyxIa_TvmMm/",
    },
    {
      src: `${IMG}/era/gcs-2024-spring.jpg`,
      w: 960,
      h: 1200,
      alt: "曾甜穿淺色紗裙禮服，站在傳說對決 GCS 總冠軍賽的場館裡",
      date: "2024.05",
      label: "GCS 春季總冠軍賽",
      quote: "傳說對決GCS職業聯賽總冠軍賽 美照Part 1",
      href: "https://www.instagram.com/p/C63JwZJvsrn/",
    },
    {
      src: `${IMG}/era/aic-2024-vietnam.jpg`,
      w: 960,
      h: 1200,
      alt: "曾甜穿黑色洋裝，站在越南胡志明市的街上",
      date: "2024.12",
      label: "AIC 2024・越南胡志明市",
      quote: "回台灣感受寒冷倒數三天…在這之前 我們隊伍要先拿冠軍喔",
      href: "https://www.instagram.com/p/DEFAxs6vQqD/",
    },
  ] as EraPhoto[],
};

// 寶島神很大的區塊，接在傳說對決後面（Rice 2026-12-08 深夜：「寶島神很大的也可以一起挑」「這些足夠了 推上去」）。
// 年份和標題是 Rice 給的（「2019-2026三立電視台 電視節目寶島神很大  主持人」，書名號是 AI 加的）。
// 注意：她 2022-10-21 的貼文寫「我才剛進來兩年」，照這句推是 2020 年加入，跟「2019」差一年，待曾甜本人確認。
// intro 是 AI 寫的草稿：民俗文化（她貼文「我們把民俗文化帶上金鐘舞台啦」）、金鐘獎（公視新聞網的第 57 屆得獎名單：生活風格節目獎 寶島神很大）。
// 五則圖文都是她 2022 年 10 月的 IG 貼文，做法同上面的 HOST_ERA。A 版時間軸不再顯示 HOST_TIMELINE 裡「2019–2026」那一筆（B 版還在用）。
export const HOST_ERA_SHOW = {
  id: "baodao",
  years: "2019–2027", // Rice 2026-12-09 從「2019–2026」改的
  // 這一塊取代 HOST_TIMELINE 裡年份是這個的那一筆（A 版時間軸不再顯示它；B 版還在用，年份沒改）
  timelineYear: "2019–2026",
  // 兩行是 Rice 2026-12-09 指定的排法（\n 會換行）：手機上原本斷成「…電視節目《／寶島神很大》主持人」，書名號被拆開
  title: "三立電視台 電視節目\n《寶島神很大》主持人",
  intro:
    // Rice 2026-12-09 看過，文字照用，只要求第一句後面換行（第二句放在下面的 highlight）
    "《寶島神很大》是三立台灣台的民俗文化外景節目，曾甜擔任主持人，跟著節目到各地廟宇出外景。",
  // Rice 2026-12-09：這一句「字體稍微放大 換顯眼的顏色」→ 獨立一行，字大一級、用頁面的橘色
  highlight: "2022 年節目獲得第 57 屆金鐘獎生活風格節目獎。",
  photos: [
    {
      src: `${IMG}/era/baodao-temple-night.jpg`,
      w: 1440,
      h: 960,
      alt: "曾甜穿紅色上衣，晚上站在廟前的噴水池邊",
      date: "2022.10",
      label: "金鐘獎入圍",
      quote: "我寶島神很大我驕傲！ 今年金鐘我也要沾個光一起走紅毯",
      href: "https://www.instagram.com/p/CjK77wiPv6b/",
    },
    // Rice 2026-12-09：「照片位置左右交換」→ 金鐘紅毯這張排到外景收工前面
    {
      src: `${IMG}/era/baodao-golden-bell-team.jpg`,
      w: 830,
      h: 656,
      alt: "曾甜和《寶島神很大》節目團隊走在第 57 屆金鐘獎的紅毯上",
      date: "2022.10",
      label: "第 57 屆金鐘獎・生活風格節目獎",
      quote: "我們寶島神很大得金鐘啦…真的謝謝那些打下江山的前輩，也辛苦現在整個節目團隊",
      href: "https://www.instagram.com/p/Cj-sN7IPk8m/",
    },
    {
      src: `${IMG}/era/baodao-wrap.jpg`,
      w: 960,
      h: 1200,
      alt: "曾甜穿黑色外套，手托著臉對鏡頭微笑",
      date: "2022.10",
      label: "外景收工",
      quote: "終於收工回家",
      href: "https://www.instagram.com/p/CjnBfPxPAgT/",
    },
    {
      src: `${IMG}/era/baodao-golden-bell-gown.jpg`,
      w: 960,
      h: 1200,
      alt: "曾甜穿黑色禮服，站在金鐘獎的獎座裝置旁",
      date: "2022.10",
      label: "第 57 屆金鐘獎",
      quote: "最近一直在穿典禮型禮服 這是昨日金鐘獎的扮相",
      href: "https://www.instagram.com/p/CkA4Z4tvJtH/",
    },
    {
      src: `${IMG}/era/baodao-cijin-tianhou.jpg`,
      w: 1440,
      h: 1080,
      alt: "曾甜穿藍色上衣，晚上站在高雄旗津天后宮前",
      date: "2022.10",
      label: "外景・高雄旗津天后宮",
      quote: "可愛ㄉ甜已經在旗津準備好 六日兩天超早起的硬仗了",
      href: "https://www.instagram.com/p/CkQSGBBPNNk/",
    },
  ] as EraPhoto[],
};

// 啦啦隊的區塊，接在寶島神很大後面（Rice 2026-12-09：「下一步做啦啦隊經歷」「放在節目主持人下方唷」「她最早加入時應該有PO文」）。
// 做法同上面兩個區塊：照片＋她 IG 貼文的原句（只拿掉表情符號、主題標籤和中間幾行）＋連回原貼文。
// title、intro 是 AI 寫的幾版裡 Rice 2026-12-09 選的（標題 A、介紹版 1：「1a版13可以」）；小標「總冠軍賽第七戰」Rice 說可以。
// years、highlight、其他幾張的 label 是 AI 寫的草稿，Rice 看過畫面沒有要改。
// 查證：2024-10-13 球隊官方 IG 歡迎文（背號 66、「首次跨足啦啦隊」）、TVBS 2024-10-15 開季記者會；
// 2025–26 球季總冠軍：她 2026-06-07 的貼文（照片背板寫 TPBL 2025-26 FINALS CHAMPIONS）、三立 2026-06-03。
// 球隊正式名稱是「福爾摩沙夢想家」（TPBL，主場台中）；下方經歷清單原本寫「台中夢想家啦啦隊」，Rice 2026-12-09 說一起改成「福爾摩沙夢想家啦啦隊」。
// 不放：她的病況（私人話題）。原圖和候選總覽在 素材/_claude工作/host-resume/ig/cheer/（sheet-1～3.jpg），
// 換照片改 export_public.py 的對照表再跑一次。
export const HOST_ERA_CHEER = {
  id: "cheer",
  years: "2024–2027", // Rice 2026-12-09 從「2024–2026」改的（現在這一季是 2026-2027 球季）
  title: "福爾摩沙夢想家啦啦隊 Formosa Sexy 成員", // 草稿
  intro:
    "2024 年 10 月，曾甜加入 TPBL 福爾摩沙夢想家的啦啦隊 Formosa Sexy，背號 66，第一次以啦啦隊成員的身分站上職籃球場，主持工作之外，持續在台中主場應援。", // 草稿
  highlight: "2025–26 球季，夢想家拿下 TPBL 總冠軍。", // 草稿
  photosLabel: "2024–2027 啦啦隊應援照片",
  // 順序是新到舊（跟上面兩個區塊相反）：Rice 2026-12-09 指定三張要在「主要位置」
  // （po5zt-2、DZe6EG7AfTZ-4、DejMiAOgXSu-4），輪播一開始看到的就是最前面幾張，所以把最新的排最前面。
  photos: [
    {
      // Rice 2026-12-09：「跟三上悠亞的事最新的」「po5zt-2這張」→ 她最新一則啦啦隊貼文（2026-11-30）裡的雙人合照。
      // 貼文文字沒有寫旁邊是誰；label 是 Rice 2026-12-09 給的字，逐字（含間隔點和空格），兩行也是 Rice 分的（\n 會換行）。
      // 第一版是「新球季開賽・與隊友 三上悠亞 · 隊長 梓梓同場應援」，Rice 改成現在這兩行。alt 沒寫名字。
      src: `${IMG}/era/cheer-2026-new-season.jpg`,
      w: 960,
      h: 1280,
      alt: "曾甜和一位啦啦隊隊友穿白綠色制服，背靠背看向鏡頭",
      // 這一張不放前面的年月（Rice 2026-12-09：「拿掉2026.11」，第一行已經有球季）。
      // 「同場應援」另起一行（Rice：「讓同場應援換行」）。
      // 「隊長」和「梓梓」中間是不換行空格（ ，看起來一樣）：手機放不下一行時不會把「隊長／梓梓」拆開
      label: "2026-2027新球季開賽\n曾甜與隊友 三上悠亞 · 隊長 梓梓\n同場應援",
      quote: "新一季籃球季終於輪到我開賽啦…好開心又看到很多熟悉面孔",
      href: "https://www.instagram.com/p/DgXM0KPo5zt/",
    },
    {
      // Rice 指定用這則貼文的第 4 張（DejMiAOgXSu-4）
      src: `${IMG}/era/cheer-2026-third-year.jpg`,
      w: 960,
      h: 1280,
      alt: "曾甜穿白色啦啦隊制服和百褶裙的形象照，一手拉著辮子、一手插腰",
      date: "2026.10",
      label: "第三年",
      quote: "加入夢想家的第三年開始 甜姨持續登錄中",
      href: "https://www.instagram.com/p/DejMiAOgXSu/",
    },
    {
      // Rice 指定的照片（DZe6EG7AfTZ-4），這則貼文是 2026-06-12
      src: `${IMG}/era/cheer-2026-finals-game7.jpg`,
      w: 960,
      h: 1280,
      alt: "曾甜和一位啦啦隊隊友穿白色上衣和短褲，在球場中央跳應援舞",
      date: "2026.06",
      label: "總冠軍賽第七戰",
      quote: "一系列第七戰冠軍賽當天的甜…很感謝讓我可以參與這一切 再說一次 夢想家總冠軍",
      href: "https://www.instagram.com/p/DZe6EG7AfTZ/",
    },
    {
      src: `${IMG}/era/cheer-2026-champions.jpg`,
      w: 960,
      h: 1280,
      alt: "曾甜在夢想家主場的總冠軍背板前張開雙手，空中飄著金色彩帶",
      date: "2026.06",
      label: "TPBL 2025–26 總冠軍",
      quote: "才加入夢想家第二年 就能一起參與到這麼榮耀的時刻…在主場拋下綠色彩帶那刻 真的感到好不可思議",
      href: "https://www.instagram.com/p/DZSI8B3Ac2p/",
    },
    {
      src: `${IMG}/era/cheer-2025-second-year.jpg`,
      w: 960,
      h: 1280,
      alt: "曾甜穿白色啦啦隊制服的形象照，一手插腰、一手比在臉旁",
      date: "2025.10",
      label: "TPBL 開季・第二年",
      quote: "TPBL籃球開季啦 夢想家啦啦隊第二年 請多指教",
      href: "https://www.instagram.com/p/DQBpnPiEa6d/",
    },
    {
      src: `${IMG}/era/cheer-2025-first-season.jpg`,
      w: 960,
      h: 1280,
      alt: "曾甜穿夢想家的白色球衣，把籃球舉在肩上",
      date: "2025.06",
      label: "第一個球季結束",
      quote: "對我來說，這也是第一次成為啦啦隊的一員，從緊張到投入，從學習到享受",
      href: "https://www.instagram.com/p/DKqgmnghtMd/",
    },
    {
      src: `${IMG}/era/cheer-2025-regular-season.jpg`,
      w: 960,
      h: 1199,
      alt: "曾甜穿黑色啦啦隊制服，在球場邊笑著伸手比向前方",
      date: "2025.04",
      label: "例行賽最後一場應援",
      quote: "這是例行賽最後上場應援 接下來就季後賽有沒有緣份再見嘍",
      href: "https://www.instagram.com/p/DIfhUEfB5Bt/",
    },
    {
      src: `${IMG}/era/cheer-2024-debut.jpg`,
      w: 960,
      h: 1200,
      alt: "曾甜穿白色啦啦隊制服，在夢想家主場的球場上拿著加油棒應援",
      date: "2024.10",
      label: "開幕戰・啦啦隊初登板",
      quote: "首先恭喜夢想家開幕戰二連勝啦～ 也是我的Formosa sexy夢想家啦啦隊初登板",
      href: "https://www.instagram.com/p/DBWMd9AP8FM/",
    },
  ] as EraPhoto[],
};

// 官網首頁「曾甜特區」（Rice 2026-12-09：「公司網站首頁開闢一區給曾甜，想要圖案超出按鈕框框的設計，加入呼吸感動態」）。
// 整塊是一顆大按鈕，點了到曾甜頁。畫面上的字只有三組，全部做成圖片（不嵌字型），都是曾甜頁／選單原本就有的字，
// 除了按鈕句「主持邀約 敲曾甜」（Rice 2026-12-09 從三版裡選了「主持邀約 找曾甜」，同一天再改一個字：「改一個字 主持邀約 敲曾甜」；另兩版是「看曾甜的主持經歷」「認識曾甜」）。
// 換字重出圖：素材/_claude工作/host-resume/social-cards/make_home_texts.py（改 NAME、CTA_WORDS），再把這裡的寬高改成腳本印出的數字。
export const HOME_FEATURE = {
  href: HOST_PATH,
  // 螢幕閱讀器、Google 讀的連結文字（圖片內的字都在這句裡）：標題「主持人」＋名字＋「活動/尾牙」＋按鈕句，都是畫面上的字
  label: "主持人 曾甜，活動/尾牙：主持邀約 敲曾甜",
  // 去背人物：cut-silver（銀色服裝、雙手扶頭上的墨鏡），裁掉透明邊
  person: { src: `${IMG}/home-person.png`, w: 900, h: 1013, alt: "曾甜，雙手扶著頭上的墨鏡" } satisfies HostPhoto,
  // 大名字拆成兩層，中間夾人物（Rice 2026-12-09：「甜字左右拆分成：舌(1),甘(2),曾甜本人圖(3)，做圖層分離：(2)最高>(3)>(1)最低」）。
  // nameBack＝只有「舌」（人物下面）；nameFront＝「曾」＋「甘」＋橘色筆刷（人物上面）。兩張同一個畫布大小，用同一組位置疊起來。
  // 「曾」和筆刷放上層是 AI 定的（Rice 只講了甜字的兩半）。
  // 重出：先 make_home_texts.py 出整張 home-name.png，再 make_home_name_layers.py 拆兩層（都在 素材/_claude工作/host-resume/social-cards/）
  nameBack: { src: `${IMG}/home-name-back.png`, w: 569, h: 365, alt: "" } satisfies HostPhoto,
  nameFront: { src: `${IMG}/home-name-front.png`, w: 569, h: 365, alt: "曾甜" } satisfies HostPhoto,
  cta: { src: `${IMG}/home-cta.png`, w: 473, h: 114, alt: "主持邀約 敲曾甜" } satisfies HostPhoto,
  // 框裡橘色的那行字：原本沿用曾甜頁的「主持人」藝術字，上方加了標題「主持人」後重複，
  // Rice 2026-12-09：「改成 活動/尾牙 換個字體」→ 滿黑體（Rice 買的商用授權，可用在網站上的圖片，不可當 Webfont），做成去背圖。
  // 重出：素材/_claude工作/host-resume/social-cards/make_home_role.py（字型對照圖 shots-home/role-fonts-sheet.png；字型是 AI 挑的，Rice 還沒確認）
  role: { src: `${IMG}/home-role.png`, w: 981, h: 203, alt: "活動/尾牙" } satisfies HostPhoto,
  // 區塊上方的標題（首頁各區共用的樣式：小英文＋大標＋三色短線）。Rice 2026-12-09：「上方要有一個這個設計：主持人」。
  // 英文小字「Host」取自曾甜頁的「HOST 主持人」（畫面上會顯示成大寫 HOST）；Rice 2026-12-09 看過說可以
  title: "主持人",
  titleEn: "Host",
  // 框的底圖（美編設計師用 PIL 畫的：紙質顆粒＋人物後面一塊手刷色塊 #261e19，圖裡沒有字）。
  // 重畫：素材\_claude工作\host-resume\social-cards\make_home_deco.py
  bgMobile: { src: `${IMG}/home-frame-bg-m.png`, w: 1095, h: 657, alt: "" } satisfies HostPhoto,
  bgDesktop: { src: `${IMG}/home-frame-bg-d.png`, w: 1746, h: 582, alt: "" } satisfies HostPhoto,
} as const;
