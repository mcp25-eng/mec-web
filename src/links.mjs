// İç bağlantı haritası: ilgili sayfa blokları, makale içi otomatik bağlantılar ve benzer makaleler.
import { programs } from './config.mjs';

export const P = {
  namaz: ['/ibadet/namaz-nasil-kilinir/', 'Namaz nasıl kılınır?'],
  abdest: ['/ibadet/abdest-nasil-alinir/', 'Abdest nasıl alınır?'],
  gusul: ['/ibadet/gusul-abdesti-nasil-alinir/', 'Gusül abdesti nasıl alınır?'],
  teyemmum: ['/ibadet/teyemmum-nasil-yapilir/', 'Teyemmüm nasıl yapılır?'],
  zekat: ['/ibadet/zekat-nedir-kimlere-verilir/', 'Zekât nedir, kimlere verilir?'],
  fitre: ['/ibadet/fitre-nedir-kimlere-verilir/', 'Fitre nedir?'],
  vitir: ['/ibadet/vitir-namazi-nasil-kilinir/', 'Vitir namazı'],
  sehiv: ['/ibadet/sehiv-secdesi-nasil-yapilir/', 'Sehiv secdesi'],
  kaza: ['/ibadet/kaza-namazi-nasil-kilinir/', 'Kaza namazı'],
  sefer: ['/ibadet/yolculukta-namaz-seferilik/', 'Yolculukta namaz'],
  cenaze: ['/ibadet/cenaze-namazi-nasil-kilinir/', 'Cenaze namazı'],
  cuma: ['/ibadet/cuma-namazi-ve-cuma-gunu-adabi/', 'Cuma namazı'],
  nafile: ['/ibadet/nafile-namazlar-teheccud-duha-istihare/', 'Nafile namazlar'],
  hac: ['/ibadet/hac-ve-umre-nasil-yapilir/', 'Hac ve umre'],
  teravih: ['/dini-gunler/teravih-namazi-nasil-kilinir/', 'Teravih namazı'],
  bayram: ['/dini-gunler/bayram-namazi-nasil-kilinir/', 'Bayram namazı'],
  ramazan: ['/dini-gunler/ramazan-ayi-ve-oruc/', 'Ramazan ve oruç'],
  oruc: ['/dini-gunler/orucu-bozan-durumlar-ve-kaza-orucu/', 'Orucu bozan durumlar'],
  kandil: ['/dini-gunler/kandil-geceleri-ve-onemi/', 'Kandil geceleri'],
  kurban: ['/dini-gunler/kurban-ibadeti-ve-kurban-bayrami/', 'Kurban ibadeti'],
  hicri: ['/dini-gunler/hicri-takvim-ve-aylar-asure/', 'Hicri takvim'],
  namazDua: ['/dua-ve-zikir/namaz-dualari-okunusu-ve-anlami/', 'Namaz duaları'],
  zikir: ['/dua-ve-zikir/gunluk-zikirler-ve-dua-adabi/', 'Günlük zikirler'],
  kuranAdab: ['/kuran-i-kerim/kuran-okuma-adabi-ve-hatim/', 'Kur\'an okuma adabı'],
  iman: ['/temel-bilgiler/islamin-sartlari-ve-imanin-sartlari/', 'İslam\'ın ve imanın şartları'],
  siyer: ['/siyer/hz-muhammed-in-hayati/', 'Hz. Muhammed\'in hayatı'],
  sabir: ['/ahlak-ve-manevi-hayat/sabir-ve-tevekkul/', 'Sabır ve tevekkül'],
  ahlak: ['/ahlak-ve-manevi-hayat/guzel-ahlak-niyet-dogruluk-komsuluk/', 'Güzel ahlak'],
  vakit: ['/namaz-vakitleri/', 'Namaz vakitleri'],
  imsakiye: ['/ramazan-imsakiyesi/', 'Ramazan imsakiyesi'],
  kible: ['/kible-pusulasi/', 'Kıble pusulası'],
  takvim: ['/dini-gunler-takvimi/', 'Dini günler takvimi'],
  zekatH: ['/zekat-hesaplama/', 'Zekât hesaplama'],
  kazaH: ['/kaza-namazi-hesaplama/', 'Kaza namazı hesaplama'],
  hatim: ['/hatim-takip/', 'Hatim takip'],
  zikirmatik: ['/zikirmatik/', 'Zikirmatik'],
  kuran: ['/kuran/', 'Kur\'an-ı Kerim'],
  sureler: ['/kisa-sureler/', 'Namaz sureleri'],
  dualar: ['/dualar/', 'Dualar'],
  esma: ['/esmaul-husna/', 'Esmaül Hüsna'],
  sss: ['/soru-cevap/', 'Soru-Cevap'],
  sozluk: ['/sozluk/', 'İslami sözlük'],
  yasin: ['/kuran/yasin-suresi/', 'Yâsîn Suresi'],
  mulk: ['/kuran/mulk-suresi/', 'Mülk Suresi'],
  kehf: ['/kuran/kehf-suresi/', 'Kehf Suresi'],
  rahman: ['/kuran/rahman-suresi/', 'Rahmân Suresi'],
  fatiha: ['/kuran/fatiha-suresi/', 'Fâtiha Suresi'],
  bakara: ['/kuran/bakara-suresi/', 'Bakara Suresi'],
  programlar: ['/programlar/', 'Programlarımız'],
  hocalar: ['/hocalar/', 'Hocalarımız'],
  yayinlar: ['/yayinlar/', 'Yayınlarımız'],
  ramazanR: ['/ramazan/', 'Ramazan rehberi'],
  hocayaSor: ['/hocaya-soru-sor/', 'Hocaya soru sor'],
};

