// 抓帳號 2 的 YouTube 頻道（@hbh_trip「RICE的旅遊娛樂研究」）最新的 Shorts，
// 給首頁「AI自動化社群更新」IG 那排下面的「YouTube Shorts」那一排用（Rice 2026-12-09：「在IG下方崁入帳號2的YT short」）。
// 用 YouTube 公開的 RSS，不需要金鑰、權杖：頻道的「只有 Shorts」播放清單 = UUSH + 頻道 ID 去掉開頭的 UC。
// GitHub Actions 每天台灣時間 08:00、12:00 跑。
// 輸出：src/constants/ytFeed.json（陣列，最多 4 支，新到舊）、public/images/yt/<影片ID>.jpg（直式封面）。
// 抓取失敗時：保留上一次的資料，不讓網站建置失敗。
import { downloadJpeg, saveFeed, warn } from "./social-lib.mjs";

const LABEL = "YouTube Shorts";
const COUNT = 4; // 一排 4 支，跟 IG 一樣
const CHANNEL_ID = "UCh4E8rmy9XChqNFTmbsXpsg"; // https://www.youtube.com/@hbh_trip
const FEED = `https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH${CHANNEL_ID.slice(2)}`;

/** RSS 裡的 &amp; 這類符號換回原本的字 */
const decode = (s) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&");

/** 抓 RSS 文字；YouTube 的 RSS 偶爾會回 404／500，隔幾秒再試，最多 3 次 */
async function getFeed() {
  let last = "";
  for (let i = 0; i < 3; i++) {
    if (i > 0) await new Promise((r) => setTimeout(r, 3000));
    try {
      const res = await fetch(FEED);
      if (res.ok) return await res.text();
      last = `HTTP ${res.status}`;
    } catch (e) {
      last = `連線失敗（${e.name}）`;
    }
  }
  throw new Error(last);
}

/** 直式封面（1080×1920）；沒有就退回一般縮圖 */
async function downloadCover(id) {
  try {
    return await downloadJpeg(`https://i.ytimg.com/vi/${id}/oar2.jpg`);
  } catch {
    return await downloadJpeg(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
  }
}

async function main() {
  let xml;
  try {
    xml = await getFeed();
  } catch (e) {
    return warn(LABEL, `${e.message}，沿用上一次的資料`);
  }

  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map(([, e]) => ({
      id: e.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1],
      title: decode(e.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "").trim(),
      timestamp: e.match(/<published>([^<]+)<\/published>/)?.[1],
    }))
    .filter((v) => v.id && v.title && v.timestamp)
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  // 先把封面全部下載好，成功了才換掉舊資料
  const videos = [];
  const images = new Map();
  for (const v of entries) {
    if (videos.length >= COUNT) break;
    try {
      const { data, width, height } = await downloadCover(v.id);
      images.set(`${v.id}.jpg`, data);
      videos.push({
        id: v.id,
        title: v.title,
        permalink: `https://www.youtube.com/shorts/${v.id}`,
        timestamp: v.timestamp,
        image: `/images/yt/${v.id}.jpg`,
        width,
        height,
      });
    } catch (e) {
      warn(LABEL, `影片 ${v.id} 的封面下載失敗（${e.message}），略過這支`);
    }
  }

  if (videos.length === 0) return warn(LABEL, "沒有找到公開的 Shorts，沿用上一次的資料");
  await saveFeed("yt", images, "ytFeed.json", videos);
  console.log(`${LABEL}：已更新 ${videos.length} 支（最新 ${videos[0].timestamp}）`);
}

await main();
