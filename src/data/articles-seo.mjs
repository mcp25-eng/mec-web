import { v, d } from './helpers.mjs';

const not = (konu) => `<p><em>Not: ${konu} ayrıntıları mezheplere göre farklılık gösterebilir. Burada Hanefî mezhebi esas alınmıştır. Kesin bilgi için Diyanet İlmihali'ne veya bir din görevlisine danışabilirsiniz.</em></p>`;

export const seoMakaleler = [
  // ---------------------------------------------------------- NAMAZ DUALARI
  {
    slug: 'namaz-dualari-okunusu-ve-anlami',
    category: 'dua-ve-zikir',
    title: 'Namaz Duaları: Okunuşu, Arapçası ve Anlamı',
    description:
      'Namaz duaları sırasıyla: Sübhâneke, Ettehiyyâtü, Salli, Bârik, Rabbenâ ve Kunut dualarının Arapçası, Türkçe okunuşu ve anlamı.',
    keywords: ['namaz duaları', 'sübhaneke duası', 'ettehiyyatü duası', 'salli barik duası', 'rabbena duaları', 'kunut duaları'],
    date: '2026-12-28',
    summary: 'Sübhâneke, Ettehiyyâtü, Salli-Bârik, Rabbenâ ve Kunut dualarının Arapçası, okunuşu ve anlamı; namazda nerede okunduklarıyla.',
    body: `
<p>Namazda okunan dualar, kulun Rabbine övgüsünü, Peygamber Efendimiz'e (s.a.v.) salavatını ve kendi dileklerini içerir. Aşağıda Hanefî mezhebine göre namazda okunan duaları sırasıyla, Arapça metni, Türkçe okunuşu ve anlamıyla bulabilirsiniz. Namazın kılınışı için <a href="/ibadet/namaz-nasil-kilinir/">Namaz Nasıl Kılınır?</a> rehberine bakabilirsiniz.</p>

<h2>Sübhâneke Duası</h2>
<p>Namazın başında, iftitah tekbirinden hemen sonra okunur.</p>
${d('سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ', 'Sübhânekellâhümme ve bihamdik. Ve tebârakesmük. Ve teâlâ ceddük. Ve lâ ilâhe gayruk.', 'Allah\'ım! Sen her türlü eksiklikten uzaksın. Seni daima böyle tenzih eder ve överim. Senin adın mübarektir. Varlığın her şeyden üstündür. Senden başka ilah yoktur.', 'Ebû Dâvûd, Salât; Tirmizî, Salât')}

<h2>Ettehiyyâtü Duası</h2>
<p>Namazın her oturuşunda okunur. Hanefî mezhebine göre vaciptir.</p>
${d('التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ', 'Ettehiyyâtü lillâhi vessalevâtü vettayyibât. Esselâmü aleyke eyyühennebiyyü ve rahmetullâhi ve berakâtüh. Esselâmü aleynâ ve alâ ibâdillâhis-sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve resûlüh.', 'Dil, beden ve mal ile yapılan bütün ibadetler Allah\'adır. Ey Peygamber! Selam, Allah\'ın rahmeti ve bereketi senin üzerine olsun. Selam bizim üzerimize ve Allah\'ın salih kulları üzerine olsun. Şahitlik ederim ki Allah\'tan başka ilah yoktur. Yine şahitlik ederim ki Muhammed O\'nun kulu ve elçisidir.', 'Buhârî, Ezân; Müslim, Salât')}

<h2>Allahümme Salli Duası</h2>
<p>Son oturuşta Ettehiyyâtü'den sonra okunur.</p>
${d('اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ', 'Allâhümme salli alâ Muhammedin ve alâ âli Muhammed. Kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd.', 'Allah\'ım! İbrahim\'e ve İbrahim\'in ailesine rahmet ettiğin gibi Muhammed\'e ve Muhammed\'in ailesine de rahmet eyle. Şüphesiz sen övülmeye layık ve yücesin.', 'Buhârî, Enbiyâ; Müslim, Salât')}

<h2>Allahümme Bârik Duası</h2>
<p>Salli duasının ardından okunur.</p>
${d('اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ', 'Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed. Kemâ bârekte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd.', 'Allah\'ım! İbrahim\'e ve İbrahim\'in ailesine bereket verdiğin gibi Muhammed\'e ve Muhammed\'in ailesine de bereket ver. Şüphesiz sen övülmeye layık ve yücesin.', 'Buhârî, Enbiyâ; Müslim, Salât')}

<h2>Rabbenâ Âtinâ Duası</h2>
${d('رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', 'Rabbenâ âtinâ fid-dünyâ haseneten ve fil-âhireti haseneten ve kınâ azâben-nâr.', 'Rabbimiz! Bize dünyada iyilik ver, ahirette de iyilik ver ve bizi ateş azabından koru.', 'Bakara suresi, 201. ayet')}

<h2>Rabbenağfirlî Duası</h2>
${d('رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ', 'Rabbenağfirlî ve li-vâlideyye ve lil-mü\'minîne yevme yekûmül-hisâb.', 'Rabbimiz! Hesabın görüleceği gün beni, anne babamı ve müminleri bağışla.', 'İbrâhîm suresi, 41. ayet')}

<h2>Kunut Duaları</h2>
<p>Kunut duaları <a href="/ibadet/vitir-namazi-nasil-kilinir/">vitir namazının</a> üçüncü rekâtında, Fâtiha ve sureden sonra tekbir alınıp eller bağlanınca okunur.</p>
<h3>Birinci Kunut Duası</h3>
${d('اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنَسْتَهْدِيكَ وَنُؤْمِنُ بِكَ وَنَتُوبُ إِلَيْكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ كُلَّهُ نَشْكُرُكَ وَلَا نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ', 'Allâhümme innâ nesteînüke ve nestağfiruke ve nestehdîk. Ve nü\'minü bike ve netûbü ileyk. Ve netevekkelü aleyke ve nüsnî aleykel-hayra küllehû neşküruke ve lâ nekfüruk. Ve nahleu ve netrükü men yefcüruk.', 'Allah\'ım! Senden yardım isteriz, günahlarımızı bağışlamanı isteriz, razı olduğun şeylere hidayet etmeni isteriz. Sana inanırız, sana tövbe ederiz. Sana güveniriz. Bize verdiğin bütün nimetleri bilerek seni hayır ile överiz. Sana şükrederiz. Hiçbir nimetini inkâr etmez ve onları başkasından bilmeyiz. Nimetlerini inkâr eden ve sana karşı geleni bırakırız.', 'İbn Ebî Şeybe, el-Musannef')}
<h3>İkinci Kunut Duası</h3>
${d('اللَّهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ وَإِلَيْكَ نَسْعَى وَنَحْفِدُ نَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ', 'Allâhümme iyyâke na\'büdü ve leke nusallî ve nescüdü ve ileyke nes\'â ve nahfidü nercû rahmeteke ve nahşâ azâbeke inne azâbeke bil-küffâri mülhık.', 'Allah\'ım! Biz yalnız sana kulluk ederiz. Namazı yalnız senin için kılarız, ancak sana secde ederiz. Yalnız sana koşar ve sana yaklaştıracak şeyleri kazanmaya çalışırız. Rahmetini umar, azabından korkarız. Şüphesiz senin azabın kâfirlere ulaşır.', 'İbn Ebî Şeybe, el-Musannef')}

<h2>Rükû ve Secde Tesbihleri</h2>
<table>
  <thead><tr><th>Yer</th><th>Okunuşu</th><th>Anlamı</th></tr></thead>
  <tbody>
    <tr><td>Rükû</td><td>Sübhâne rabbiyel-azîm</td><td>Büyük Rabbimi her türlü eksiklikten tenzih ederim.</td></tr>
    <tr><td>Rükûdan kalkarken</td><td>Semiallâhü limen hamideh</td><td>Allah kendisine hamd edeni işitir.</td></tr>
    <tr><td>Doğrulunca</td><td>Rabbenâ lekel-hamd</td><td>Rabbimiz, hamd sanadır.</td></tr>
    <tr><td>Secde</td><td>Sübhâne rabbiyel-a'lâ</td><td>Yüce Rabbimi her türlü eksiklikten tenzih ederim.</td></tr>
  </tbody>
</table>
<p>Namazda okunan sureler için <a href="/kisa-sureler/">Namaz Sureleri</a> sayfasına, namaz dışındaki dualar için <a href="/dualar/">Dualar</a> koleksiyonuna göz atabilirsiniz.</p>
${not('Namaz dualarının')}
`,
    faq: [
      { q: 'Namaz duaları sırasıyla nelerdir?', a: 'Sübhâneke, Ettehiyyâtü, Allahümme Salli, Allahümme Bârik, Rabbenâ Âtinâ ve Rabbenağfirlî. Vitir namazında bunlara ek olarak Kunut duaları okunur.' },
      { q: 'Sübhâneke duası ne zaman okunur?', a: 'Sübhâneke, namazın başında iftitah tekbirinden sonra okunur. İkindi ve yatsının ilk sünnetlerinde üçüncü rekâtın başında da okunur.' },
      { q: 'Ettehiyyâtü hangi oturuşta okunur?', a: 'Ettehiyyâtü hem ilk oturuşta hem son oturuşta okunur. Hanefî mezhebine göre okunması vaciptir.' },
      { q: 'Kunut duasını bilmeyen ne okur?', a: 'Kunut duasını bilmeyen kişi Rabbenâ Âtinâ duasını okuyabilir veya üç kez "Allâhümmağfirlî" diyebilir; bir yandan da Kunut dualarını öğrenmeye çalışır.' },
    ],
    sources: ['Buhârî, Ezân; Enbiyâ', 'Müslim, Salât', 'Bakara suresi, 201. ayet; İbrâhîm suresi, 41. ayet', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },

  // --------------------------------------------------------------- TERAVİH
  {
    slug: 'teravih-namazi-nasil-kilinir',
    category: 'dini-gunler',
    title: 'Teravih Namazı Nasıl Kılınır? Kaç Rekâttır?',
    description:
      'Teravih namazı nasıl kılınır, kaç rekâttır ve ne zaman kılınır? İkişer ve dörder rekât olarak teravih kılınışı, niyeti ve adabı.',
    keywords: ['teravih namazı nasıl kılınır', 'teravih namazı kaç rekat', 'teravih namazı niyeti', 'teravih ne zaman kılınır', 'ramazan namazı'],
    date: '2026-12-27',
    summary: 'Teravih namazının vakti, rekât sayısı, niyeti ve ikişer ya da dörder rekât hâlinde kılınışı.',
    body: `
<p>Teravih, Ramazan gecelerinde yatsı namazından sonra kılınan sünnet-i müekkede bir namazdır. Peygamber Efendimiz (s.a.v.) Ramazan gecelerini ibadetle geçirmeyi şöyle müjdelemiştir:</p>

${v('مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ', 'Kim inanarak ve sevabını Allah\'tan umarak Ramazan gecelerini ibadetle geçirirse geçmiş günahları bağışlanır.', 'Buhârî, Îmân; Müslim, Müsâfirîn')}

<h2>Teravih Namazı Kaç Rekâttır?</h2>
<p>Hanefî mezhebine göre teravih namazı <strong>20 rekâttır</strong>. Hz. Ömer döneminde cemaatle kılınan teravih bu sayı üzerinden yaygınlaşmıştır. Sekiz rekât kılınmasını esas alan görüşler de vardır.</p>

<h2>Teravih Namazı Ne Zaman Kılınır?</h2>
<p>Teravihin vakti, yatsı namazının farzından sonra başlar ve imsak vaktine kadar sürer. Uygulamada yatsının farzı ve son sünnetinden sonra kılınır; ardından <a href="/ibadet/vitir-namazi-nasil-kilinir/">vitir namazı</a> kılınır. Ramazan'da vitir namazının da cemaatle kılınması güzeldir.</p>

<h2>Teravih Namazına Niyet</h2>
<p>"Niyet ettim Allah rızası için teravih namazını kılmaya" diye niyet edilir. Cemaatle kılınıyorsa "uydum hazır olan imama" diye eklenir.</p>

<h2>İkişer Rekât Olarak Kılınışı</h2>
<ol>
  <li>Niyet edilir ve iftitah tekbiri alınır.</li>
  <li>Sübhâneke, Eûzü-Besmele, Fâtiha ve bir sure okunur; rükû ve secdeler yapılır.</li>
  <li>İkinci rekâtta Besmele, Fâtiha ve bir sure okunur; rükû ve secdeler yapılır.</li>
  <li>Oturuşta Ettehiyyâtü, Salli, Bârik ve Rabbenâ duaları okunup selam verilir.</li>
  <li>Bu şekilde on kez iki rekât kılınarak 20 rekât tamamlanır.</li>
</ol>
<p>Teravihin ikişer rekât kılınması daha faziletlidir.</p>

<h2>Dörder Rekât Olarak Kılınışı</h2>
<p>Dörder rekât kılınacaksa ikindi namazının sünneti gibi kılınır:</p>
<ol>
  <li>İlk iki rekât yukarıdaki gibi kılınır.</li>
  <li>İkinci rekâtın sonundaki oturuşta Ettehiyyâtü, Salli ve Bârik okunur.</li>
  <li>Üçüncü rekâta kalkılınca Sübhâneke, Eûzü-Besmele, Fâtiha ve bir sure okunur.</li>
  <li>Dördüncü rekâtın sonunda Ettehiyyâtü, Salli, Bârik ve Rabbenâ okunup selam verilir.</li>
</ol>
<p>Her dört rekâttan sonra kısa bir süre oturup dinlenmek, salavat getirmek ve zikir yapmak müstehaptır. Okunan duaların metni için <a href="/dua-ve-zikir/namaz-dualari-okunusu-ve-anlami/">namaz duaları</a> yazımıza bakabilirsiniz.</p>

<h2>Teravih Hakkında Bilinmesi Gerekenler</h2>
<ul>
  <li>Teravih hem erkekler hem kadınlar için sünnettir.</li>
  <li>Camide cemaatle kılınması kifâî sünnettir; evde tek başına da kılınabilir.</li>
  <li>Oruç tutamayan kişi de teravih kılabilir.</li>
  <li>Teravih namazının kazası yoktur.</li>
</ul>
<p>Ramazan'ın diğer ibadetleri için <a href="/dini-gunler/ramazan-ayi-ve-oruc/">Ramazan ayı ve oruç</a> rehberine, sahur ve iftar saatleri için <a href="/ramazan-imsakiyesi/">Ramazan imsakiyesine</a> bakabilirsiniz.</p>
${not('Teravih namazının')}
`,
    faq: [
      { q: 'Teravih namazı kaç rekâttır?', a: 'Hanefî mezhebine göre teravih namazı 20 rekâttır. İkişer veya dörder rekât hâlinde kılınabilir.' },
      { q: 'Teravih namazı evde kılınır mı?', a: 'Evet. Teravih evde tek başına veya ailece kılınabilir. Camide cemaatle kılınması ise kifâî sünnettir.' },
      { q: 'Oruç tutmayan teravih kılabilir mi?', a: 'Evet. Teravih namazı oruca bağlı değildir; mazereti sebebiyle oruç tutamayan kişi de teravih kılabilir.' },
      { q: 'Teravih namazı kaza edilir mi?', a: 'Hayır. Teravih sünnet bir namazdır ve vakti çıktıktan sonra kaza edilmez.' },
    ],
    sources: ['Buhârî, Îmân 27; Terâvîh 1', 'Müslim, Müsâfirîn 173', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },

  // --------------------------------------------------------- BAYRAM NAMAZI
  {
    slug: 'bayram-namazi-nasil-kilinir',
    category: 'dini-gunler',
    title: 'Bayram Namazı Nasıl Kılınır? Adım Adım Anlatım',
    description:
      'Bayram namazı nasıl kılınır? Ramazan ve Kurban Bayramı namazının niyeti, tekbirleri, vakti ve adım adım kılınışı. Hanefî mezhebine göre rehber.',
    keywords: ['bayram namazı nasıl kılınır', 'bayram namazı kaç rekat', 'bayram namazı niyeti', 'kurban bayramı namazı', 'ramazan bayramı namazı', 'teşrik tekbiri'],
    date: '2026-12-26',
    summary: 'Ramazan ve Kurban Bayramı namazının vakti, niyeti, ilave tekbirleri ve adım adım kılınışı.',
    body: `
<p>Bayram namazı, Ramazan ve Kurban Bayramı'nın ilk günü cemaatle kılınan iki rekâtlık bir namazdır. Hanefî mezhebine göre <a href="/ibadet/cuma-namazi-ve-cuma-gunu-adabi/">Cuma namazı</a> kendisine farz olanlara bayram namazı vaciptir.</p>

${v('فَصَلِّ لِرَبِّكَ وَانْحَرْ', 'O hâlde Rabbin için namaz kıl ve kurban kes.', 'Kevser suresi, 2. ayet')}

<h2>Bayram Namazı Ne Zaman Kılınır?</h2>
<p>Bayram namazının vakti, güneş doğduktan sonra kerahat vaktinin çıkmasıyla (yaklaşık 45 dakika sonra) başlar ve öğle vaktine kadar devam eder. Camilerde kılınış saati her yıl ilan edilir. Bayram tarihleri için <a href="/dini-gunler-takvimi/">Dini Günler Takvimi</a>'ne bakabilirsiniz.</p>

<h2>Bayram Namazına Niyet</h2>
<p>"Niyet ettim Allah rızası için Ramazan (veya Kurban) Bayramı namazını kılmaya, uydum hazır olan imama" diye niyet edilir.</p>

<h2>Bayram Namazının Adım Adım Kılınışı</h2>
<h3>Birinci Rekât</h3>
<ol>
  <li>İmamla birlikte iftitah tekbiri alınır ve eller bağlanır. Sübhâneke okunur.</li>
  <li>İmamla birlikte üç kez tekbir alınır. Her tekbirde eller kaldırılır; ilk ikisinde eller yanlara salınır, üçüncüde bağlanır.</li>
  <li>İmam Fâtiha ve bir sure okur, cemaat dinler. Ardından rükû ve secdeler yapılır.</li>
</ol>
<h3>İkinci Rekât</h3>
<ol>
  <li>İmam Fâtiha ve bir sure okur.</li>
  <li>Rükûya gitmeden önce üç kez tekbir alınır; her birinde eller kaldırılıp yanlara salınır.</li>
  <li>Dördüncü tekbirle rükûya gidilir ve secdeler yapılır.</li>
  <li>Oturuşta Ettehiyyâtü, Salli, Bârik ve Rabbenâ okunup selam verilir.</li>
</ol>
<p>Kolay hatırlamak için: <strong>birinci rekâtta tekbirler okumadan önce, ikinci rekâtta okumadan sonra</strong> alınır.</p>

<h2>Bayram Hutbesi</h2>
<p>Bayram namazında ezan ve kamet yoktur. Hutbe, Cuma'nın aksine namazdan sonra okunur. Hutbeyi dinlemek sünnettir.</p>

<h2>Teşrik Tekbiri</h2>
<p>Kurban Bayramı'nın arefe günü sabah namazından bayramın dördüncü günü ikindi namazına kadar, her farz namazın ardından bir kez teşrik tekbiri getirmek vaciptir:</p>
${d('اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ لَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ', 'Allâhü ekber Allâhü ekber. Lâ ilâhe illallâhü vallâhü ekber. Allâhü ekber ve lillâhil-hamd.', 'Allah en büyüktür, Allah en büyüktür. Allah\'tan başka ilah yoktur. Allah en büyüktür, Allah en büyüktür. Hamd Allah\'a mahsustur.', 'İbn Ebî Şeybe, el-Musannef')}

<h2>Bayram Günü Adabı</h2>
<ul>
  <li>Gusül almak, temiz ve güzel elbiseler giymek.</li>
  <li>Ramazan Bayramı'nda namazdan önce hurma gibi tatlı bir şey yemek; Kurban Bayramı'nda yemeği namaz sonrasına bırakmak.</li>
  <li>Ramazan Bayramı'nda <a href="/ibadet/fitre-nedir-kimlere-verilir/">fitreyi</a> namazdan önce vermek.</li>
  <li>Akrabaları ve komşuları ziyaret etmek, küskünleri barıştırmak.</li>
</ul>
<p>Kurban ibadeti hakkında ayrıntılar için <a href="/dini-gunler/kurban-ibadeti-ve-kurban-bayrami/">Kurban nedir?</a> yazımızı okuyabilirsiniz.</p>
${not('Bayram namazının')}
`,
    faq: [
      { q: 'Bayram namazı kaç rekâttır?', a: 'Bayram namazı iki rekâttır. Her rekâtta üçer ilave tekbir alınır.' },
      { q: 'Bayram namazı tek başına kılınır mı?', a: 'Hanefî mezhebine göre bayram namazı cemaatle kılınır; tek başına kılınmaz ve kazası yoktur.' },
      { q: 'Bayram namazı farz mıdır?', a: 'Hanefî mezhebine göre bayram namazı, Cuma namazı kendisine farz olanlara vaciptir.' },
      { q: 'Teşrik tekbiri ne zaman getirilir?', a: 'Kurban Bayramı arefesinin sabah namazından bayramın dördüncü günü ikindi namazına kadar, toplam 23 vakit farz namazın ardından getirilir.' },
    ],
    sources: ['Kevser suresi, 2. ayet', 'Buhârî, Îdeyn', 'Müslim, Salâtü\'l-îdeyn', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },

  // ----------------------------------------------------------- VİTİR NAMAZI
  {
    slug: 'vitir-namazi-nasil-kilinir',
    category: 'ibadet',
    title: 'Vitir Namazı Nasıl Kılınır? Kaç Rekâttır?',
    description:
      'Vitir namazı nasıl kılınır, kaç rekâttır ve ne zaman kılınır? Kunut tekbiri, Kunut duası ve vitir namazının adım adım kılınışı.',
    keywords: ['vitir namazı nasıl kılınır', 'vitir namazı kaç rekat', 'vitir namazı ne zaman kılınır', 'kunut duası', 'vitir namazı vacip mi'],
    date: '2026-12-25',
    summary: 'Üç rekâtlık vitir namazının vakti, hükmü, Kunut tekbiri ve adım adım kılınışı.',
    body: `
<p>Vitir, "tek" anlamına gelir. Yatsı namazından sonra kılınan ve gecenin namazlarını tek rekâtla tamamlayan namazdır. Hanefî mezhebine göre vaciptir.</p>

${v('اجْعَلُوا آخِرَ صَلَاتِكُمْ بِاللَّيْلِ وِتْرًا', 'Gece kıldığınız namazların sonuncusunu vitir yapın.', 'Buhârî, Vitr; Müslim, Müsâfirîn')}

<h2>Vitir Namazı Kaç Rekâttır ve Ne Zaman Kılınır?</h2>
<p>Hanefî mezhebine göre vitir namazı <strong>üç rekâttır</strong> ve tek selamla kılınır. Vakti, yatsı namazından sonra başlar ve imsak vaktine kadar sürer. Gece uyanabileceğinden emin olan kişinin vitri gecenin sonuna bırakması daha faziletlidir; emin olmayan yatmadan önce kılar.</p>

<h2>Vitir Namazının Adım Adım Kılınışı</h2>
<ol>
  <li><strong>Niyet:</strong> "Niyet ettim Allah rızası için vitir namazını kılmaya" diye niyet edilir ve iftitah tekbiri alınır.</li>
  <li><strong>Birinci rekât:</strong> Sübhâneke, Eûzü-Besmele, Fâtiha ve bir sure okunur; rükû ve secdeler yapılır.</li>
  <li><strong>İkinci rekât:</strong> Besmele, Fâtiha ve bir sure okunur; rükû ve secdelerden sonra oturulup yalnızca Ettehiyyâtü okunur.</li>
  <li><strong>Üçüncü rekât:</strong> Ayağa kalkılır; Besmele, Fâtiha ve bir sure okunur.</li>
  <li><strong>Kunut tekbiri:</strong> Eller kaldırılarak "Allâhü ekber" denir ve eller yeniden bağlanır. Kunut duaları okunur.</li>
  <li>Rükû ve secdeler yapılır. Son oturuşta Ettehiyyâtü, Salli, Bârik ve Rabbenâ okunup selam verilir.</li>
</ol>
<p>Vitir namazını akşam namazının farzından ayıran iki nokta vardır: üçüncü rekâtta da Fâtiha'dan sonra sure okunur ve rükûdan önce Kunut tekbiri ile Kunut duaları yer alır.</p>

<h2>Kunut Duaları</h2>
<p>Kunut dualarının Arapça metni, okunuşu ve anlamı için <a href="/dua-ve-zikir/namaz-dualari-okunusu-ve-anlami/#kunut-dualari">Kunut duaları</a> bölümüne bakabilirsiniz. Kunut duasını bilmeyen kişi "Rabbenâ âtinâ" duasını okuyabilir ya da üç kez "Allâhümmağfirlî" diyebilir.</p>

<h2>Vitir Namazında Sık Karşılaşılan Durumlar</h2>
<ul>
  <li><strong>Kunut unutulursa:</strong> Rükûya gidildikten sonra hatırlanırsa geri dönülmez; namazın sonunda <a href="/ibadet/sehiv-secdesi-nasil-yapilir/">sehiv secdesi</a> yapılır.</li>
  <li><strong>Vakti kaçırılırsa:</strong> Vitir vacip olduğu için <a href="/ibadet/kaza-namazi-nasil-kilinir/">kaza edilir</a>.</li>
  <li><strong>Ramazan'da:</strong> <a href="/dini-gunler/teravih-namazi-nasil-kilinir/">Teravih namazından</a> sonra cemaatle kılınır.</li>
  <li><strong>Yolculukta:</strong> Vitir kısaltılmaz, üç rekât olarak kılınır.</li>
</ul>
${not('Vitir namazının')}
`,
    faq: [
      { q: 'Vitir namazı kaç rekâttır?', a: 'Hanefî mezhebine göre vitir namazı üç rekâttır ve tek selamla kılınır.' },
      { q: 'Vitir namazı vacip midir?', a: 'Evet, Hanefî mezhebine göre vitir namazı vaciptir. Diğer üç mezhepte sünnettir.' },
      { q: 'Vitir namazında Kunut unutulursa ne yapılır?', a: 'Rükûya gidildikten sonra hatırlanırsa geri dönülmez, namazın sonunda sehiv secdesi yapılır.' },
      { q: 'Vitir namazı kaza edilir mi?', a: 'Evet. Hanefî mezhebine göre vaktinde kılınamayan vitir namazı kaza edilir.' },
    ],
    sources: ['Buhârî, Vitr 4', 'Müslim, Müsâfirîn 151', 'Ebû Dâvûd, Vitr', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },

  // ----------------------------------------------------------- SEHİV SECDESİ
  {
    slug: 'sehiv-secdesi-nasil-yapilir',
    category: 'ibadet',
    title: 'Sehiv Secdesi Nasıl Yapılır? Ne Zaman Gerekir?',
    description:
      'Sehiv secdesi nasıl yapılır ve hangi durumlarda gerekir? Namazda unutma ve yanılma hâllerinde sehiv secdesinin adım adım yapılışı.',
    keywords: ['sehiv secdesi nasıl yapılır', 'sehiv secdesi ne zaman yapılır', 'sehiv secdesi gerektiren durumlar', 'namazda yanılma', 'yanılma secdesi'],
    date: '2026-12-24',
    summary: 'Namazda unutma veya yanılma olduğunda yapılan sehiv secdesinin sebepleri ve adım adım yapılışı.',
    body: `
<p>Sehiv secdesi, namazda unutarak veya yanılarak yapılan bazı hataları telafi etmek için namazın sonunda yapılan iki secdedir. Peygamber Efendimiz (s.a.v.) şöyle buyurmuştur:</p>

${v('إِذَا شَكَّ أَحَدُكُمْ فِي صَلَاتِهِ فَلْيَتَحَرَّ الصَّوَابَ فَلْيُتِمَّ عَلَيْهِ ثُمَّ لِيُسَلِّمْ ثُمَّ يَسْجُدْ سَجْدَتَيْنِ', 'Biriniz namazında şüpheye düşerse doğruyu araştırsın, namazını ona göre tamamlasın, sonra selam versin ve iki secde yapsın.', 'Buhârî, Salât; Müslim, Mesâcid')}

<h2>Sehiv Secdesi Nasıl Yapılır?</h2>
<ol>
  <li>Son oturuşta Ettehiyyâtü okunur.</li>
  <li>Sağ tarafa selam verilir.</li>
  <li>"Allâhü ekber" diyerek secdeye gidilir ve üç kez "Sübhâne rabbiyel-a'lâ" denir.</li>
  <li>Tekbirle oturulur, ardından ikinci secde yapılır.</li>
  <li>Oturulur; Ettehiyyâtü, Salli, Bârik ve Rabbenâ duaları okunur.</li>
  <li>Sağa ve sola selam verilerek namaz bitirilir.</li>
</ol>

<h2>Sehiv Secdesi Ne Zaman Gerekir?</h2>
<p>Hanefî mezhebine göre namazın vaciplerinden birinin unutularak terk edilmesi veya geciktirilmesi, ya da bir farzın geciktirilmesi sehiv secdesini gerektirir. Başlıca örnekler:</p>
<ul>
  <li>Fâtiha'yı veya Fâtiha'dan sonraki sureyi unutmak.</li>
  <li>Farz namazların ilk iki rekâtında Fâtiha'yı iki kez okumak.</li>
  <li>Üç veya dört rekâtlı namazlarda ilk oturuşu unutmak.</li>
  <li>Ettehiyyâtü'yü okumayı unutmak.</li>
  <li><a href="/ibadet/vitir-namazi-nasil-kilinir/">Vitir namazında</a> Kunut'u unutmak.</li>
  <li>İlk oturuşta Ettehiyyâtü'den sonra yanılarak Salli duasını okumak.</li>
  <li>İmamın sesli okunacak yerde gizli, gizli okunacak yerde sesli okuması.</li>
</ul>

<h2>Sehiv Secdesi Gerekmeyen Durumlar</h2>
<ul>
  <li>Sübhâneke, Eûzü-Besmele, tekbirler ve tesbihler gibi sünnetlerin unutulması.</li>
  <li>Bir farzın (örneğin rükû veya secdenin) terk edilmesi; bu durumda sehiv secdesi yeterli olmaz, eksik farz tamamlanır veya namaz yeniden kılınır.</li>
  <li>Bir vacibin bilerek terk edilmesi; bu durumda namazın yeniden kılınması gerekir.</li>
</ul>

<h2>Rekât Sayısında Şüphe Edilirse</h2>
<p>Kişi kaç rekât kıldığında ilk kez şüpheye düşerse namazı yeniden kılar. Sık sık şüpheye düşen kişi ise kuvvetli kanaatine göre hareket eder; bir kanaate varamazsa az olan sayıyı esas alır ve sonunda sehiv secdesi yapar.</p>

<h2>Cemaatle Kılınan Namazda</h2>
<p>İmam sehiv secdesi yaparsa cemaat de onunla birlikte yapar. İmama uyan kişinin kendi hatası için ayrıca sehiv secdesi yapması gerekmez. Namazın temel adımları için <a href="/ibadet/namaz-nasil-kilinir/">Namaz Nasıl Kılınır?</a> rehberine bakabilirsiniz.</p>
${not('Sehiv secdesinin')}
`,
    faq: [
      { q: 'Sehiv secdesi kaç secdedir?', a: 'Sehiv secdesi, namazın sonunda yapılan iki secdedir.' },
      { q: 'Sübhâneke unutulursa sehiv secdesi gerekir mi?', a: 'Hayır. Sübhâneke sünnet olduğu için unutulması sehiv secdesini gerektirmez.' },
      { q: 'Bir namazda birden fazla hata yapılırsa ne olur?', a: 'Aynı namazda birden fazla hata yapılsa da bir sehiv secdesi yeterlidir.' },
      { q: 'Sehiv secdesi yapmayı unutan ne yapar?', a: 'Selamdan sonra namaza aykırı bir davranışta bulunmadan hatırlarsa hemen sehiv secdesini yapar. Aksi hâlde sorumluluk düşer.' },
    ],
    sources: ['Buhârî, Salât 31; Sehv', 'Müslim, Mesâcid 89', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },

  // ------------------------------------------------------------------ FİTRE
  {
    slug: 'fitre-nedir-kimlere-verilir',
    category: 'ibadet',
    title: 'Fitre Nedir? Kimler Verir, Kimlere Verilir?',
    description:
      'Fitre (fıtır sadakası) nedir, kimler verir, kimlere verilir ve ne zaman ödenir? Fitre miktarı ve fidye ile farkı hakkında sade rehber.',
    keywords: ['fitre nedir', 'fitre kimlere verilir', 'fitre ne zaman verilir', 'fıtır sadakası', 'fitre kimler verir', 'fitre ve fidye farkı'],
    date: '2026-12-23',
    summary: 'Fıtır sadakasının (fitrenin) hükmü, kimlerin vereceği, kimlere ve ne zaman verileceği ile fidyeden farkı.',
    body: `
<p>Fitre ya da fıtır sadakası, Ramazan ayının sonuna ulaşan ve temel ihtiyaçlarının dışında nisap miktarı mala sahip olan Müslümanların vermesi gereken bir sadakadır. Hanefî mezhebine göre vaciptir.</p>

${v('فَرَضَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ زَكَاةَ الْفِطْرِ طُهْرَةً لِلصَّائِمِ مِنَ اللَّغْوِ وَالرَّفَثِ وَطُعْمَةً لِلْمَسَاكِينِ', 'Resûlullah (s.a.v.) fıtır sadakasını, oruçluyu boş ve çirkin sözlerden arındırmak ve yoksullara yiyecek olmak üzere farz kıldı.', 'Ebû Dâvûd, Zekât; İbn Mâce, Zekât')}

<h2>Fitreyi Kimler Verir?</h2>
<p>Hanefî mezhebine göre borçları ve temel ihtiyaçları dışında nisap miktarı mala sahip olan her Müslüman fitre vermekle yükümlüdür. <a href="/ibadet/zekat-nedir-kimlere-verilir/">Zekâttan</a> farklı olarak bu malın artıcı olması ve üzerinden bir yıl geçmesi şart değildir.</p>
<ul>
  <li>Kişi kendisi ve ergenlik çağına gelmemiş çocukları adına fitre verir.</li>
  <li>Eşi ve yetişkin çocukları adına vermek zorunda değildir; ancak onların izniyle verebilir.</li>
  <li>Mazereti sebebiyle oruç tutamayan kişi de şartları taşıyorsa fitre verir.</li>
</ul>

<h2>Fitre Kimlere Verilir?</h2>
<p>Fitre, zekât verilebilecek ihtiyaç sahiplerine verilir. Öncelikle yakın çevredeki ve akrabalardan ihtiyaç sahibi olanlar gözetilir.</p>
<p>Fitre şu kişilere verilmez:</p>
<ul>
  <li>Anne, baba, dede ve nine.</li>
  <li>Çocuklar ve torunlar.</li>
  <li>Eş.</li>
  <li>Nisap miktarı mala sahip olanlar.</li>
</ul>

<h2>Fitre Ne Zaman Verilir?</h2>
<p>Fitrenin vacip olma vakti Ramazan Bayramı'nın birinci günü imsak vaktidir. Bununla birlikte Ramazan ayı içinde, ihtiyaç sahiplerinin bayram hazırlığını yapabilmesi için önceden verilmesi uygundur. En geç <a href="/dini-gunler/bayram-namazi-nasil-kilinir/">bayram namazından</a> önce verilmesi tavsiye edilir. Bayramdan sonraya kalırsa borç düşmez, yine ödenmesi gerekir.</p>

<h2>Fitre Miktarı Ne Kadardır?</h2>
<p>Fitre miktarı her yıl Diyanet İşleri Başkanlığı tarafından, bir kişinin bir günlük gıda ihtiyacı esas alınarak açıklanır. Açıklanan tutar asgari miktardır; imkânı olanlar daha fazlasını verebilir. Aileniz için toplam tutarı <a href="/zekat-hesaplama/#fitre">fitre hesaplama aracımızla</a> bulabilirsiniz.</p>

<h2>Fitre ile Fidye Arasındaki Fark</h2>
<table>
  <thead><tr><th></th><th>Fitre</th><th>Fidye</th></tr></thead>
  <tbody>
    <tr><td>Kim verir?</td><td>Nisap miktarı mala sahip Müslüman</td><td>Oruç tutmaya gücü yetmeyen yaşlı ve iyileşme ümidi olmayan hasta</td></tr>
    <tr><td>Ne kadar?</td><td>Kişi başına bir fitre</td><td>Tutulamayan her gün için bir fitre miktarı</td></tr>
    <tr><td>Ne zaman?</td><td>Ramazan içinde veya bayram namazından önce</td><td>Ramazan içinde veya sonrasında</td></tr>
  </tbody>
</table>
<p>Geçici hastalık veya yolculuk sebebiyle tutulamayan oruçlar için fidye değil, <a href="/dini-gunler/orucu-bozan-durumlar-ve-kaza-orucu/">kaza orucu</a> gerekir.</p>
${not('Fitrenin')}
`,
    faq: [
      { q: 'Fitre vermek farz mıdır?', a: 'Hanefî mezhebine göre fitre vaciptir. Diğer üç mezhepte farz kabul edilir.' },
      { q: 'Oruç tutmayan fitre verir mi?', a: 'Evet. Fitre oruca bağlı değildir; nisap miktarı mala sahip olan kişi, oruç tutamamış olsa da fitre verir.' },
      { q: 'Fitre kardeşe verilir mi?', a: 'Evet. Kardeş, amca, dayı, hala ve teyze gibi akrabalar ihtiyaç sahibiyse onlara fitre verilebilir.' },
      { q: 'Fitre bayramdan sonra verilebilir mi?', a: 'Bayram namazından önce verilmesi tavsiye edilir. Verilmemişse bayramdan sonra da ödenmesi gerekir.' },
    ],
    sources: ['Buhârî, Zekât 70-71', 'Ebû Dâvûd, Zekât 18', 'İbn Mâce, Zekât 21', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
];