// Her sayfanın altında gösterilecek ilgili bağlantılar
const map = {
  namaz: ['abdest', 'namazDua', 'sureler', 'vakit', 'vitir', 'sehiv'],
  abdest: ['gusul', 'teyemmum', 'namaz', 'vakit'],
  gusul: ['abdest', 'teyemmum', 'namaz'],
  teyemmum: ['abdest', 'gusul', 'sefer', 'namaz'],
  zekat: ['zekatH', 'fitre', 'kurban', 'iman'],
  fitre: ['zekatH', 'zekat', 'ramazan', 'bayram'],
  vitir: ['namazDua', 'sehiv', 'teravih', 'nafile', 'kaza'],
  sehiv: ['namaz', 'vitir', 'namazDua', 'kaza'],
  kaza: ['kazaH', 'namaz', 'vitir', 'sefer'],
  sefer: ['kible', 'vakit', 'kaza', 'teyemmum', 'namaz'],
  cenaze: ['namazDua', 'yasin', 'abdest', 'namaz'],
  cuma: ['kehf', 'gusul', 'bayram', 'vakit', 'namaz'],
  nafile: ['vitir', 'namazDua', 'dualar', 'vakit'],
  hac: ['kurban', 'bayram', 'kible', 'iman'],
  teravih: ['ramazan', 'imsakiye', 'vitir', 'namazDua', 'hatim'],
  bayram: ['fitre', 'kurban', 'takvim', 'cuma', 'namazDua'],
  ramazan: ['ramazanR', 'imsakiye', 'teravih', 'oruc', 'fitre', 'bayram'],
  oruc: ['ramazan', 'imsakiye', 'fitre', 'teravih'],
  kandil: ['takvim', 'hicri', 'dualar', 'nafile'],
  kurban: ['bayram', 'hac', 'takvim', 'zekat'],
  hicri: ['takvim', 'kandil', 'ramazan', 'siyer'],
  namazDua: ['sureler', 'namaz', 'vitir', 'dualar', 'zikir'],
  zikir: ['zikirmatik', 'esma', 'dualar', 'namazDua'],
  kuranAdab: ['kuran', 'hatim', 'sureler', 'yasin'],
  iman: ['namaz', 'zekat', 'ramazan', 'hac', 'sozluk'],
  siyer: ['ahlak', 'hicri', 'kandil', 'iman'],
  sabir: ['ahlak', 'dualar', 'zikir', 'siyer'],
  ahlak: ['sabir', 'siyer', 'iman', 'zikir'],
  vakit: ['kible', 'imsakiye', 'namaz', 'namazDua', 'sefer'],
  imsakiye: ['ramazanR', 'vakit', 'ramazan', 'oruc', 'teravih', 'fitre'],
  kible: ['vakit', 'namaz', 'sefer', 'hac'],
  takvim: ['kandil', 'hicri', 'ramazan', 'bayram', 'kurban'],
  zekatH: ['zekat', 'fitre', 'kurban', 'ramazan'],
  kazaH: ['kaza', 'namaz', 'vitir', 'vakit'],
  hatim: ['kuran', 'kuranAdab', 'ramazan', 'yasin'],
  zikirmatik: ['zikir', 'esma', 'dualar', 'namazDua'],
  kuran: ['hatim', 'kuranAdab', 'sureler', 'yasin', 'mulk'],
  sureler: ['namazDua', 'namaz', 'kuran', 'kuranAdab'],
  dualar: ['namazDua', 'zikir', 'zikirmatik', 'esma'],
  esma: ['zikir', 'zikirmatik', 'dualar', 'iman'],
  sss: ['sozluk', 'namaz', 'abdest', 'ramazan'],
  sozluk: ['sss', 'iman', 'namaz', 'kuran'],
};

