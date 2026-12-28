// YouTube kanalındaki videoları src/data/youtube.json dosyasına ekler.  Kullanım: npm run youtube
import fs from 'node:fs';
import { youtubeChannelId } from '../src/config.mjs';
import { fetchFeed, readSnapshot, merge, SNAPSHOT } from '../src/youtube.mjs';

const list = merge(readSnapshot(), await fetchFeed(youtubeChannelId));
fs.writeFileSync(SNAPSHOT, JSON.stringify(list, null, 2) + '\n');
console.log(`${list.length} video kaydedildi → src/data/youtube.json`);
