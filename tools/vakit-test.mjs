// Yerel namaz vakti hesabını Aladhan (method=13) ile karşılaştırır.
import { vakitler, VAKITLER } from '../src/vakit.mjs';
import { cities } from '../src/data/cities.mjs';

const mins = (s) => { const [h, m] = s.slice(0, 5).split(':').map(Number); return h * 60 + m; };
let max = 0, sum = 0, n = 0;
for (const name of ['İstanbul', 'Hatay', 'Van', 'Sinop']) {
  const [, lat, lon] = cities.find((c) => c[0] === name);
  for (const mo of [1, 4, 6, 9, 12]) {
    const j = await (await fetch(`https://api.aladhan.com/v1/calendar/2027/${mo}?latitude=${lat}&longitude=${lon}&method=13&timezonestring=Europe/Istanbul`)).json();
    for (const day of [1, 15]) {
      const mine = vakitler(2027, mo, day, lat, lon);
      for (const [k] of VAKITLER) {
        const diff = Math.abs(mins(mine[k]) - mins(j.data[day - 1].timings[k]));
        max = Math.max(max, diff); sum += diff; n++;
        if (diff > 1) console.log(name, mo, day, k, mine[k], j.data[day - 1].timings[k]);
      }
    }
  }
}
console.log(`Karşılaştırma: ${n}, en büyük fark ${max} dk, ortalama ${(sum / n).toFixed(2)} dk`);