const extra = {
  '/temel-bilgiler/': ['sss', 'sozluk', 'esma', 'kuran'],
  '/ibadet/': ['vakit', 'kible', 'zekatH', 'kazaH', 'namazDua'],
  '/kuran-i-kerim/': ['kuran', 'hatim', 'sureler', 'yasin', 'mulk', 'kehf'],
  '/dua-ve-zikir/': ['dualar', 'zikirmatik', 'esma', 'sureler'],
  '/siyer/': ['hicri', 'ahlak', 'kandil', 'iman'],
  '/ahlak-ve-manevi-hayat/': ['dualar', 'zikir', 'siyer', 'sss'],
  '/dini-gunler/': ['ramazanR', 'takvim', 'imsakiye', 'fitre', 'hac'],
  '/yayinlar/': ['programlar', 'hocalar', 'namaz', 'kuran', 'sss'],
  '/canli-yayin/': ['programlar', 'hocalar', 'yayinlar', 'vakit', 'takvim'],
  '/programlar/': ['hocalar', 'yayinlar', 'kuran', 'siyer', 'sss'],
  '/hocalar/': ['programlar', 'hocayaSor', 'yayinlar', 'sss', 'kuran'],
  '/hocaya-soru-sor/': ['programlar', 'hocalar', 'sss', 'yayinlar'],
  '/ramazan/': ['imsakiye', 'ramazan', 'oruc', 'teravih', 'fitre', 'hatim'],
  '/ekip/': ['hocalar', 'programlar', 'sss'],
  ...Object.fromEntries(programs.map((p) => [`/programlar/${p.slug}/`, [...(p.related || []), 'hocalar']])),
};

const byUrl = { ...extra };
for (const [k, list] of Object.entries(map)) byUrl[P[k][0]] = list;

export function relatedLinks(url) {
  let keys = byUrl[url];
  if (!keys && url.startsWith('/kuran/') && url !== '/kuran/') keys = ['hatim', 'kuranAdab', 'yasin', 'mulk', 'kehf', 'rahman', 'bakara'];
  if (!keys && url.startsWith('/namaz-vakitleri/') && url !== '/namaz-vakitleri/') keys = ['kible', 'imsakiye', 'namaz', 'abdest', 'namazDua'];
  if (!keys && url.startsWith('/ramazan-imsakiyesi/') && url !== '/ramazan-imsakiyesi/') keys = ['ramazanR', 'oruc', 'teravih', 'fitre', 'hatim'];
  if (!keys && url.startsWith('/yayinlar/') && url !== '/yayinlar/') keys = ['programlar', 'hocalar', 'kuran', 'namaz', 'sss'];
  return (keys || []).map((k) => P[k]).filter((l) => l && l[0] !== url);
}

// Soru-Cevap sayfalarına eklenen makale bağlantıları
export const sssExtra = {
  'yolculukta-namaz-nasil-kilinir': ['sefer'],
  'kaza-namazi-nasil-kilinir': ['kaza', 'vitir'],
  'cenaze-namazi-nasil-kilinir': ['cenaze', 'namazDua'],
  'teyemmum-nasil-yapilir': ['teyemmum'],
  'gusul-abdesti-nasil-alinir': ['gusul'],
  'hayiz-halinde-namaz-ve-oruc': ['gusul', 'oruc'],
  'orucu-bozan-seyler': ['oruc', 'imsakiye'],
  'fidye-kimlere-gerekir': ['fitre', 'oruc'],
  'fitre-ne-zaman-verilir': ['fitre'],
  'kadir-gecesi-ne-zaman': ['kandil', 'teravih'],
  'zekat-kimlere-verilir': ['zekat'],
  'hatim-nasil-yapilir': ['kuranAdab', 'kuran'],
  'kurban-kimlere-vacip': ['bayram'],
  'gunde-kac-vakit-namaz-farzdir': ['vitir', 'namazDua'],
  'namazin-farzlari-kactir': ['sehiv', 'namazDua'],
  'cuma-namazi-kimlere-farzdir': ['bayram'],
  'namaz-sonrasi-tesbihat-nasil-yapilir': ['namazDua'],
};

