// Namaz vakti hesabı (Diyanet yöntemi: imsak 18°, yatsı 17°, asr-ı evvel ve temkin süreleri).
// Aladhan method=13 ile aynı parametreler kullanılır; il sayfalarındaki statik tablo için.
const R = Math.PI / 180;
const sin = (d) => Math.sin(d * R);
const cos = (d) => Math.cos(d * R);
const tan = (d) => Math.tan(d * R);
const asin = (x) => Math.asin(x) / R;
const acos = (x) => Math.acos(x) / R;
const atan2 = (y, x) => Math.atan2(y, x) / R;
const fix = (a, b) => ((a % b) + b) % b;

function sun(jd) {
  const D = jd - 2451545.0;
  const g = fix(357.529 + 0.98560028 * D, 360);
  const q = fix(280.459 + 0.98564736 * D, 360);
  const L = fix(q + 1.915 * sin(g) + 0.02 * sin(2 * g), 360);
  const e = 23.439 - 0.00000036 * D;
  const ra = fix(atan2(cos(e) * sin(L), cos(L)) / 15, 24);
  return { decl: asin(sin(e) * sin(L)), eqt: q / 15 - ra };
}

const fmt = (h) => {
  const m = Math.round(fix(h, 24) * 60) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

export const VAKITLER = [['Fajr', 'İmsak'], ['Sunrise', 'Güneş'], ['Dhuhr', 'Öğle'], ['Asr', 'İkindi'], ['Maghrib', 'Akşam'], ['Isha', 'Yatsı']];

export function vakitler(y, mo, d, lat, lon, tz = 3) {
  const jd = Date.UTC(y, mo - 1, d) / 86400000 + 2440587.5 - lon / 360;
  const noon = (t) => fix(12 - sun(jd + t).eqt, 24);
  const angle = (a, t, ccw) => {
    const { decl } = sun(jd + t);
    const T = acos((-sin(a) - sin(decl) * sin(lat)) / (cos(decl) * cos(lat))) / 15;
    return noon(t) + (ccw ? -T : T);
  };
  const asr = (t) => {
    const { decl } = sun(jd + t);
    return angle(-Math.atan(1 / (1 + tan(Math.abs(lat - decl)))) / R, t);
  };
  const off = tz - lon / 15;
  const r = {
    Fajr: angle(18, 5 / 24, true),
    Sunrise: angle(0.833, 6 / 24, true) - 7 / 60,
    Dhuhr: noon(12 / 24) + 5 / 60,
    Asr: asr(13 / 24) + 4 / 60,
    Maghrib: angle(0.833, 18 / 24) + 7 / 60,
    Isha: angle(17, 18 / 24),
  };
  return Object.fromEntries(Object.entries(r).map(([k, v]) => [k, fmt(v + off)]));
}
