import { v } from './helpers.mjs';

const not = (konu) => `<p><em>Not: ${konu} ayrıntıları mezheplere göre farklılık gösterebilir. Burada Hanefî mezhebi esas alınmıştır. Kesin bilgi için Diyanet İlmihali'ne veya bir din görevlisine danışabilirsiniz.</em></p>`;

// Tarihli yazılar: yayın günü gelince siteye eklenir. Her gün bir yazı.
export const gunlukMakaleler = [
  {
    slug: 'ramazan-orucun-insani-terbiye-eden-hali',
    category: 'dini-gunler',
    title: 'Ramazan: Orucun İnsanı Terbiye Eden Hâli',
    description:
      'Ramazan orucu yalnızca aç kalmak değildir. Orucun takva, şükür ve irade terbiyesiyle bağını Bakara suresindeki ayetlerle anlatan bir yazı.',
    keywords: ['orucun önemi', 'ramazan orucu', 'orucun fazileti', 'takva', 'ramazan ayı'],
    date: '2026-12-30',
    author: 'İslam Köylü',
    summary: 'Orucun insanı terbiye eden yönü: takva, şükür, kolaylık ve Ramazan’ın Kur’an ayı oluşu.',
    body: `
<p>Ramazan, takvimde bir ay olarak görünür. Asıl yeri ise insanın içindedir. Sofra kurulur, ezan okunur, sahurda ışık yanar. Bunlar ayın dış yüzüdür. İç yüzü, Kur’an’ın oruç için koyduğu hedeftir: sakınmak, şükretmek ve Allah’ı yüceltmek.</p>
<p>Oruç, yalnızca aç kalmak değildir. Açlık bir vesiledir. Asıl iş, nefsi dizginlemek, dili korumak, bakışı ve kalbi terbiye etmektir. Kur’an bu ibadeti şöyle başlatır:</p>
${v('يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ كَمَا كُتِبَ عَلَى ٱلَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ', 'Ey iman edenler! Allah’a karşı gelmekten sakınmanız için oruç, sizden öncekilere farz kılındığı gibi, size de farz kılındı.', 'Bakara suresi, 183. ayet · Diyanet İşleri Başkanlığı meali')}
<p>Ayetin sonundaki ifade, orucun hikmetini açık eder: <em>lealleküm tettekûn</em> — umulur ki sakınırsınız. Takva, korkudan ibaret bir çekingenlik değildir. Takva, Allah’ın hududunu bilmek ve o hududa riayet etmektir. Oruç, bu bilinci her gün yeniden hatırlatır. İnsan yemeğe, suya, öfkeye ve boş söze yaklaşabilecekken geri durur. Bu geri duruş, iradenin terbiyesidir.</p>

<h2>Oruç Sayılı Günlerdedir</h2>
<p>Kur’an, orucun süresini de belirsiz bırakmaz:</p>
${v('أَيَّامًۭا مَّعْدُودَٰتٍۢ ۚ فَمَن كَانَ مِنكُم مَّرِيضًا أَوْ عَلَىٰ سَفَرٍۢ فَعِدَّةٌۭ مِّنْ أَيَّامٍ أُخَرَ ۚ وَعَلَى ٱلَّذِينَ يُطِيقُونَهُۥ فِدْيَةٌۭ طَعَامُ مِسْكِينٍۢ ۖ فَمَن تَطَوَّعَ خَيْرًۭا فَهُوَ خَيْرٌۭ لَّهُۥ ۚ وَأَن تَصُومُوا۟ خَيْرٌۭ لَّكُمْ ۖ إِن كُنتُمْ تَعْلَمُونَ', 'Oruç, sayılı günlerdedir. Sizden kim hasta, ya da yolculukta olursa, tutamadığı günler sayısınca başka günlerde tutar. Oruca gücü yetmeyenler ise bir yoksul doyumu fidye verir. Bununla birlikte, gönülden kim bir iyilik yaparsa o kendisi için daha hayırlıdır. Eğer bilirseniz oruç tutmanız sizin için daha hayırlıdır.', 'Bakara suresi, 184. ayet · Diyanet İşleri Başkanlığı meali')}
<p>Bu ayet, İslam’ın ibadetteki dengesini gösterir. Oruç farzdır; fakat hastalık, yolculuk ve güç yetirememe hâlinde ruhsat vardır. Din, insanı ezmek için gelmemiştir. Gücü yetene oruç, yetmeyene fidye, mazereti olana kaza yolu açılmıştır. “Oruç tutmanız sizin için daha hayırlıdır” cümlesi ise asıl tercihi hatırlatır: imkân varken ibadetten kaçmak değil, imkân varken onu eda etmek.</p>

<h2>Kur’an’ın İndirildiği Ay</h2>
<p>Ramazan’ın adı bir sonraki ayette geçer ve oruç bu aya bağlanır:</p>
${v('شَهْرُ رَمَضَانَ ٱلَّذِىٓ أُنزِلَ فِيهِ ٱلْقُرْءَانُ هُدًۭى لِّلنَّاسِ وَبَيِّنَٰتٍۢ مِّنَ ٱلْهُدَىٰ وَٱلْفُرْقَانِ ۚ فَمَن شَهِدَ مِنكُمُ ٱلشَّهْرَ فَلْيَصُمْهُ ۖ وَمَن كَانَ مَرِيضًا أَوْ عَلَىٰ سَفَرٍۢ فَعِدَّةٌۭ مِّنْ أَيَّامٍ أُخَرَ ۗ يُرِيدُ ٱللَّهُ بِكُمُ ٱلْيُسْرَ وَلَا يُرِيدُ بِكُمُ ٱلْعُسْرَ وَلِتُكْمِلُوا۟ ٱلْعِدَّةَ وَلِتُكَبِّرُوا۟ ٱللَّهَ عَلَىٰ مَا هَدَىٰكُمْ وَلَعَلَّكُمْ تَشْكُرُونَ', '(O sayılı günler), insanlar için bir hidayet rehberi, doğru yolun ve hak ile batılı birbirinden ayırmanın apaçık delilleri olarak Kur’an’ın kendisinde indirildiği Ramazan ayıdır. Öyle ise içinizden kim bu aya ulaşırsa onu oruçla geçirsin. Kim de hasta veya yolcu olursa tutamadığı günler sayısınca başka günlerde tutsun. Allah size kolaylık diler, zorluk dilemez. Bu da sayıyı tamamlamanız ve hidayete ulaştırmasına karşılık Allah’ı yüceltmeniz ve şükretmeniz içindir.', 'Bakara suresi, 185. ayet · Diyanet İşleri Başkanlığı meali')}
<p>Ramazan’ı diğer aylardan ayıran şey, yalnızca oruç değildir. Bu ay, Kur’an’ın indirildiği aydır. Oruç, vahyin ayına yakışan bir ibadettir. İnsan midesini boşaltırken zihnini ve kalbini Kur’an’a açmalıdır. Aksi hâlde Ramazan, açlık ve tokluk arasında geçen bir alışkanlığa döner.</p>
<p>Ayetin bir başka cümlesi de unutulmamalıdır: “Allah size kolaylık diler, zorluk dilemez.” Oruç zordur; fakat zorluk, ibadetin kendisinden değil, çoğu zaman bizim ölçüsüzlüğümüzden doğar. Sahuru abartmak, iftarı israfa çevirmek, gündüzü öfkeyle geçirmek orucu ağırlaştırır. Kolaylık, ibadeti terk etmek değildir. Kolaylık, ibadeti Allah’ın koyduğu sınır içinde tutmaktır.</p>

<h2>İmsak ile İftar Arası</h2>
<p>Orucun vakti de ayetle çizilmiştir:</p>
${v('وَكُلُوا۟ وَٱشْرَبُوا۟ حَتَّىٰ يَتَبَيَّنَ لَكُمُ ٱلْخَيْطُ ٱلْأَبْيَضُ مِنَ ٱلْخَيْطِ ٱلْأَسْوَدِ مِنَ ٱلْفَجْرِ ۖ ثُمَّ أَتِمُّوا۟ ٱلصِّيَامَ إِلَى ٱلَّيْلِ', 'Şafağın aydınlığı gecenin karanlığından ayırt edilinceye kadar yiyin, için. Sonra da akşama kadar orucu tam tutun.', 'Bakara suresi, 187. ayet · Diyanet İşleri Başkanlığı meali')}
<p>İmsak ile iftar arasındaki bu süre, günün tamamını kapsar. Oruç, niyetle başlar, akşamla tamamlanır. Bu disiplin, Müslümana zamanı öğretir. Sahur bir telaş değil, bir hazırlıktır. İftar bir yarış değil, bir şükür sofrasıdır. Şehrinize göre vakitler için <a href="/ramazan-imsakiyesi/">Ramazan imsakiyesine</a> bakabilirsiniz.</p>

<h2>Orucun Ahlaka Bakan Yüzü</h2>
<p>Orucun önemi, bedende görülen açlıkla sınırlı kalmaz. Oruç, zenginin yoksulu hatırlamasına, tokun açın hâlini anlamasına, dilin gıybetten çekilmesine, gözün harama kapanmasına vesile olur. Hadislerde oruçlunun yalanı ve kötü sözü bırakması emredilir; çünkü oruç, yalnızca mideyi değil, ahlakı da tutar. Aç kalıp kalbi kırmak, orucun suretini koruyup ruhunu zedelemektir.</p>
<p>Ramazan aynı zamanda ümmet ayıdır. Aynı vakitte milyonlarca insan aynı niyetle uyanır, aynı ezanla iftar eder. Bu birlik, ferdî bir ibadeti toplumsal bir rahmete çevirir. Fitre, zekât, sadaka ve iftar sofraları bu rahmetin görünen yüzüdür. Oruç tutan insan, kendi ihtiyacını kısarken başkasının ihtiyacını büyütmeyi öğrenir.</p>
<p>Bu ayın sonunda gelen bayram, orucun bittiğini değil, orucun kazandırdığı hâlin hayata taşınması gerektiğini bildirir. Ramazan’da korunan dil, bayramdan sonra da korunmalıdır. Ramazan’da açılan Kur’an, Şevval’de kapanmamalıdır. Çünkü ayetlerin hedefi bir ay süren açlık değil, sürekli bir sakınmadır.</p>
<p>Oruç, Allah’a ait bir ibadettir. İnsan onu gösteriş için tutarsa sevabını eksiltir. Gizlisiyle, niyetiyle ve sabrıyla tutarsa hem nefsini hem toplumunu güzelleştirir. Ramazan’ın asıl kazancı, iftar sofrasındaki çeşit değil; akşam ezanında kalpte beliren şükürdür.</p>
<p>Allah’ım, bizi Ramazan’a ulaştır. Orucumuzu kabul eyle. Bizi sakınanlardan, şükredenlerden ve Kur’an’la yol bulanlardan eyle.</p>
<p>Orucun şartları ve nasıl tutulacağı için <a href="/dini-gunler/ramazan-ayi-ve-oruc/">Ramazan ayı ve oruç</a> rehberine bakabilirsiniz.</p>
${not('Fidye ve kaza hükümlerinin')}
`,
    faq: [
      { q: 'Oruç yalnızca aç kalmak mıdır?', a: 'Hayır. Açlık bir vesiledir. Orucun asıl hedefi nefsi dizginlemek, dili korumak, bakışı ve kalbi terbiye etmektir.' },
      { q: 'Hasta veya yolcu oruç tutmak zorunda mıdır?', a: 'Bakara suresinin 184. ayetine göre hasta ve yolcu, tutamadığı günler sayısınca başka günlerde kaza eder. Oruca gücü yetmeyenler fidye verir.' },
      { q: 'Ramazan’ı diğer aylardan ayıran nedir?', a: 'Ramazan, Kur’an’ın indirildiği aydır. Oruç bu aya bağlanmıştır; ayın asıl kazancı açlık değil, sakınma ve şükürdür.' },
    ],
    sources: ['Bakara suresi, 183-185 ve 187. ayetler', 'Diyanet İşleri Başkanlığı meali', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'sahur-sunneti-ve-bereketi',
    category: 'dini-gunler',
    title: 'Sahur Nedir? Sahurun Sünneti ve Bereketi',
    description:
      'Sahur nedir, ne zaman yenir ve neden sünnettir? Sahurun bereketi, sahura kalkmanın adabı ve imsak vaktine dikkat edilmesi gerekenler.',
    keywords: ['sahur nedir', 'sahur sünneti', 'sahur vakti', 'sahurda ne yenir', 'imsak'],
    date: '2026-12-31',
    summary: 'Sahurun anlamı, sünnet oluşu, bereketi ve imsaktan önce sahuru bırakmanın önemi.',
    body: `
<p>Sahur, oruç tutacak kimsenin imsak vaktinden önce, gece kalkıp yediği yemektir. Ramazan gecelerinin kendine has bir bereketi vardır: evde ışık yanar, aile aynı sofrada toplanır, gün oruçla karşılanır. Sahur bu hazırlığın adıdır.</p>
<p>Peygamber Efendimiz (s.a.v.) sahuru teşvik etmiştir:</p>
${v('تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً', 'Sahur yapın, çünkü sahurda bereket vardır.', 'Buhârî, Savm; Müslim, Sıyâm')}
<p>Bu bereket yalnızca sofradaki nimet değildir. Sahur, oruçluya gün boyu güç verir, niyeti tazeler ve Müslümanı diğer ümmetlerden ayıran bir sünnettir. Bir başka rivayette Resûlullah (s.a.v.) şöyle buyurmuştur:</p>
${v('فَصْلُ مَا بَيْنَ صِيَامِنَا وَصِيَامِ أَهْلِ الْكِتَابِ أَكْلَةُ السَّحَرِ', 'Bizim orucumuzla Ehl-i kitabın orucu arasındaki fark, sahur yemeğidir.', 'Müslim, Sıyâm')}

<h2>Sahur Ne Zaman Yenir?</h2>
<p>Sahur, yatsıdan sonra ve imsaktan önce yenir. Sünnet olan, sahuru imsak vaktine yakın tutmaktır. Böylece oruçlu hem gece istirahat eder hem de günün başında azığını almış olur. İmsak girdikten sonra yemeye devam etmek orucu bozar. Şehrinizin imsak saatini <a href="/ramazan-imsakiyesi/">Ramazan imsakiyesinden</a> takip edebilirsiniz.</p>
${v('وَكُلُوا۟ وَٱشْرَبُوا۟ حَتَّىٰ يَتَبَيَّنَ لَكُمُ ٱلْخَيْطُ ٱلْأَبْيَضُ مِنَ ٱلْخَيْطِ ٱلْأَسْوَدِ مِنَ ٱلْفَجْرِ', 'Şafağın aydınlığı gecenin karanlığından ayırt edilinceye kadar yiyin, için.', 'Bakara suresi, 187. ayet')}

<h2>Sahurun Adabı</h2>
<ul>
  <li>Sahura niyetle kalkmak ve oruca kalben niyet etmek.</li>
  <li>Ölçülü yemek; mideyi tıka basa doldurmamak.</li>
  <li>Su içmeyi ihmal etmemek, tuzlu ve çok şekerli yiyeceklerden kaçınmak.</li>
  <li>Sahuru acele bir atıştırma değil, kısa bir sofra ve dua vakti bilmek.</li>
  <li>İmsaktan önce yemeyi bırakıp sabah namazına hazırlanmak.</li>
</ul>
<p>Sahura kalkamayan kimse oruç tutabilir. Sahur sünnettir; orucun farzı değildir. Fakat sahuru terk etmek, sünneti bırakmak ve günü daha zor geçirmek demektir. Uyanamayan kişi, imkânı varsa ailesinden birinin kendisini kaldırmasını isteyebilir.</p>

<h2>Sahurda Ne Yenmeli?</h2>
<p>Dinin sahur için belirlediği tek bir yemek yoktur. Ölçü, helal ve yeterli olandır. Gün boyu susatmayacak, mideyi yormayacak yiyecekler daha uygundur. Hurma, yoğurt, yumurta, çorba ve su gibi sade yiyecekler birçok kimseye yeter. Asıl olan, sahuru israfa çevirmemektir.</p>
<p>Sahurdan sonra oruç niyeti unutulmamalıdır. Ramazan orucunda niyet, Hanefî mezhebine göre imsaktan önce yapılabileceği gibi, zeval vaktinden önce de yapılabilir. Niyet kalple olur; “Bugün Ramazan orucunu tutmaya niyet ettim” diye düşünmek yeterlidir.</p>
<p>Orucun şartları için <a href="/dini-gunler/ramazan-ayi-ve-oruc/">Ramazan ayı ve oruç</a> yazısına bakabilirsiniz.</p>
${not('Sahur ve niyet vaktinin')}
`,
    faq: [
      { q: 'Sahura kalkmadan oruç tutulur mu?', a: 'Evet. Sahur sünnettir, orucun şartı değildir. Sahura kalkamayan kimse niyet ederek oruç tutabilir.' },
      { q: 'Sahur ne zamana kadar yenir?', a: 'Sahur, imsak vaktine kadar yenir. İmsak girdikten sonra yemek ve içmek orucu bozar.' },
      { q: 'Sahurda su içmek gerekir mi?', a: 'Sahurda su içmek oruçlunun gün boyu susuz kalmaması için önemlidir. Az ve sık su içmek daha uygundur.' },
    ],
    sources: ['Buhârî, Savm', 'Müslim, Sıyâm', 'Bakara suresi, 187. ayet', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'iftar-duasi-ve-iftar-adabi',
    category: 'dini-gunler',
    title: 'İftar Duası ve İftar Adabı: Oruç Nasıl Açılır?',
    description:
      'İftar duası nasıl okunur, oruç ne ile açılır ve iftarda nelere dikkat edilir? İftarı acele açmanın sünneti ve sofra adabı.',
    keywords: ['iftar duası', 'iftar adabı', 'oruç nasıl açılır', 'iftar vakti', 'hurma ile iftar'],
    date: '2027-01-01',
    summary: 'İftar duasının okunuşu ve anlamı, orucu hurma veya su ile açmak ve iftar sofrasının adabı.',
    body: `
<p>İftar, oruçlunun akşam ezanıyla orucunu açtığı andır. Gün boyu tutulan oruç, ezanla birlikte bir şükre dönüşür. İftar aceleyle yenilen bir öğün değil, sabrın ardından gelen bir nimettir.</p>
<p>Resûlullah (s.a.v.) iftarı geciktirmemeyi tavsiye etmiştir:</p>
${v('لَا يَزَالُ النَّاسُ بِخَيْرٍ مَا عَجَّلُوا الْفِطْرَ', 'İnsanlar iftarı çabuk tuttukları sürece hayır üzeredirler.', 'Buhârî, Savm; Müslim, Sıyâm')}
<p>İftarı hurma ile açmak sünnettir. Hurma bulunmazsa su ile açılır. Peygamberimiz (s.a.v.) orucunu namazdan önce birkaç yaş hurma ile, bulamazsa kuru hurma ile, onu da bulamazsa birkaç yudum su ile açardı.</p>

<h2>İftar Duası</h2>
<p>İftar ederken şu dua okunur:</p>
${v('ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ', 'Susuzluk gitti, damarlar ıslandı ve Allah dilerse ecir sabit oldu.', 'Ebû Dâvûd, Savm')}
<p>Yaygın olarak okunan bir başka dua da şudur:</p>
<blockquote class="verse"><p class="tr">Allah’ım! Senin rızan için oruç tuttum, sana inandım, sana güvendim ve senin rızkınla orucumu açtım.</p><cite>Ebû Dâvûd, Savm</cite></blockquote>
<p>Dua, orucun kabulü için bir yakarıştır. Asıl olan, iftarı Allah’ın verdiği nimet bilerek açmaktır.</p>

<h2>İftar Sofrasının Adabı</h2>
<ul>
  <li>Ezan okununca orucu açmak, yemeği namazdan sonraya bırakmamak; akşam namazını da geciktirmemek.</li>
  <li>Hurma veya su ile orucu açtıktan sonra yemeğe ölçülü geçmek.</li>
  <li>İsraftan kaçınmak, sofrada bulunan nimete şükretmek.</li>
  <li>İmkân varsa bir oruçluyu iftar ettirmek veya ihtiyaç sahibine ikram etmek.</li>
  <li>İftardan sonra yatsı ve teravih için hazırlanmak.</li>
</ul>
<p>Bir oruçluyu iftar ettirmenin sevabı büyüktür. Resûlullah (s.a.v.), bir oruçluyu iftar ettiren kimseye oruçlunun sevabı kadar sevap yazılacağını, oruçlunun sevabından da bir şey eksilmeyeceğini bildirmiştir.</p>
<p>İftar saati şehre göre değişir. Bugünün iftar vaktini <a href="/ramazan-imsakiyesi/">imsakiyeden</a>, orucun genel hükümlerini <a href="/dini-gunler/ramazan-ayi-ve-oruc/">Ramazan ve oruç</a> rehberinden öğrenebilirsiniz. Teravih için <a href="/dini-gunler/teravih-namazi-nasil-kilinir/">Teravih Namazı Nasıl Kılınır?</a> yazısına bakabilirsiniz.</p>
${not('İftar vakti ve namaz sırasının')}
`,
    faq: [
      { q: 'İftarda önce dua mı edilir, yemek mi yenir?', a: 'Ezan okununca önce hurma veya su ile oruç açılır, iftar duası okunur. Ardından akşam namazı kılınır; sofra namazdan sonraya bırakılabilir.' },
      { q: 'Hurma yoksa oruç ne ile açılır?', a: 'Sünnet olan, orucu hurma ile açmaktır. Hurma yoksa su ile açılır.' },
      { q: 'İftarı geciktirmek doğru mudur?', a: 'Hayır. Vakit girince iftarı acele açmak sünnettir. Ezan okunduktan sonra orucu gereksiz yere uzatmak uygun değildir.' },
    ],
    sources: ['Buhârî, Savm', 'Müslim, Sıyâm', 'Ebû Dâvûd, Savm', 'Tirmizî, Savm', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'oruc-ahlaki-dil-ve-goz',
    category: 'ahlak-ve-manevi-hayat',
    title: 'Oruç Ahlakı: Dili, Gözü ve Kalbi Korumak',
    description:
      'Oruç yalnızca yemekten kesilmek değildir. Yalan, gıybet ve kötü sözün orucun sevabını nasıl etkilediğini hadislerle anlatan bir yazı.',
    keywords: ['oruç ahlakı', 'oruç ve gıybet', 'orucun sevabı', 'yalan ve oruç', 'dil orucu'],
    date: '2027-01-02',
    summary: 'Oruçlunun dilini, gözünü ve kalbini koruması; yalan ve kötü sözün orucun ruhuna verdiği zarar.',
    body: `
<p>Oruç, mideyi aç bırakırken ahlakı tok tutmayı öğretir. İnsan yemekten ve içmekten kesilir; aynı gün içinde dili gıybete, gözü harama, kalbi öfkeye açık kalırsa oruç eksik kalır. Açlık, ibadetin görünen tarafıdır. Görünmeyen tarafı, kişinin kendini tutmasıdır.</p>
<p>Resûlullah (s.a.v.) bu hususu açıkça bildirmiştir:</p>
${v('مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالْعَمَلَ بِهِ فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ', 'Kim yalan söylemeyi ve yalanla iş görmeyi bırakmazsa, onun yemesini içmesini bırakmasına Allah’ın ihtiyacı yoktur.', 'Buhârî, Savm')}
<p>Bu hadis, orucun yalnızca bedene ait olmadığını gösterir. Yalan, iftira ve hile, aç kalınmış bir günü boşa çıkarabilir. Oruçlu, konuşurken de oruçlu olduğunu hatırlamalıdır.</p>

<h2>Gıybet ve Boş Söz</h2>
<p>Gıybet, bir kimsenin arkasından hoşlanmayacağı bir şeyi söylemektir. Oruçlu için gıybet, hem kul hakkıdır hem de ibadetin edebine aykırıdır. Gün boyu aç durup akşam birinin onurunu kırmak, orucun maksadıyla bağdaşmaz.</p>
<p>Peygamberimiz (s.a.v.) oruçluya bir ölçü daha koymuştur:</p>
${v('إِذَا كَانَ يَوْمُ صَوْمِ أَحَدِكُمْ فَلَا يَرْفُثْ وَلَا يَصْخَبْ فَإِنْ سَابَّهُ أَحَدٌ أَوْ قَاتَلَهُ فَلْيَقُلْ إِنِّي صَائِمٌ', 'Biriniz oruçlu olduğu gün kötü söz söylemesin, kavga etmesin. Biri ona söver veya çatarsa “Ben oruçluyum” desin.', 'Buhârî, Savm; Müslim, Sıyâm')}
<p>“Ben oruçluyum” demek, kavgadan çekilmektir. Bu söz, hem karşısındakine hem de kişinin kendisine bir hatırlatmadır.</p>

<h2>Göz, Kulak ve Kalp</h2>
<p>Oruç, gözü de kapsar. Harama bakmak, mahremiyeti çiğnemek ve başkasının kusurunu araştırmak, oruçlunun gününü kirletir. Kulak da böyledir: gıybeti dinlemek, onu söylemek kadar ağır bir vebaldir. Kalp ise orucun merkezidir. Kin, haset ve gösteriş, ibadeti içten zayıflatır.</p>
<p>Kur’an, orucun hedefini sakınmak olarak koyar. Sakınmak, yalnızca sofradan uzak durmak değil; Allah’ın yasakladığı her şeyden geri durmaktır. Bu yüzden Ramazan, ahlakın tazelendiği bir aydır.</p>

<h2>Oruçluyken Nelere Dikkat Edilir?</h2>
<ul>
  <li>Yalan, gıybet ve kırıcı sözden uzak durmak.</li>
  <li>Öfke anında “Ben oruçluyum” diyerek geri çekilmek.</li>
  <li>Gözü ve kulağı kötü sözden korumak.</li>
  <li>İnsanların kusurunu değil, kendi nefsini hesaba çekmek.</li>
  <li>İftardan sonra da aynı edebi sürdürmek.</li>
</ul>
<p>Güzel ahlakın günlük hayattaki yeri için <a href="/ahlak-ve-manevi-hayat/guzel-ahlak-niyet-dogruluk-komsuluk/">Güzel Ahlak</a> yazısına, orucun hükümleri için <a href="/dini-gunler/ramazan-ayi-ve-oruc/">Ramazan ve oruç</a> rehberine bakabilirsiniz.</p>
`,
    faq: [
      { q: 'Gıybet orucu bozar mı?', a: 'Gıybet orucu şeklen bozmaz; fakat orucun sevabını eksiltir ve kul hakkı doğurur. Oruçlu, dilini gıybetten korumalıdır.' },
      { q: 'Oruçluyken tartışılırsa ne yapılmalı?', a: 'Peygamberimiz (s.a.v.), oruçluya sataşılması hâlinde “Ben oruçluyum” demesini tavsiye etmiştir. Maksat, kavgaya karşılık vermemektir.' },
      { q: 'Yalan söylemek orucu bozar mı?', a: 'Yalan, yemek ve içmek gibi orucu bozan fiillerden değildir. Ancak hadiste, yalanı bırakmayanın aç kalmasının Allah katında bir değeri olmadığı bildirilmiştir.' },
    ],
    sources: ['Buhârî, Savm', 'Müslim, Sıyâm', 'Bakara suresi, 183. ayet', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'ramazanda-kuran-okumak',
    category: 'kuran-i-kerim',
    title: 'Ramazan’da Kur’an Okumak: Hatim ve Tilavet Adabı',
    description:
      'Ramazan neden Kur’an ayıdır? Bu ayda Kur’an okumanın fazileti, hatim yapmanın yolu ve tilavette dikkat edilecek edepler.',
    keywords: ['ramazanda kuran okumak', 'ramazan hatmi', 'kur’an tilaveti', 'hatim nasıl yapılır', 'mukabele'],
    date: '2027-01-03',
    summary: 'Ramazan’ın Kur’an ayı oluşu, hatim ve mukabele, günlük tilavet planı ve okuma adabı.',
    body: `
<p>Ramazan, Kur’an’ın indirilmeye başlandığı aydır. Bu yüzden oruç ile tilavet birbirini tamamlar. İnsan gündüz nefsini tutar, gece ve gündüz kalbini vahye açar. Kur’an’sız bir Ramazan, ayın yarısını eksik bırakır.</p>
${v('شَهْرُ رَمَضَانَ ٱلَّذِىٓ أُنزِلَ فِيهِ ٱلْقُرْءَانُ هُدًۭى لِّلنَّاسِ وَبَيِّنَٰتٍۢ مِّنَ ٱلْهُدَىٰ وَٱلْفُرْقَانِ', 'O Ramazan ayı ki, insanları irşad için, hak ile batılı ayıracak olan, hidayet rehberi ve deliller halinde bulunan Kur’an onda indirildi.', 'Bakara suresi, 185. ayet')}
<p>Kur’an okumak her zaman ibadettir. Ramazan’da ise bu ibadet daha bir canlı yaşanır: camilerde mukabele okunur, evlerde hatim yapılır, teravihte cüzler takip edilir. Maksat, sayfaları hızla bitirmek değil; ayetlerin anlamıyla kalbi buluşturmaktır.</p>

<h2>Hatim Nasıl Planlanır?</h2>
<p>Hatim, Kur’an’ı başından sonuna okumaktır. Ramazan 29 veya 30 gün sürdüğü için birçok kimse her gün bir cüz okuyarak ay sonunda hatmi tamamlar. Kur’an 30 cüzdür. Her gün bir cüz, günde yaklaşık yirmi sayfa eder. Vakti dar olan, her namazdan sonra birkaç sayfa okuyarak da ilerleyebilir.</p>
<p>Okuduğunuz yeri unutmamak için <a href="/hatim-takip/">hatim takip</a> aracını kullanabilirsiniz. Sureleri meal ve sesli tilavetle okumak için <a href="/kuran/">Kur’an-ı Kerim</a> sayfası açıktır.</p>

<h2>Mukabele Nedir?</h2>
<p>Mukabele, Ramazan’da bir kişinin Kur’an okuması, diğerlerinin mushaftan takip etmesidir. Camilerde ve evlerde yapılan bu usul, hem dinlemeyi hem okumayı bir araya getirir. Mukabelede acele edilmez; okuyan da dinleyen de ayetlere hürmet eder.</p>

<h2>Tilavet Adabı</h2>
<ul>
  <li>Abdestli olmak. Mushafa abdestsiz dokunulmaz.</li>
  <li>Eûzü ve besmele ile başlamak.</li>
  <li>Tertil üzere, yani yavaş ve anlaşılır okumak.</li>
  <li>Okunan ayetin anlamını düşünmek.</li>
  <li>Okumayı gösteriş için değil, Allah rızası için yapmak.</li>
</ul>
<p>Kur’an okuma adabının ayrıntıları için <a href="/kuran-i-kerim/kuran-okuma-adabi-ve-hatim/">Kur’an okuma adabı ve hatim</a> yazısına bakabilirsiniz. Meal bilmeyen kimse, okuduğu surenin Türkçe anlamını da okuyarak tilavetini tamamlayabilir.</p>
<p>Ramazan’da açılan mushaf, bayramdan sonra kapanmamalıdır. Ayın kazancı, bir ay süren okuma değil; Kur’an’la kurulan sürekli bağdır.</p>
`,
    faq: [
      { q: 'Ramazan’da her gün bir cüz okumak şart mıdır?', a: 'Hayır. Her gün bir cüz, hatmi aya yaymak için yaygın bir usuldür. Kişi gücüne göre daha az da okuyabilir; önemli olan düzenli okumaktır.' },
      { q: 'Mukabele nedir?', a: 'Mukabele, bir kişinin Kur’an okuması, diğerlerinin mushaftan takip etmesidir. Ramazan’da camilerde ve evlerde sıkça yapılır.' },
      { q: 'Mushafa abdestsiz dokunulur mu?', a: 'Hayır. Mushafa abdestli dokunulur. Ezbere okumak veya meal okumak için abdest şartı farklı değerlendirilebilir; mushaf için abdest gerekir.' },
    ],
    sources: ['Bakara suresi, 185. ayet', 'Buhârî, Fezâilü’l-Kur’ân', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'ramazanda-sadaka-ve-infak',
    category: 'dini-gunler',
    title: 'Ramazan’da Sadaka ve İnfak: Paylaşmanın Bereketi',
    description:
      'Ramazan’da sadaka, infak ve ikram neden önemlidir? Oruçluyu doyurmanın sevabı, gizli sadaka ve ihtiyaç sahibini gözetmek.',
    keywords: ['ramazan sadakası', 'infak nedir', 'oruçlu iftar ettirmek', 'sadaka sevabı', 'ramazan yardımı'],
    date: '2027-01-04',
    summary: 'Ramazan’da sadaka ve infakın yeri, oruçluyu iftar ettirmek ve paylaşırken dikkat edilecek edepler.',
    body: `
<p>Oruç, insanı kendi ihtiyacından kısar. Bu kısma, başkasının ihtiyacını görmeyi öğretir. Aç kalan kimse, aç olanın hâlini daha iyi anlar. Ramazan bu yüzden yalnızca ibadet ayı değil, paylaşma ayıdır.</p>
<p>Kur’an, infak edenleri şöyle över:</p>
${v('مَّثَلُ ٱلَّذِينَ يُنفِقُونَ أَمْوَٰلَهُمْ فِى سَبِيلِ ٱللَّهِ كَمَثَلِ حَبَّةٍ أَنۢبَتَتْ سَبْعَ سَنَابِلَ فِى كُلِّ سُنۢبُلَةٍۢ مِّا۟ئَةُ حَبَّةٍۢ ۗ وَٱللَّهُ يُضَٰعِفُ لِمَن يَشَآءُ ۗ وَٱللَّهُ وَٰسِعٌ عَلِيمٌ', 'Mallarını Allah yolunda harcayanların durumu, bir tanenin durumu gibidir ki, yedi başak bitirmiş ve her başakta yüz tane var. Allah, dilediğine daha da katlar. Allah’ın rahmeti geniştir. O, her şeyi bilir.', 'Bakara suresi, 261. ayet')}
<p>Sadaka, malı eksiltmez; bereketlendirir. Ramazan’da verilen sadakanın sevabı da ayrıca büyüktür. Peygamber Efendimiz (s.a.v.) insanların en cömerdiydi; Ramazan’da ise cömertliği daha da artardı.</p>

<h2>Oruçluyu İftar Ettirmek</h2>
<p>Bir oruçluya iftar vermek, Ramazan’ın en güzel ikramlarındandır. Resûlullah (s.a.v.) şöyle buyurmuştur:</p>
${v('مَنْ فَطَّرَ صَائِمًا كَانَ لَهُ مِثْلُ أَجْرِهِ غَيْرَ أَنَّهُ لَا يَنْقُصُ مِنْ أَجْرِ الصَّائِمِ شَيْئًا', 'Kim bir oruçluyu iftar ettirirse, oruçlunun sevabı kadar sevap alır; oruçlunun sevabından da bir şey eksilmez.', 'Tirmizî, Savm')}
<p>Bu ikram büyük bir sofra kurmak zorunda değildir. Bir hurma, bir tas çorba veya bir ekmek de oruçluyu sevindirir. Önemli olan, imkânı paylaşmaktır.</p>

<h2>Sadakada Edep</h2>
<ul>
  <li>Sadakayı minnet ederek değil, Allah rızası için vermek.</li>
  <li>İhtiyaç sahibinin onurunu korumak; yardımı gösterişe çevirmemek.</li>
  <li>Önce yakınları, komşuları ve çevredeki muhtaçları gözetmek.</li>
  <li>Zekât ve fitreyi sadakadan ayrı, kendi şartlarıyla yerine getirmek.</li>
  <li>Az da olsa düzenli vermek; bir kerelik büyük yardımdan sonra unutmamak.</li>
</ul>
<p>Zekât, nisap miktarı mala sahip olanlara farzdır. Fitre ise Ramazan’a mahsus bir vaciptir. Sadaka bunların yerine geçmez; fakat her Müslümanın gücüne göre yapabileceği bir iyiliktir. Zekât için <a href="/ibadet/zekat-nedir-kimlere-verilir/">Zekât Nedir?</a>, fitre için <a href="/ibadet/fitre-nedir-kimlere-verilir/">Fitre Nedir?</a> yazılarına bakabilirsiniz. Hesap için <a href="/zekat-hesaplama/">zekât ve fitre hesaplama</a> aracı kullanılabilir.</p>
<p>Ramazan’da verilen bir tas yemek, çoğu zaman sofradaki fazla yemekten daha kıymetlidir. Paylaşmak, orucun topluma bakan yüzüdür.</p>
${not('Zekât ve fitre hesabının')}
`,
    faq: [
      { q: 'Sadaka ile zekât aynı mıdır?', a: 'Hayır. Zekât, şartları taşıyan mala farz olan bir ibadettir. Sadaka ise farz olmayan, gönüllü yardımdır. Sadaka zekâtın yerine geçmez.' },
      { q: 'Oruçluya iftar vermenin sevabı nedir?', a: 'Hadiste, bir oruçluyu iftar ettirene oruçlunun sevabı kadar sevap yazılacağı, oruçlunun sevabından da eksilmeyeceği bildirilmiştir.' },
      { q: 'Sadakayı gizli vermek daha mı iyidir?', a: 'Gösterişten uzak durmak için sadakanın gizli verilmesi övülmüştür. Başkalarına örnek olmak gibi bir maslahat varsa açıktan vermek de caizdir.' },
    ],
    sources: ['Bakara suresi, 261. ayet', 'Buhârî, Bed’ü’l-vahy; Savm', 'Tirmizî, Savm', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'ramazan-gecelerini-degerlendirmek',
    category: 'dini-gunler',
    title: 'Ramazan Gecelerini Değerlendirmek: Teravih, Dua ve Teheccüd',
    description:
      'Ramazan geceleri nasıl değerlendirilir? Teravih, yatsı sonrası dua, Kur’an tilaveti ve teheccüd için sade bir gece tertibi.',
    keywords: ['ramazan geceleri', 'teravih', 'teheccüd', 'ramazan ibadeti', 'gece namazı'],
    date: '2027-01-05',
    summary: 'Ramazan gecelerinde teravih, tilavet, dua ve teheccüd için ölçülü bir ibadet tertibi.',
    body: `
<p>Ramazan’ın gündüzü oruçla, gecesi ibadetle anlam kazanır. İftar sofrası dağıldıktan sonra gece henüz bitmemiştir. Yatsı, teravih, biraz Kur’an ve kısa bir dua, geceyi bereketlendirir. Maksat, geceyi uykusuz geçirmek değil; günün yorgunluğunu ibadetle dengelemektir.</p>
<p>Resûlullah (s.a.v.) Ramazan gecelerini ihya etmeyi teşvik etmiştir:</p>
${v('مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ', 'Kim inanarak ve sevabını Allah’tan bekleyerek Ramazan’ı ibadetle geçirirse geçmiş günahları bağışlanır.', 'Buhârî, Îmân; Müslim, Salâtü’l-müsâfirîn')}

<h2>Teravih</h2>
<p>Teravih, Ramazan gecelerinde yatsıdan sonra kılınan sünnet namazdır. Hanefî mezhebine göre yirmi rekâttır ve cemaatle kılınması sünnettir. Camide kılamayan, evinde de kılabilir. Teravihin kılınışı için <a href="/dini-gunler/teravih-namazi-nasil-kilinir/">Teravih Namazı Nasıl Kılınır?</a> yazısına bakabilirsiniz.</p>

<h2>Gece İçin Sade Bir Tertip</h2>
<ul>
  <li>İftardan sonra akşam namazını kılmak.</li>
  <li>Yatsıyı ve ardından teravihi kılmak.</li>
  <li>Bir miktar Kur’an okumak; bir cüz hedefini buna göre ayarlamak.</li>
  <li>Kısa bir dua ve istiğfar ile günü kapatmak.</li>
  <li>Sahura kalkacak kadar uyumak.</li>
</ul>
<p>Geceyi tamamen uykusuz geçirmek herkese uygun değildir. Sahura kalkamayacak kadar yorulmak, ertesi günün orucunu ve namazını zorlaştırır. Ölçü, devamlılıktır.</p>

<h2>Teheccüd</h2>
<p>Teheccüd, gece uykudan kalkıp kılınan nafile namazdır. Ramazan’da sahurdan önce birkaç rekât kılmak, geceyi daha da bereketlendirir. Teheccüd farz değildir; gücü yeten için büyük bir fazilettir. Kılınışı için <a href="/ibadet/nafile-namazlar-teheccud-duha-istihare/">Nafile Namazlar</a> yazısına bakabilirsiniz.</p>
<p>Kur’an, gece ibadetini şöyle över:</p>
${v('تَتَجَافَىٰ جُنُوبُهُمْ عَنِ ٱلْمَضَاجِعِ يَدْعُونَ رَبَّهُمْ خَوْفًۭا وَطَمَعًۭا وَمِمَّا رَزَقْنَٰهُمْ يُنفِقُونَ', 'Onların yanları yataklardan uzaklaşır, korku ve ümid içinde Rablerine dua ederler ve kendilerine verdiğimiz rızıklardan hayıra sarfederler.', 'Secde suresi, 16. ayet')}
<p>Ramazan gecesi, uzun bir ibadet listesi değil; samimi bir yöneliş ister. Az olup devam eden amel, bir gece çok yapılıp sonra bırakılan amelinden daha hayırlıdır.</p>
${not('Teravih rekât sayısının')}
`,
    faq: [
      { q: 'Teravih kılmak farz mıdır?', a: 'Hayır. Teravih, Ramazan’a mahsus sünnet bir namazdır. Hanefî mezhebine göre yirmi rekâttır.' },
      { q: 'Ramazan gecesi hiç uyumamak gerekir mi?', a: 'Hayır. Ölçülü ibadet esastır. Sahura ve sabah namazına kalkacak kadar dinlenmek gerekir.' },
      { q: 'Teheccüd namazı Ramazan’da farz olur mu?', a: 'Hayır. Teheccüd her zaman nafiledir. Ramazan’da kılınması faziletlidir, terk edilmesi günah değildir.' },
    ],
    sources: ['Buhârî, Îmân; Terâvîh', 'Müslim, Salâtü’l-müsâfirîn', 'Secde suresi, 16. ayet', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'ramazanda-israf-etmemek',
    category: 'ahlak-ve-manevi-hayat',
    title: 'Ramazan’da İsraf Etmemek: Sofra, Nimet ve Ölçü',
    description:
      'Ramazan sofrasında israf neden yakışmaz? İftar ve sahurda ölçülü olmak, nimete şükretmek ve artan yemeği değerlendirmek üzerine bir yazı.',
    keywords: ['ramazanda israf', 'israf haram mı', 'iftar israfı', 'nimete şükür', 'ölçülü yemek'],
    date: '2027-01-06',
    summary: 'Ramazan’da sofra israfından kaçınmak, nimete şükretmek ve ölçülü yemenin ibadetle bağı.',
    body: `
<p>Ramazan, açlığı öğreten bir aydır. Bu ayda sofra hem şükür hem de imtihandır. Gün boyu tutulan oruç, akşam nimetin kıymetini hatırlatır. Sofrayı taşırıp yarısını bırakmak ise bu hatırlayışı zayıflatır.</p>
<p>Kur’an israfı açıkça yasaklar:</p>
${v('وَكُلُوا۟ وَٱشْرَبُوا۟ وَلَا تُسْرِفُوٓا۟ ۚ إِنَّهُۥ لَا يُحِبُّ ٱلْمُسْرِفِينَ', 'Yiyin, için, fakat israf etmeyin. Çünkü Allah israf edenleri sevmez.', 'A’râf suresi, 31. ayet')}
<p>Ayet, yemeyi ve içmeyi yasaklamaz. Yasaklanan, haddi aşmaktır. Ramazan’da bu ölçü daha da görünür olur. Sahuru abartmak günü ağırlaştırır. İftarı yarışa çevirmek ise orucun şükrünü gölgeler.</p>

<h2>İsraf Nerede Başlar?</h2>
<ul>
  <li>Yenmeyecek kadar çok yemek hazırlamak.</li>
  <li>Tabağa alınan yemeği bırakmak.</li>
  <li>Gösteriş için sofra kurmak.</li>
  <li>Artan ekmeği ve yemeği çöpe atmak.</li>
  <li>İhtiyaç yokken sürekli yeni çeşit istemek.</li>
</ul>
<p>İsraf yalnızca para değildir. Zamanı boşa harcamak, suyu açık bırakmak ve nimeti hor görmek de israftır. Oruçlu, suyun bir yudumunun bile kıymetini bilir. Bu bilgi, iftar sofrasında da kalmalıdır.</p>

<h2>Ölçülü Sofra</h2>
<p>Ölçülü sofra, fakir sofra demek değildir. Helal nimet yenir, misafir ağırlanır, çocuklar doyar. Ölçü, ihtiyaç kadarıdır. Peygamber Efendimiz (s.a.v.) midenin üçte birini yemeğe, üçte birini suya, üçte birini nefese ayırmayı tavsiye etmiştir. Bu tavsiye, Ramazan’da daha kolay anlaşılır: açlık geçince hemen tıka basa yemek, hem bedene hem ibadete zarar verir.</p>
<p>Artan yemek atılmamalıdır. Aile içinde değerlendirilir, komşuya ikram edilir veya ihtiyaç sahibine ulaştırılır. Bir kap yemek, bir başkasının iftarı olabilir.</p>
<p>Ramazan’ın kazancı, sofranın kalabalığı değil; nimete duyulan şükürdür. Şükür, “Elhamdülillah” demekle başlar, nimeti zayi etmemekle tamamlanır.</p>
<p>Paylaşmanın yeri için <a href="/dini-gunler/ramazanda-sadaka-ve-infak/">Ramazan’da sadaka ve infak</a> yazısına bakabilirsiniz.</p>
`,
    faq: [
      { q: 'Ramazan’da çok çeşit yemek yapmak israf mıdır?', a: 'İhtiyaç kadar hazırlanan ve yenen yemek israf değildir. Yenmeyecek kadar fazla yapmak, tabağı bırakmak ve nimeti çöpe atmak israftır.' },
      { q: 'İsraf haram mıdır?', a: 'Kur’an israfı yasaklar ve Allah’ın israf edenleri sevmediğini bildirir. Ölçüyü aşmak, nimete karşı bir saygısızlıktır.' },
      { q: 'Artan yemek ne yapılmalı?', a: 'Artan yemek saklanır, aile içinde değerlendirilir veya ihtiyaç sahibine ikram edilir. Çöpe atmak israftır.' },
    ],
    sources: ['A’râf suresi, 31. ayet', 'Tirmizî, Zühd', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'tevbe-ve-istigfar-ramazan',
    category: 'ahlak-ve-manevi-hayat',
    title: 'Tövbe ve İstiğfar: Ramazan’da Kalbi Yenilemek',
    description:
      'Tövbe nedir, istiğfar nasıl yapılır? Ramazan’da günahlardan dönmenin şartları, pişmanlık, terk ve kul hakkını helalleşmek.',
    keywords: ['tövbe nedir', 'istiğfar', 'tövbe nasıl edilir', 'ramazan tövbesi', 'istiğfar duası'],
    date: '2027-01-07',
    summary: 'Tövbenin anlamı, istiğfarın yeri ve Ramazan’da kalbi yenilemenin şartları.',
    body: `
<p>Ramazan, yalnızca oruç ayı değil, dönüş ayıdır. İnsan bu ayda sofradan uzaklaşırken günahlarından da uzaklaşmayı dener. Tövbe, bu dönüşün adıdır. İstiğfar ise Allah’tan bağışlanma dilemektir.</p>
<p>Kur’an, müminleri topluca tövbeye çağırır:</p>
${v('وَتُوبُوٓا۟ إِلَى ٱللَّهِ جَمِيعًا أَيُّهَ ٱلْمُؤْمِنُونَ لَعَلَّكُمْ تُفْلِحُونَ', 'Ey müminler, hepiniz Allah’a tövbe edin ki kurtuluşa eresiniz.', 'Nûr suresi, 31. ayet')}
<p>Tövbe, dilde kalan bir cümle değildir. Samimi tövbenin bilinen şartları vardır: günahı terk etmek, yaptığına pişman olmak ve bir daha dönmemeye azmetmek. Günah bir kul hakkı ise, hak sahibinden helallik istemek de bu dönüşe dahildir.</p>

<h2>İstiğfar</h2>
<p>İstiğfar, “Estağfirullah” demektir: Allah’tan bağışlanma dilerim. Peygamber Efendimiz (s.a.v.) günde birçok kez istiğfar ederdi. Bu, onun günahkâr oluşundan değil; kulluğun sürekli bir yöneliş oluşundandır. Mümin de her gün “Rabbim, beni bağışla” demeye muhtaçtır.</p>
<p>Yaygın bir istiğfar şudur:</p>
<blockquote class="verse"><p class="tr">Estağfirullâhe’l-azîm ve etûbü ileyh. (Yüce Allah’tan bağışlanma diler ve O’na tövbe ederim.)</p><cite>İstiğfar</cite></blockquote>
<p>İstiğfar namazdan sonra, yatmadan önce ve gün içinde tekrarlanabilir. Sayı önemli olmakla birlikte, asıl olan kalbin katılmasıdır.</p>

<h2>Ramazan’da Tövbe</h2>
<ul>
  <li>İşlenen günahı küçümsememek, fakat Allah’ın rahmetinden de ümit kesmemek.</li>
  <li>Kötü alışkanlığı bu ayda bırakmaya niyet etmek.</li>
  <li>Kırılan gönülleri onarmak, helallik istemek.</li>
  <li>Namaz, oruç ve Kur’an ile tövbeyi amele dökmek.</li>
  <li>Tövbeden sonra aynı günaha dönmemek için çevreyi ve dili korumak.</li>
</ul>
<p>Kur’an, günahı ne kadar büyük olursa olsun ümidi kapatmaz. Yeter ki kul dönsün ve samimi olsun. Ramazan, bu dönüş için geniş bir kapıdır. Oruç, nefsi zayıflatır; tövbe ise kalbi arındırır. İkisi birlikte olunca ay, insanı değiştirir.</p>
<p>Günlük zikir ve dua için <a href="/dua-ve-zikir/gunluk-zikirler-ve-dua-adabi/">Günlük Zikirler ve Dua Adabı</a> yazısına bakabilirsiniz.</p>
`,
    faq: [
      { q: 'Tövbe için yalnızca estağfirullah demek yeter mi?', a: 'İstiğfar dil ile yapılır; samimi tövbe ise günahı terk etmeyi, pişman olmayı ve dönmemeye azmetmeyi de ister. Kul hakkı varsa helallik de gerekir.' },
      { q: 'Tövbe ettikten sonra aynı günah işlenirse tövbe bozulur mu?', a: 'İnsan yeniden düşebilir. Her düşüşte yeniden samimi tövbe edilir. Tövbenin kabulü için ümit kesilmez; önemli olan dönüşte ısrar etmektir.' },
      { q: 'Kul hakkı olan günahta ne yapılır?', a: 'Hak sahibine hakkını iade etmek veya helallik istemek gerekir. Yalnızca Allah’tan af dilemek, kul hakkını ortadan kaldırmaz.' },
    ],
    sources: ['Nûr suresi, 31. ayet', 'Buhârî, Daavât', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'komsuluk-hakki-ve-ramazan',
    category: 'ahlak-ve-manevi-hayat',
    title: 'Komşuluk Hakkı: Ramazan’da Kapı Komşuyu Gözetmek',
    description:
      'Komşuluk hakkı nedir? Ramazan’da komşuyu iftara çağırmak, hâl hatır sormak ve kimseyi rahatsız etmemek üzerine kısa bir rehber.',
    keywords: ['komşuluk hakkı', 'komşu hakkı', 'ramazan komşuluk', 'iyi komşu', 'komşuya ikram'],
    date: '2027-01-08',
    summary: 'Komşuluk hakkının İslam’daki yeri ve Ramazan’da komşuyu gözetmenin yolları.',
    body: `
<p>İbadet, evin içinde başlar ve kapı komşuda devam eder. Ramazan sofraları kurulurken en yakın hak sahibi çoğu zaman komşudur. Onun aç olup olmadığını bilmek, hâlini sormak ve rahatsız etmemek, orucun topluma bakan yüzüdür.</p>
<p>Resûlullah (s.a.v.) komşu hakkını çokça vurgulamıştır:</p>
${v('مَا زَالَ جِبْرِيلُ يُوصِينِي بِالْجَارِ حَتَّى ظَنَنْتُ أَنَّهُ سَيُوَرِّثُهُ', 'Cebrail bana komşuyu o kadar çok tavsiye etti ki, komşuyu mirasçı kılacak sandım.', 'Buhârî, Edeb; Müslim, Birr')}
<p>Bir başka rivayette, komşusu açken tok yatan kimsenin kâmil mümin olmadığı bildirilir. Bu uyarı, Ramazan’da daha da yerindedir. Aynı apartmanda iftar edenler, birbirinin hâlinden haberdar olmalıdır.</p>

<h2>Komşulukta Dikkat Edilecekler</h2>
<ul>
  <li>Komşuya selam vermek ve hâl hatır sormak.</li>
  <li>İmkân varsa bir tabak yemek ikram etmek.</li>
  <li>Hasta veya yaşlı komşunun ihtiyacını gözetmek.</li>
  <li>Gürültü, koku ve ortak alanlarla komşuyu rahatsız etmemek.</li>
  <li>Komşunun kusurunu araştırmamak, sırrını korumak.</li>
</ul>
<p>İkram büyük olmak zorunda değildir. Bir tas çorba, bir tabak tatlı veya bir selam bile gönül alır. Asıl olan, komşunun varlığını bilmektir.</p>
<p>Kur’an, yakın komşuya ve uzak komşuya iyiliği emreder. Yakın komşu, kapı komşusudur. Uzak komşu, mahalle ve çevredir. Her ikisine de eziyet etmemek, iyilik etmek gerekir.</p>
${v('وَٱعْبُدُوا۟ ٱللَّهَ وَلَا تُشْرِكُوا۟ بِهِۦ شَيْـًۭٔا ۖ وَبِٱلْوَٰلِدَيْنِ إِحْسَٰنًۭا وَبِذِى ٱلْقُرْبَىٰ وَٱلْيَتَٰمَىٰ وَٱلْمَسَٰكِينِ وَٱلْجَارِ ذِى ٱلْقُرْبَىٰ وَٱلْجَارِ ٱلْجُنُبِ', 'Allah’a ibadet edin ve O’na hiçbir şeyi ortak koşmayın. Ana babaya, akrabaya, yetimlere, yoksullara, yakın komşuya, uzak komşuya iyilik edin.', 'Nisâ suresi, 36. ayet')}
<p>Ramazan, komşuluğu tazelemek için güzel bir fırsattır. Bayramdan sonra da süren bir selam, ayın kalıcı kazancıdır.</p>
<p>Güzel ahlakın diğer yönleri için <a href="/ahlak-ve-manevi-hayat/guzel-ahlak-niyet-dogruluk-komsuluk/">Güzel Ahlak</a> yazısına bakabilirsiniz.</p>
`,
    faq: [
      { q: 'Komşuya yemek vermek zorunlu mudur?', a: 'Komşuya ikram güzel bir ahlaktır. Zorunlu olan, komşuya eziyet etmemek ve onun hakkını gözetmektir.' },
      { q: 'Gayrimüslim komşunun da hakkı var mıdır?', a: 'Evet. Komşuluk hakkı dine göre ayrılmaz. Selam, yardım ve eziyet etmemek her komşu için geçerlidir.' },
      { q: 'Komşuyu rahatsız etmek günah mıdır?', a: 'Komşuya eziyet etmek kul hakkıdır. Gürültü, kötü söz ve ortak alanı kirletmek komşuluk hakkını çiğner.' },
    ],
    sources: ['Buhârî, Edeb', 'Müslim, Birr', 'Buhârî, el-Edebü’l-Müfred', 'Nisâ suresi, 36. ayet', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'sevval-orucu-nedir',
    category: 'dini-gunler',
    title: 'Şevval Orucu Nedir? Ramazan’dan Sonra Altı Gün',
    description:
      'Şevval orucu nedir, kaç gündür ve ne zaman tutulur? Ramazan’dan sonra altı gün orucun fazileti ve dikkat edilecek hususlar.',
    keywords: ['şevval orucu', 'şevval orucu nedir', 'altı gün oruç', 'ramazan sonrası oruç', 'şevval orucu ne zaman'],
    date: '2027-01-09',
    summary: 'Şevval orucunun hükmü, süresi, zamanı ve Ramazan’dan sonra ibadeti sürdürmenin anlamı.',
    body: `
<p>Ramazan biter, orucun kazandırdığı hâl bitmemelidir. Şevval orucu, bu devamlılığın sünnetidir. Ramazan ayından sonra, Şevval ayı içinde altı gün oruç tutmak müstehaptır.</p>
<p>Resûlullah (s.a.v.) şöyle buyurmuştur:</p>
${v('مَنْ صَامَ رَمَضَانَ ثُمَّ أَتْبَعَهُ سِتًّا مِنْ شَوَّالٍ كَانَ كَصِيَامِ الدَّهْرِ', 'Kim Ramazan orucunu tutar, sonra ona Şevval’den altı gün eklerse, bütün yılı oruçlu geçirmiş gibi olur.', 'Müslim, Sıyâm')}
<p>Bu müjde, orucun sevabının katlanmasıyla ilgilidir. Bir iyiliğe en az on kat sevap verildiği için, otuz gün Ramazan ve altı gün Şevval, yıl boyu tutulan oruç sevabına denk sayılmıştır. Bu, farz orucun yerine geçmez; nafile bir fazilettir.</p>

<h2>Şevval Orucu Ne Zaman Tutulur?</h2>
<p>Şevval orucu, Ramazan Bayramı’nın birinci günü tutulmaz. Bayram günü oruç tutmak haramdır. Altı gün, bayramdan sonra Şevval ayı içinde tutulur. Peş peşe tutulabileceği gibi ayrı günlerde de tutulabilir. Ay bitmeden tamamlanması gerekir.</p>
<p>Üzerinde Ramazan kazası olan kimse, önce kazasını tutmalıdır diyen âlimler vardır. Hanefî mezhebinde kaza ile nafile birlikte değerlendirilir; yine de borcu olanın önce kazayı tamamlaması daha uygundur. Kesin tercih için bir din görevlisine danışılabilir.</p>

<h2>Dikkat Edilecekler</h2>
<ul>
  <li>Bayramın birinci günü oruç tutmamak.</li>
  <li>Altı günü Şevval ayı içinde tamamlamak.</li>
  <li>Niyeti nafile oruç olarak yapmak.</li>
  <li>Kadınların özel hâllerinde bu günleri tutamayacaklarını bilmek.</li>
  <li>Orucu, Ramazan’daki ahlakla birlikte sürdürmek.</li>
</ul>
<p>Şevval orucu, Ramazan’ın bittiğini değil, ibadetin sürdüğünü gösterir. Ay boyunca korunan dil ve namaz, bu altı günde de korunursa oruç yerini bulur.</p>
<p>Orucun genel hükümleri için <a href="/dini-gunler/ramazan-ayi-ve-oruc/">Ramazan ayı ve oruç</a>, bayram için <a href="/dini-gunler/bayram-namazi-nasil-kilinir/">Bayram Namazı Nasıl Kılınır?</a> yazılarına bakabilirsiniz.</p>
${not('Kaza ile Şevval orucunun sırasının')}
`,
    faq: [
      { q: 'Şevval orucu farz mıdır?', a: 'Hayır. Şevval orucu nafiledir. Ramazan’dan sonra altı gün tutmak müstehaptır.' },
      { q: 'Şevval orucu peş peşe mi tutulmalı?', a: 'Peş peşe tutulabilir, ayrı günlerde de tutulabilir. Önemli olan altı günün Şevval ayı içinde tamamlanmasıdır.' },
      { q: 'Bayramın birinci günü Şevval orucu tutulur mu?', a: 'Hayır. Ramazan Bayramı’nın birinci günü oruç tutmak haramdır. Şevval orucu bayramdan sonra başlar.' },
    ],
    sources: ['Müslim, Sıyâm', 'Buhârî, Savm', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'itikaf-nedir-nasil-yapilir',
    category: 'dini-gunler',
    title: 'İtikâf Nedir? Ramazan’ın Son On Gününde İtikâf',
    description:
      'İtikâf nedir, kimler yapabilir ve Ramazan’ın son on gününde nasıl yapılır? İtikâfın şartları, sünnet oluşu ve adabı.',
    keywords: ['itikaf nedir', 'itikaf nasıl yapılır', 'ramazan itikafı', 'son on gün', 'itikaf şartları'],
    date: '2027-01-10',
    summary: 'İtikâfın anlamı, Ramazan’ın son on günündeki yeri, şartları ve adabı.',
    body: `
<p>İtikâf, ibadet niyetiyle mescitte kalmaktır. Dünya işlerinden bir süre çekilip vakti namaz, Kur’an, zikir ve duaya ayırmaktır. Ramazan’ın son on günü, itikâf için en faziletli zamandır. Çünkü bu günlerde Kadir Gecesi aranır.</p>
<p>Peygamber Efendimiz (s.a.v.) Medine’ye hicretten sonra her Ramazan’ın son on gününde itikâfa girmiştir. Vefat ettiği yıl ise yirmi gün itikâf etmiştir.</p>
${v('وَلَا تُبَٰشِرُوهُنَّ وَأَنتُمْ عَٰكِفُونَ فِى ٱلْمَسَٰجِدِ', 'Mescitlerde itikâfta iken hanımlarınıza yaklaşmayın.', 'Bakara suresi, 187. ayet')}

<h2>İtikâfın Hükmü</h2>
<p>Hanefî mezhebine göre Ramazan’ın son on gününde itikâf, kifâye sünnettir. Belde halkından bir kısmı yapınca diğerlerinden sorumluluk kalkar. Hiç kimse yapmazsa belde halkı sünneti terk etmiş olur. Bunun dışında itikâf, nafile bir ibadettir.</p>
<p>İtikâf için mescit, niyet ve Hanefî mezhebine göre oruç gerekir. Sünnet itikâfta oruç şarttır. Kadınlar, evlerinin namaz kıldıkları yerinde itikâfa girebilir.</p>

<h2>İtikâfta Yapılacaklar</h2>
<ul>
  <li>Namazları vaktinde kılmak.</li>
  <li>Kur’an okumak ve anlamı üzerinde düşünmek.</li>
  <li>Zikir, istiğfar ve dua ile vakti değerlendirmek.</li>
  <li>Boş sözden ve gereksiz konuşmadan uzak durmak.</li>
  <li>Zaruri ihtiyaç dışında mescitten çıkmamak.</li>
</ul>
<p>İtikâf, insanı kalabalıktan koparıp Rabbiyle baş başa bırakır. Telefon, sohbet ve gündelik telaş bu hâli bozar. Birkaç gün bile olsa vaktini ibadete ayırmak, Ramazan’ın sonunu derinleştirir.</p>
<p>Kadir Gecesi’nin anlamı için <a href="/dini-gunler/kandil-geceleri-ve-onemi/">Kandil Geceleri</a> yazısına, gece ibadeti için <a href="/dini-gunler/ramazan-gecelerini-degerlendirmek/">Ramazan gecelerini değerlendirmek</a> yazısına bakabilirsiniz.</p>
${not('İtikâf şartlarının')}
`,
    faq: [
      { q: 'İtikâf farz mıdır?', a: 'Hayır. Ramazan’ın son on gününde itikâf, Hanefî mezhebine göre kifâye sünnettir. Diğer zamanlarda nafiledir.' },
      { q: 'İtikâf için oruç gerekir mi?', a: 'Hanefî mezhebine göre sünnet itikâfta oruç şarttır. Nafile itikâfta süre ve şartlar için mezhep görüşleri farklı olabilir.' },
      { q: 'Kadınlar itikâfa girebilir mi?', a: 'Evet. Kadınlar, evlerinde namaz kıldıkları yerde itikâfa girebilir.' },
    ],
    sources: ['Bakara suresi, 187. ayet', 'Buhârî, İtikâf', 'Müslim, İtikâf', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'ramazan-bayramini-karsilamak',
    category: 'dini-gunler',
    title: 'Ramazan Bayramı’nı Karşılamak: Tekbir, Fitre ve Ziyaret',
    description:
      'Ramazan Bayramı nasıl karşılanır? Bayram tekbiri, fitrenin bayramdan önce verilmesi, bayram namazı ve akraba ziyareti.',
    keywords: ['ramazan bayramı', 'bayram tekbiri', 'bayram hazırlığı', 'fitre ne zaman', 'bayram ziyareti'],
    date: '2027-01-11',
    summary: 'Ramazan Bayramı öncesi fitre, tekbir, bayram namazı ve ziyaretlerle bayramı karşılamak.',
    body: `
<p>Ramazan Bayramı, bir ay süren orucun şükrüdür. Bayram, sofranın ve ziyaretin günüdür; aynı zamanda ibadetin de günüdür. Bayram namazı kılınır, tekbir getirilir, fitre yerini bulmuş olur ve küskünlükler giderilir.</p>
<p>Kur’an, orucun ardından Allah’ı yüceltmeyi ister:</p>
${v('وَلِتُكْمِلُوا۟ ٱلْعِدَّةَ وَلِتُكَبِّرُوا۟ ٱللَّهَ عَلَىٰ مَا هَدَىٰكُمْ وَلَعَلَّكُمْ تَشْكُرُونَ', 'Bu da sayıyı tamamlamanız ve hidayete ulaştırmasına karşılık Allah’ı yüceltmeniz ve şükretmeniz içindir.', 'Bakara suresi, 185. ayet')}

<h2>Fitre Bayramdan Önce</h2>
<p>Fitre, Ramazan’a mahsus bir vaciptir. Bayram namazından önce verilmesi gerekir ki yoksul da bayrama yetişsin. Fitreyi bayramdan sonraya bırakmak, vaktini geciktirmektir. Kimlerin vereceği ve kimlere verileceği için <a href="/ibadet/fitre-nedir-kimlere-verilir/">Fitre Nedir?</a> yazısına bakabilirsiniz.</p>

<h2>Bayram Tekbiri</h2>
<p>Ramazan Bayramı’nda, bayram namazına giderken açıktan tekbir getirmek sünnettir. Teşrik tekbirleri ise Kurban Bayramı’na mahsustur. Ramazan Bayramı tekbiri şöyledir:</p>
<blockquote class="verse"><p class="ar" lang="ar" dir="rtl">اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ لَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ</p><p class="tr">Allah en büyüktür, Allah en büyüktür. Allah’tan başka ilah yoktur. Allah en büyüktür, Allah en büyüktür ve hamd Allah’a mahsustur.</p><cite>Bayram tekbiri</cite></blockquote>

<h2>Bayram Günü</h2>
<ul>
  <li>Bayram namazına gitmeden bir şeyler yemek; Ramazan Bayramı’nda bu, hurma ile olabilir.</li>
  <li>Gusül abdesti almak, temiz ve güzel giyinmek.</li>
  <li>Bayram namazını cemaatle kılmak.</li>
  <li>Büyükleri ziyaret etmek, dargınlıkları bitirmek.</li>
  <li>Çocukları ve ihtiyaç sahiplerini sevindirmek.</li>
</ul>
<p>Bayram namazının kılınışı için <a href="/dini-gunler/bayram-namazi-nasil-kilinir/">Bayram Namazı Nasıl Kılınır?</a> yazısına bakabilirsiniz.</p>
<p>Bayram, Ramazan’da kazanılan hâlin ilk imtihanıdır. Oruçta korunan dil, bayram ziyaretinde de korunur. Sevinç, israfa ve kırıcı söze dönüşmezse bayram tamam olur.</p>
${not('Bayram tekbirinin')}
`,
    faq: [
      { q: 'Fitre ne zamana kadar verilir?', a: 'Fitrenin bayram namazından önce verilmesi gerekir. Ramazan içinde önceden vermek de caizdir.' },
      { q: 'Bayram namazı farz mıdır?', a: 'Bayram namazı Hanefî mezhebine göre vaciptir. Cemaatle kılınır.' },
      { q: 'Ramazan Bayramı’nda oruç tutulur mu?', a: 'Hayır. Bayramın birinci günü oruç tutmak haramdır.' },
    ],
    sources: ['Bakara suresi, 185. ayet', 'Buhârî, Îdeyn', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
  {
    slug: 'sukur-ve-hamd-ramazan',
    category: 'ahlak-ve-manevi-hayat',
    title: 'Şükür ve Hamd: Ramazan’ın Asıl Kazancı',
    description:
      'Şükür nedir, hamd nasıl edilir? Ramazan’da nimetin kıymetini bilmek, iftar sofrasında şükretmek ve şükrü amele dökmek.',
    keywords: ['şükür nedir', 'hamd etmek', 'nimete şükür', 'ramazan şükrü', 'elhamdülillah'],
    date: '2027-01-12',
    summary: 'Şükür ve hamdin anlamı, Ramazan’da nimeti fark etmek ve şükrü günlük hayata taşımak.',
    body: `
<p>Oruç, nimeti yoklukla öğretir. İnsan bir yudum suyun kıymetini, onu bıraktığı gün anlar. İftar ezanı okununca ilk yudum, şükrün en sade hâlidir. Ramazan’ın asıl kazancı da budur: nimeti fark etmek ve nimeti vereni unutmamak.</p>
<p>Kur’an, şükrün karşılığını bildirir:</p>
${v('لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِى لَشَدِيدٌۭ', 'Andolsun, şükrederseniz elbette size nimetimi artırırım. Nankörlük ederseniz azabım çok şiddetlidir.', 'İbrâhîm suresi, 7. ayet')}
<p>Hamd, “Elhamdülillah” demektir: övgü Allah’adır. Şükür ise nimeti yerinde kullanmaktır. Dil hamd eder, hâl şükreder. Sofrada “Elhamdülillah” deyip nimeti israf etmek, şükrü yarım bırakır.</p>

<h2>Şükür Nasıl Edilir?</h2>
<ul>
  <li>Nimeti Allah’tan bilmek ve “Elhamdülillah” demek.</li>
  <li>Sağlık, aile, rızık ve iman gibi nimetleri saymak.</li>
  <li>Nimeti israf etmemek.</li>
  <li>Nimeti başkasıyla paylaşmak.</li>
  <li>Nimetle günah işlememek.</li>
</ul>
<p>Şükür, yalnızca bollukta olmaz. Darlıkta sabretmek de bir şükür hâlidir. Oruçlu, açlığı şikâyete değil, sabra çevirir. Akşam ezanında ise sabır şükre dönüşür.</p>
<p>Peygamber Efendimiz (s.a.v.) gece namazında ayakları şişinceye kadar ibadet ederdi. “Allah senin geçmiş ve gelecek günahlarını bağışladı” denilince, “Şükreden bir kul olmayayım mı?” buyurmuştur. Şükür, nimetin ardından gelen bir kulluktur.</p>
<p>Ramazan bitince şükür de bitmemelidir. Her öğün, her sağlık ve her yeni gün, hamd için bir sebeptir. Ayın öğrettiği ölçü, yılın geri kalanında da sürerse oruç yerini bulmuş olur.</p>
<p>Sabır ve tevekkül için <a href="/ahlak-ve-manevi-hayat/sabir-ve-tevekkul/">Sabır ve Tevekkül</a> yazısına bakabilirsiniz.</p>
`,
    faq: [
      { q: 'Hamd ile şükür aynı mıdır?', a: 'Birbirine yakındır. Hamd, Allah’ı övmektir. Şükür, verilen nimeti bilmek ve nimeti yerinde kullanmaktır.' },
      { q: 'Şükür yalnızca dil ile mi olur?', a: 'Hayır. Dil ile “Elhamdülillah” demek şükrün bir parçasıdır. Asıl şükür, nimeti israf etmemek ve onunla iyilik yapmaktır.' },
      { q: 'Sıkıntı anında şükür gerekir mi?', a: 'Sıkıntıda sabır esastır. Mümin, elindeki nimetleri görerek darlıkta da hamdi bırakmaz.' },
    ],
    sources: ['İbrâhîm suresi, 7. ayet', 'Buhârî, Teheccüd', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
];