// Makale gövdesinde ilk geçen kavramı ilgili sayfaya bağlar
const phrases = [
  ['sehiv secdesi', 'sehiv'], ['kaza namazı', 'kaza'], ['vitir namazı', 'vitir'], ['teravih namazı', 'teravih'],
  ['bayram namazı', 'bayram'], ['cenaze namazı', 'cenaze'], ['cuma namazı', 'cuma'], ['nafile namaz', 'nafile'],
  ['teyemmüm', 'teyemmum'], ['gusül', 'gusul'], ['boy abdesti', 'gusul'], ['abdest', 'abdest'],
  ['Sübhâneke', 'namazDua'], ['Ettehiyyâtü', 'namazDua'], ['Kunut', 'namazDua'],
  ['Fâtiha', 'fatiha'], ['fitre', 'fitre'], ['zekât', 'zekat'], ['kurban', 'kurban'],
  ['kıble', 'kible'], ['hicrî takvim', 'hicri'], ['hicri takvim', 'hicri'], ['kandil', 'kandil'],
  ['hatim', 'hatim'], ['Esmaül Hüsna', 'esma'], ['Ramazan', 'ramazan'], ['namaz vakit', 'vakit'],
  ['teravih', 'teravih'], ['vitir', 'vitir'], ['oruç', 'ramazan'], ['hac', 'hac'], ['umre', 'hac'],
  ['zikir', 'zikir'], ['sabır', 'sabir'], ['tevekkül', 'sabir'], ['güzel ahlak', 'ahlak'],
  ['imanın şartları', 'iman'], ['İslam\'ın şartları', 'iman'], ['nisap', 'zekatH'],
];

export function autoLink(html, self, limit = 5) {
  const used = new Set([self, ...[...html.matchAll(/href="([^"#]+)/g)].map((m) => m[1])]);
  const parts = html.split(/(<[^>]+>)/);
  const stack = [];
  let count = 0;
  const block = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'blockquote', 'table', 'strong', 'em', 'cite']);
  for (let i = 0; i < parts.length && count < limit; i++) {
    const s = parts[i];
    if (s.startsWith('<')) {
      const m = s.match(/^<(\/?)([a-z0-9]+)/i);
      if (m && block.has(m[2].toLowerCase())) m[1] ? stack.pop() : stack.push(m[2]);
      continue;
    }
    if (stack.length || !s.trim()) continue;
    for (const [ph, key] of phrases) {
      const url = P[key][0];
      if (used.has(url)) continue;
      const tail = ph === 'hac' ? '(?:c[ıa]|)' : '\\p{L}*';
      const re = new RegExp(`(^|[^\\p{L}])(${ph}${tail})(?!\\p{L})`, 'iu');
      const m = re.exec(s);
      if (!m) continue;
      const at = m.index + m[1].length;
      parts[i] = s.slice(0, at) + `<a href="${url}">${m[2]}</a>` + s.slice(at + m[2].length);
      used.add(url);
      count++;
      break;
    }
  }
  return parts.join('');
}

// Benzer makaleler: anahtar kelime ve başlık örtüşmesi + kategori
const words = (a) => new Set(`${a.title} ${a.keywords.join(' ')} ${a.summary}`.toLocaleLowerCase('tr').split(/[^\p{L}]+/u).filter((w) => w.length > 3 && !stop.has(w)).map((w) => w.slice(0, 5)));
const stop = new Set(['nasıl', 'nedir', 'nelerdir', 'hakkında', 'için', 'olan', 'adım', 'rehber', 'rehberi', 'kaç', 'kimlere', 'göre', 'olarak', 'yapılır', 'kılınır', 'alınır', 'hanefî', 'mezhebine']);
export function similar(a, all, n = 3) {
  const wa = words(a);
  const pinned = new Set(relatedLinks(a.url).map((l) => l[0]));
  return all
    .filter((x) => x.slug !== a.slug)
    .map((x) => {
      let s = x.category === a.category ? 1.5 : 0;
      if (pinned.has(x.url)) s += 6;
      for (const w of words(x)) if (wa.has(w)) s += 1;
      return { x, s };
    })
    .sort((p, q) => q.s - p.s)
    .slice(0, n)
    .map((p) => p.x);
}
