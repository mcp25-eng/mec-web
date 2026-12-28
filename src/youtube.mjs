// YouTube kanalının herkese açık RSS akışından videoları alır.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const SNAPSHOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data', 'youtube.json');

const unxml = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
const tag = (s, t) => { const m = s.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return m ? unxml(m[1]).trim() : ''; };

// "05:30 Konu" veya "1:02:10 - Konu" satırları
const CH = /^\s*[([]?((?:\d{1,2}:)?\d{1,2}:\d{2})[)\]]?\s*[-–—:|.]?\s*(.+)$/;
export const toSec = (t) => String(t).split(':').reduce((s, x) => s * 60 + (parseInt(x, 10) || 0), 0);
export function parseChapters(text) {
  const list = String(text || '').split(/\n+/).map((l) => l.match(CH)).filter(Boolean)
    .map((m) => ({ t: m[1], title: m[2].trim() })).filter((c) => c.title && !/^https?:/.test(c.title));
  return list.length >= 2 ? list : [];
}

function clean(desc) {
  const body = desc.split(/\n\s*(?:Resmi Web|Sosyal Medya|Web ?site)/i)[0];
  return body
    .split(/\n+/)
    .map((l) => l.replace(/https?:\/\/\S+/g, '').replace(/(^|\s)#[\p{L}\p{N}_]+/gu, '').trim())
    .filter(Boolean)
    .join('\n\n');
}

function short(text) {
  const one = text.replace(/\s+/g, ' ').trim();
  if (one.length <= 160) return one;
  const cut = one.slice(0, 160);
  const dot = cut.lastIndexOf('. ');
  return dot > 80 ? cut.slice(0, dot + 1) : cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '…';
}

export function parseFeed(xml) {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const raw = tag(e, 'media:description');
    const chapters = parseChapters(raw);
    const about = clean(chapters.length ? raw.split('\n').filter((l) => !CH.test(l)).join('\n') : raw);
    const title = tag(e, 'title').replace(/\s*[|–-]\s*MEC(\s*Mecra)?\s*$/i, '').trim();
    return {
      id: tag(e, 'yt:videoId'),
      title,
      description: short(about) || `${title} – MEC Mecra yayını.`,
      about,
      ...(chapters.length ? { chapters } : {}),
      date: tag(e, 'published').slice(0, 10),
      category: /\/shorts\//.test(e) ? 'Kısa Video' : 'Yayın',
      short: /\/shorts\//.test(e),
    };
  }).filter((v) => v.id && v.title);
}

export async function fetchFeed(channelId) {
  const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, { signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error(`YouTube ${r.status}`);
  const list = parseFeed(await r.text());
  if (!list.length) throw new Error('YouTube akışı boş');
  return list;
}

export const readSnapshot = () => (fs.existsSync(SNAPSHOT) ? JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8')) : []);

export function merge(...lists) {
  const m = new Map();
  for (const l of lists) for (const v of l) {
    const filled = Object.fromEntries(Object.entries(v).filter(([, x]) => x !== '' && x != null && !(Array.isArray(x) && !x.length)));
    m.set(v.id, { ...m.get(v.id), ...filled });
  }
  const all = [...m.values()].filter((v) => !v.hidden);
  const longTitles = new Set(all.filter((v) => !v.short).map((v) => v.title.toLocaleLowerCase('tr')));
  // Aynı başlıklı uzun videosu olan kısa videoları tekrar göstermeyelim
  return all.filter((v) => !(v.short && longTitles.has(v.title.toLocaleLowerCase('tr')))).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}

export async function loadVideos(channelId, manual) {
  if (!channelId) return manual;
  let fresh = [];
  if (process.env.YOUTUBE_SYNC === '1') {
    try { fresh = await fetchFeed(channelId); } catch (e) { console.warn(`⚠ YouTube akışı alınamadı: ${e.message}`); }
  }
  return merge(readSnapshot(), fresh, manual);
}
