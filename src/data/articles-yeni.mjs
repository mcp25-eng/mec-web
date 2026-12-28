import { v } from './helpers.mjs';

// Hanefî mezhebi esaslı ek rehberler. Fıkhî ayrıntılar mezheplere göre değişebilir;
// her yazının sonunda bu uyarı yer alır.
export const yeni = [
  // -------------------------------------------------------------- TEYEMMÜM
  {
    slug: 'teyemmum-nasil-yapilir',
    category: 'ibadet',
    title: 'Teyemmüm Nasıl Yapılır? Teyemmümün Farzları ve Şartları',
    description:
      'Teyemmüm nasıl yapılır? Teyemmümün farzları, şartları, adım adım yapılışı ve teyemmümü bozan durumlar. Hanefî mezhebine göre sade rehber.',
    keywords: ['teyemmüm nasıl yapılır', 'teyemmümün farzları', 'teyemmüm abdesti', 'su yokken namaz', 'teyemmümü bozan şeyler'],
    date: '2026-12-04',
    summary: 'Su bulunmadığında veya kullanılamadığında temiz toprakla alınan teyemmümün farzları, şartları ve adım adım yapılışı.',
    body: `
<p>Teyemmüm, su bulunmadığında veya suyun kullanılması sağlık açısından zararlı olduğunda, temiz toprak ya da toprak cinsinden bir maddeyle abdest ve gusül yerine geçen bir taharet şeklidir. Allah Teâlâ şöyle buyurur:</p>

${v('فَلَمْ تَجِدُوا مَاءً فَتَيَمَّمُوا صَعِيدًا طَيِّبًا فَامْسَحُوا بِوُجُوهِكُمْ وَأَيْدِيكُم مِّنْهُ', 'Su bulamazsanız temiz bir toprakla teyemmüm edin; yüzlerinizi ve ellerinizi ondan mesh edin.', 'Mâide suresi, 6. ayet')}

<h2>Teyemmüm Ne Zaman Yapılır?</h2>
<ul>
  <li>Kullanılabilecek su, yaklaşık bir mil (1,5-2 km) mesafede bulunmuyorsa.</li>
  <li>Su varsa ama hastalık, yara veya şiddetli soğuk nedeniyle kullanmak sağlığa zarar verecekse.</li>
  <li>Su, içme ve zaruri ihtiyaç için ancak yetecek kadar azsa.</li>
</ul>
<p>Su bulunup kullanılabilecek duruma gelince teyemmüm bozulur ve abdest ya da gusül almak gerekir.</p>

<h2>Teyemmümün Farzları</h2>
<p>Hanefî mezhebine göre teyemmümün iki farzı vardır:</p>
<ol>
  <li><strong>Niyet:</strong> Hadesten temizlenmeye niyet etmek.</li>
  <li><strong>İki mesh:</strong> Yüzün tamamını ve dirseklere kadar kolları mesh etmek.</li>
</ol>

<h2>Teyemmüm Adım Adım Nasıl Yapılır?</h2>
<ol>
  <li>Kollar sıvanır, yüzük gibi mesh'e engel olacak şeyler çıkarılır.</li>
  <li>Niyet edilir. Eller temiz toprağa, taşa veya toprak cinsinden bir yüzeye bir kez vurulur; eller silkelenip yüzün tamamı mesh edilir.</li>
  <li>Eller ikinci kez toprağa vurulur ve bu kez sağ kolla sol kol, sol kolla sağ kol dirseklere kadar mesh edilir.</li>
</ol>
<p>Toprak ellerin her yerine bulaşmak zorunda değildir; önemli olan mesh'in yapılmış olmasıdır. Duvar sıvası, taş ve tuğla gibi toprak cinsinden temiz yüzeylerle de teyemmüm yapılabilir.</p>

<h2>Teyemmümü Bozan Durumlar</h2>
<ul>
  <li>Abdesti bozan her şey teyemmümü de bozar. <a href="/ibadet/abdest-nasil-alinir/">Abdesti bozan durumlar</a> için ilgili rehbere bakabilirsiniz.</li>
  <li>Suyu kullanma imkânının doğması.</li>
  <li>Gusül yerine yapılmışsa, guslü gerektiren bir durumun tekrar etmesi.</li>
</ul>
<p>Teyemmümle, abdestle kılınan bütün namazlar kılınabilir; bir teyemmümle birden fazla vakit namazı kılınması Hanefî mezhebinde caizdir.</p>
<p><em>Not: Teyemmümün ayrıntıları mezheplere göre farklılık gösterir. Burada Hanefî mezhebi esas alınmıştır. Kesin bilgi için Diyanet İlmihali'ne veya bir din görevlisine danışabilirsiniz.</em></p>
`,
    faq: [
      { q: 'Teyemmümün farzları kaç tanedir?', a: 'Hanefî mezhebine göre teyemmümün iki farzı vardır: niyet etmek ve yüz ile dirseklere kadar kolları mesh etmek.' },
      { q: 'Bir teyemmümle kaç namaz kılınır?', a: 'Hanefî mezhebine göre bir teyemmüm, bozulmadığı sürece birden fazla vakit namazı için yeterlidir.' },
      { q: 'Su bulununca teyemmümle kılınan namaz iade edilir mi?', a: 'Hayır. Vaktinde, meşru bir sebeple teyemmümle kılınan namaz, su sonradan bulunsa da iade edilmez.' },
      { q: 'Teyemmüm abdestsizliği tamamen giderir mi?', a: 'Teyemmüm, su bulunmadığı sürece abdest ve guslün yerine geçer; su kullanılabilir hale gelince hükmü sona erer.' },
    ],
    sources: ['Mâide suresi, 6. ayet', 'Buhârî, Teyemmüm 1', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },

  // ----------------------------------------------------------------- GUSÜL
  {
    slug: 'gusul-abdesti-nasil-alinir',
    category: 'ibadet',
    title: 'Gusül Abdesti Nasıl Alınır? Boy Abdestinin Farzları',
    description:
      'Gusül abdesti (boy abdesti) nasıl alınır? Guslün farzları, sünnetleri, adım adım alınışı ve guslü gerektiren durumlar. Hanefî mezhebine göre rehber.',
    keywords: ['gusül abdesti nasıl alınır', 'boy abdesti', 'guslün farzları', 'boy abdesti nasıl alınır', 'gusül abdesti'],
    date: '2026-12-05',
    summary: 'Boy abdestinin (guslün) farzları, sünnetleri, adım adım alınışı ve hangi durumlarda farz olduğu.',
    body: `
<p>Gusül, cünüplük ve benzeri durumlarda bütün vücudun suyla yıkanması demektir; halk arasında boy abdesti olarak bilinir. Kur'an-ı Kerim'de şöyle buyrulur:</p>

${v('وَإِن كُنتُمْ جُنُبًا فَاطَّهَّرُوا', 'Eğer cünüp iseniz iyice temizlenin.', 'Mâide suresi, 6. ayet')}

<h2>Gusül Ne Zaman Farz Olur?</h2>
<ul>
  <li>Cünüplük hâlinde (cinsel ilişki veya meni gelmesi).</li>
  <li>Hayız ve nifas kanının kesilmesinden sonra.</li>
  <li>Müslüman olan bir kişinin, daha önce gusül gerektiren bir durumda idiyse.</li>
</ul>
<p>Gusülsüzken namaz kılınamaz, Kur'an'a el sürülemez ve Kâbe tavaf edilemez.</p>

<h2>Guslün Farzları</h2>
<p>Hanefî mezhebine göre guslün üç farzı vardır:</p>
<ol>
  <li><strong>Mazmaza:</strong> Suyu ağzın her tarafına ulaştırmak.</li>
  <li><strong>İstinşak:</strong> Suyu burnun yumuşağına kadar çekmek.</li>
  <li><strong>Bütün vücudu yıkamak:</strong> Saç dipleri dâhil, kuru yer kalmayacak şekilde.</li>
</ol>
<p>Diş dolgusu, kaplama ve oje gibi suyun ulaşmasına engel olan şeyler konusunda mezhepler ve çağdaş fetvalar farklı değerlendirmeler yapar; kişisel durumunuz için bir din görevlisine danışmanız gerekir.</p>

<h2>Gusül Adım Adım Nasıl Alınır?</h2>
<ol>
  <li>Önce besmele çekilir ve niyet edilir. Niyetin dil ile söylenmesi şart değildir.</li>
  <li>Eller yıkanır, varsa bedendeki necaset temizlenir.</li>
  <li><a href="/ibadet/abdest-nasil-alinir/">Namaz abdesti</a> alınır.</li>
  <li>Önce başa, sonra sağ omuza, sonra sol omuza üçer kez su dökülür.</li>
  <li>Bütün vücut, suyun ulaşmadığı yer kalmayacak şekilde ovalanarak yıkanır.</li>
</ol>
<p>Bu sıra sünnettir; farz olan, üç farzın yerine getirilmesidir. Duş alırken ağız ve burnun yıkanması unutulursa gusül geçerli olmaz.</p>

<h2>Guslün Sünnetleri</h2>
<ul>
  <li>Besmele ile başlamak ve niyet etmek.</li>
  <li>Önce namaz abdestini almak.</li>
  <li>Her organı üç kez yıkamak.</li>
  <li>Suyun ulaşmadığı yer kalmaması için bedeni ovmak.</li>
</ul>
<p><em>Not: Guslün ayrıntıları mezheplere göre farklılık gösterir. Burada Hanefî mezhebi esas alınmıştır. Kesin bilgi için Diyanet İlmihali'ne veya bir din görevlisine danışabilirsiniz.</em></p>
`,
    faq: [
      { q: 'Gusül abdestinin farzları nelerdir?', a: 'Hanefî mezhebine göre üçtür: ağıza su vermek (mazmaza), burna su vermek (istinşak) ve bütün vücudu yıkamak.' },
      { q: 'Duş almak gusül yerine geçer mi?', a: 'Ağıza ve burna su verilir ve vücudun her yeri yıkanırsa duş, gusül yerine geçer. Ağız ve burun yıkanmadan alınan duş gusül sayılmaz.' },
      { q: 'Gusül alırken ayrıca abdest almak gerekir mi?', a: 'Gusül, namaz abdestini de kapsar. Gusülle birlikte namaz abdesti de alınmış olur; yeniden abdest almak gerekmez.' },
      { q: 'Gusülsüz Kur\'an okunur mu?', a: 'Hanefî mezhebine göre cünüpken Kur\'an\'a el sürmek ve ayet okumak caiz değildir; zikir ve dua niteliğindeki kısa sözler bundan ayrı değerlendirilir.' },
    ],
    sources: ['Mâide suresi, 6. ayet', 'Buhârî, Gusül 1', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },

  // ------------------------------------------------------------ KAZA NAMAZI
  {
    slug: 'kaza-namazi-nasil-kilinir',
    category: 'ibadet',
    title: 'Kaza Namazı Nasıl Kılınır? Kaçırılan Namazların Kazası',
    description:
      'Kaza namazı nasıl kılınır? Hangi namazlar kazaya kalır, niyet ve tertip nasıl olur? Hanefî mezhebine göre kaza namazı rehberi.',
    keywords: ['kaza namazı nasıl kılınır', 'kaza namazı', 'kaçırılan namaz', 'namaz kazası', 'tertip', 'vitir namazı kazası'],
    date: '2026-12-06',
    summary: 'Vaktinde kılınamayan farz ve vacip namazların nasıl kaza edileceği: niyet, tertip ve kaza namazının kılınışı.',
    body: `
<p>Vaktinde kılınamayan farz namazın sonradan kılınmasına kaza denir. Namazı unutan veya uyuyakalan kişi onu hatırlar hatırlamaz kılar. Peygamber Efendimiz (s.a.v.) şöyle buyurmuştur:</p>

${v('مَنْ نَسِيَ صَلَاةً أَوْ نَامَ عَنْهَا فَكَفَّارَتُهَا أَنْ يُصَلِّيَهَا إِذَا ذَكَرَهَا', 'Bir namazı unutan veya uyuyakalıp kılamayan kimse, hatırladığında onu kılsın; onun kefareti budur.', 'Buhârî, Mevâkît 37; Müslim, Mesâcid 314')}

<h2>Hangi Namazlar Kaza Edilir?</h2>
<ul>
  <li><strong>Beş vakit farz namaz</strong> kaza edilir.</li>
  <li><strong>Vitir namazı</strong> Hanefî mezhebinde vacip olduğu için kaza edilir.</li>
  <li><strong>Sünnet namazlar</strong> kural olarak kaza edilmez. Sabah namazının sünneti, öğle vaktine kadar farzla birlikte kaza edilebilir.</li>
</ul>
<p>Bilerek, mazeretsiz terk edilen namaz için de kaza gerekir; ancak bu, sorumluluğu ortadan kaldırmaz. Tövbe etmek ve bir daha terk etmemeye karar vermek ayrıca gereklidir.</p>

<h2>Kaza Namazı Nasıl Kılınır?</h2>
<ol>
  <li><strong>Niyet:</strong> "Vakti geçmiş ilk sabah namazının farzını kılmaya" diye niyet edilir. Hangi günün namazı olduğu bilinmiyorsa "üzerimdeki ilk sabah namazı" diye niyet yeterlidir.</li>
  <li><strong>Kılınış:</strong> Kaza namazı, vakit namazıyla aynı şekilde kılınır. Rekât sayıları değişmez: sabah farzı 2, öğle 4, ikindi 4, akşam 3, yatsı 4, vitir 3 rekâttır. Ayrıntılı kılınış için <a href="/ibadet/namaz-nasil-kilinir/">namaz nasıl kılınır</a> rehberine bakabilirsiniz.</li>
  <li><strong>Kıraat:</strong> Öğle ve ikindi kazalarında kıraat gizli yapılır. Sabah, akşam ve yatsı kazalarını tek başına kılan kişi gizli veya sesli okuyabilir.</li>
</ol>

<h2>Tertip: Sırayı Gözetmek</h2>
<p>Hanefî mezhebine göre kaza namazlarını, kaçırıldıkları sırayla kılmak vaciptir. Ancak üzerinizde altı vakitten fazla kaza namazı birikmişse tertip sorumluluğu düşer; hangi namazdan başlanırsa başlansın olur. Kazalar altının altına indiğinde tertip yeniden aranır.</p>
<p>Kaç vakit borcunuz olduğunu yaklaşık olarak hesaplamak için sitemizdeki <a href="/kaza-namazi-hesaplama/">kaza namazı hesaplama</a> aracını kullanabilirsiniz.</p>

<h2>Kaza Namazı Ne Zaman Kılınır?</h2>
<p>Kerahat vakitleri (güneşin doğuşu, tam tepede olduğu an ve batışı) dışında günün her saatinde kaza namazı kılınabilir. Beş vakit namazın sünnetlerinden önce veya sonra, her gün düzenli bir programla kılınması borcun erimesini kolaylaştırır.</p>
<p><em>Not: Kaza namazının ayrıntıları mezheplere göre farklılık gösterir. Burada Hanefî mezhebi esas alınmıştır. Kesin bilgi için Diyanet İlmihali'ne veya bir din görevlisine danışabilirsiniz.</em></p>
`,
    faq: [
      { q: 'Sünnet namazlar kaza edilir mi?', a: 'Hayır, sünnet namazlar kural olarak kaza edilmez. Yalnızca sabah namazının sünneti, öğle vaktine kadar farzıyla birlikte kaza edilebilir.' },
      { q: 'Kaza namazında sesli mi okunur?', a: 'Hanefî mezhebine göre öğle ve ikindi kazaları gizli okunur. Sabah, akşam ve yatsı kazalarını tek başına kılan kişi gizli ya da sesli okuyabilir.' },
      { q: 'Vitir namazı kaza edilir mi?', a: 'Evet. Hanefî mezhebinde vitir vacip olduğundan, vakti çıkınca kaza edilmesi gerekir.' },
      { q: 'Kaçırılan namazların sırası önemli mi?', a: 'Hanefî mezhebinde altı vakti aşmayan kazalarda sıra (tertip) gözetmek vaciptir. Altıdan fazla kaza birikince tertip düşer.' },
    ],
    sources: ['Buhârî, Mevâkît 37', 'Müslim, Mesâcid 314', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },

  // ------------------------------------------------------------- SEFERİLİK
  {
    slug: 'yolculukta-namaz-seferilik',
    category: 'ibadet',
    title: 'Yolculukta Namaz Nasıl Kılınır? Seferilik ve Namazı Kısaltmak',
    description:
      'Yolculukta namaz nasıl kılınır? Seferilik nedir, kaç kilometreden başlar, dört rekâtlı farzlar nasıl ikiye iner? Hanefî mezhebine göre sefer rehberi.',
    keywords: ['yolculukta namaz', 'seferilik', 'seferi namaz', 'namazı kısaltmak', 'kasr', '90 kilometre'],
    date: '2026-12-07',
    summary: 'Seferîlik mesafesi, seferde namazların nasıl kısaltılacağı ve yolcunun namazla ilgili hükümleri.',
    body: `
<p>Yolculuk, İslam'da bir kolaylık sebebidir. Allah Teâlâ, yolculukta namazın kısaltılabileceğini bildirmiştir:</p>

${v('وَإِذَا ضَرَبْتُمْ فِي الْأَرْضِ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَن تَقْصُرُوا مِنَ الصَّلَاةِ', 'Yeryüzünde yolculuğa çıktığınızda namazı kısaltmanızda size bir günah yoktur.', 'Nisâ suresi, 101. ayet')}

<h2>Seferî Sayılmak İçin Mesafe ve Süre</h2>
<p>Hanefî mezhebine göre seferîlik, bir kimsenin yerleşim yerinden yaklaşık <strong>90 kilometrelik</strong> (üç günlük) bir yola çıkmasıyla başlar. Gidilen yerde <strong>15 günden az</strong> kalmaya niyet edilirse yolculuk hükmü devam eder. 15 gün veya daha uzun kalınacaksa, varıldığı andan itibaren mukim (yerli) sayılır ve namazlar tam kılınır.</p>

<h2>Seferde Namaz Nasıl Kılınır?</h2>
<ul>
  <li><strong>Dört rekâtlı farzlar</strong> (öğle, ikindi, yatsı) iki rekât olarak kılınır. Hanefî mezhebinde bu kısaltma bir ruhsat değil, seferî için sabit bir hükümdür (azîmet).</li>
  <li><strong>Sabahın farzı</strong> zaten iki rekât olduğu için değişmez.</li>
  <li><strong>Akşamın farzı</strong> üç rekât olarak, kısaltılmadan kılınır.</li>
  <li><strong>Vitir</strong> üç rekât olarak kılınır.</li>
</ul>
<p>Seferde acele veya sıkıntı yoksa sünnet namazların kılınması tercih edilir. Yolculuğun zorluğu veya acele durumunda sabah namazının sünneti dışındaki sünnetler terk edilebilir.</p>

<h2>Niyet ve Cem</h2>
<p>Niyette "seferî olarak öğle namazının farzını kılmaya" denilmesi yeterlidir. İki rekât kılındıktan sonra oturulup selam verilir. Seferî olan kişinin dört rekâtlı farzı bilerek dört rekât kılması mekruhtur.</p>
<p>Hanefî mezhebinde iki vakit namazı birleştirerek kılmak (cem), Arafat ve Müzdelife dışında caiz görülmez. Yolculukta her namaz kendi vaktinde, kısaltılarak kılınır. Diğer mezheplerde yolculukta cem caizdir; bu konuda mezhebinize göre hareket etmeniz gerekir.</p>

<h2>Yolculukta Oruç</h2>
<p>Seferî olan kişi Ramazan'da oruç tutmayabilir; tutmadığı günleri daha sonra kaza eder. Tutmakta zorlanmayacaksa tutması daha faziletlidir. Ayrıntılar için <a href="/dini-gunler/ramazan-ayi-ve-oruc/">Ramazan ve oruç</a> rehberine bakabilirsiniz.</p>
<p><em>Not: Seferîlik hükümleri mezheplere göre farklılık gösterir. Burada Hanefî mezhebi esas alınmıştır. Kesin bilgi için Diyanet İlmihali'ne veya bir din görevlisine danışabilirsiniz.</em></p>
`,
    faq: [
      { q: 'Seferîlik kaç kilometreden başlar?', a: 'Hanefî mezhebine göre yerleşim yerinden yaklaşık 90 kilometrelik bir yola çıkmakla seferîlik başlar.' },
      { q: 'Seferde hangi namazlar kısaltılır?', a: 'Yalnızca dört rekâtlı farzlar (öğle, ikindi, yatsı) iki rekâta iner. Sabah iki, akşam üç rekât olarak kılınır; vitir de üç rekâttır.' },
      { q: 'Gidilen yerde kaç gün kalınırsa namaz tam kılınır?', a: '15 gün veya daha uzun kalmaya niyet edilirse kişi mukim sayılır ve namazlar tam kılınır. 15 günden az kalınacaksa seferîlik devam eder.' },
      { q: 'Yolculukta iki namaz birleştirilebilir mi?', a: 'Hanefî mezhebinde Arafat ve Müzdelife dışında namazları birleştirmek (cem) caiz değildir. Diğer mezheplerde yolculukta cem caizdir.' },
    ],
    sources: ['Nisâ suresi, 101. ayet', 'Buhârî, Taksîru\'s-salât 1', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },

  // --------------------------------------------------------------- ORUÇ
  {
    slug: 'orucu-bozan-durumlar-ve-kaza-orucu',
    category: 'dini-gunler',
    title: 'Orucu Bozan Durumlar, Kefaret ve Kaza Orucu Nasıl Tutulur?',
    description:
      'Orucu bozan durumlar nelerdir? Kefaret ne zaman gerekir, kaza orucu nasıl tutulur? Hanefî mezhebine göre orucu bozan ve bozmayan hâller.',
    keywords: ['orucu bozan şeyler', 'kaza orucu', 'oruç kefareti', 'orucu bozmayan durumlar', 'ramazan orucu', 'unutarak yemek'],
    date: '2026-12-08',
    summary: 'Orucu bozan ve bozmayan durumlar, kefaret ile kaza arasındaki fark ve kaza orucunun nasıl tutulacağı.',
    body: `
<p>Ramazan orucu İslam'ın şartlarındandır ve imsak ile akşam ezanı arasında yeme, içme ve cinsel ilişkiden uzak durmaktır. Mazeretle tutulamayan oruçlar daha sonra kaza edilir:</p>

${v('فَمَن كَانَ مِنكُم مَّرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ', 'İçinizden hasta olan veya yolculukta bulunan, tutamadığı günler sayısınca başka günlerde oruç tutar.', 'Bakara suresi, 184. ayet')}

<h2>Orucu Bozan Durumlar</h2>
<p>Hanefî mezhebine göre bilerek ve isteyerek yapılan şu fiiller orucu bozar:</p>
<ul>
  <li>Yemek ve içmek.</li>
  <li>Cinsel ilişkide bulunmak.</li>
  <li>Ağız dolusu kusmak (kişi kendi isteğiyle kusarsa).</li>
  <li>Sigara ve benzeri keyif verici maddeleri içine çekmek.</li>
</ul>
<p>Bilerek yeme, içme ve cinsel ilişki hem <strong>kazayı</strong> hem <strong>kefareti</strong> gerektirir. Kefaret, peş peşe 60 gün oruç tutmaktır; buna gücü yetmeyen, 60 fakiri birer gün doyurur.</p>

<h2>Orucu Bozmayan Durumlar</h2>
<ul>
  <li><strong>Unutarak</strong> yemek ve içmek orucu bozmaz. Hatırlayınca hemen bırakılır ve oruca devam edilir.</li>
  <li>Kendiliğinden gelen kusma.</li>
  <li>Dişlerin arasında kalan, nohut tanesinden küçük kırıntının yutulması.</li>
  <li>Ağza su almak, göze damla damlatmak ve iğne konusunda mezhepler ile çağdaş fetvalar farklı hükümler verir. Bu tür tereddütlü konularda Diyanet'in güncel fetvalarına veya bir din görevlisine başvurun.</li>
</ul>

<h2>Kaza Orucu Nasıl Tutulur?</h2>
<p>Ramazan'da mazeretle (hastalık, yolculuk, hayız, nifas) tutulamayan her gün için bir kaza orucu tutulur. Hanefî mezhebine göre kaza oruçlarının peş peşe tutulması şart değildir; yıl içinde uygun günlerde, tek tek de tutulabilir. Ramazan bayramının birinci günü ile kurban bayramı günlerinde oruç tutulmaz.</p>
<p>Kaza orucuna "üzerimde olan ilk Ramazan kaza orucunu tutmaya" diye niyet edilir. Niyetin, imsak vaktinden önce yapılması gerekir; kaza orucuna gündüz niyet edilmesi Hanefî mezhebinde yeterli görülmez.</p>
<p>Ramazan'ın anlamı, sahur ve iftar adabı için <a href="/dini-gunler/ramazan-ayi-ve-oruc/">Ramazan ayı ve oruç</a> yazımıza bakabilirsiniz.</p>
<p><em>Not: Oruç hükümleri mezheplere göre farklılık gösterir; iğne, damla ve ilaç gibi güncel meselelerde fetvalar zamanla yenilenir. Burada Hanefî mezhebi esas alınmıştır. Kesin bilgi için Diyanet İlmihali'ne veya bir din görevlisine danışabilirsiniz.</em></p>
`,
    faq: [
      { q: 'Unutarak yemek orucu bozar mı?', a: 'Hayır. Unutarak yemek ve içmek orucu bozmaz. Fark edilir edilmez bırakılır ve oruca devam edilir; kaza da gerekmez.' },
      { q: 'Kefaret ne zaman gerekir?', a: 'Hanefî mezhebine göre Ramazan orucu bilerek yemek, içmek veya cinsel ilişkiyle bozulursa hem kaza hem kefaret gerekir. Kefaret, peş peşe 60 gün oruç tutmaktır.' },
      { q: 'Kaza orucu peş peşe mi tutulmalı?', a: 'Hayır. Hanefî mezhebine göre kaza oruçlarının art arda tutulması şart değildir; yıl içinde uygun günlerde ayrı ayrı tutulabilir.' },
      { q: 'Kaza orucuna ne zaman niyet edilir?', a: 'Kaza orucuna imsak vaktinden önce niyet etmek gerekir. Ramazan orucunun aksine, kaza orucuna gündüz niyet edilmesi yeterli değildir.' },
    ],
    sources: ['Bakara suresi, 184. ayet', 'Buhârî, Savm 26', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },

  // --------------------------------------------------------------- CENAZE
  {
    slug: 'cenaze-namazi-nasil-kilinir',
    category: 'ibadet',
    title: 'Cenaze Namazı Nasıl Kılınır? Dört Tekbirle Adım Adım Anlatım',
    description:
      'Cenaze namazı nasıl kılınır? Dört tekbirde neler okunur, şartları ve adabı nedir? Hanefî mezhebine göre adım adım cenaze namazı rehberi.',
    keywords: ['cenaze namazı nasıl kılınır', 'cenaze namazı', 'dört tekbir', 'cenaze duası', 'cenaze namazı kılınışı'],
    date: '2026-12-09',
    summary: 'Cenaze namazının hükmü, şartları ve dört tekbirde okunanlarla birlikte adım adım kılınışı.',
    body: `
<p>Cenaze namazı, vefat eden bir Müslüman için toplulukça kılınan, rükû ve secdesi olmayan bir duadır. Farz-ı kifayedir: bir grup Müslüman kılınca diğerlerinden sorumluluk düşer. Peygamber Efendimiz (s.a.v.), cenaze namazına katılmayı Müslümanın Müslüman üzerindeki hakları arasında saymıştır:</p>

${v('حَقُّ الْمُسْلِمِ عَلَى الْمُسْلِمِ خَمْسٌ ... وَاتِّبَاعُ الْجَنَائِزِ', 'Müslümanın Müslüman üzerindeki hakkı beştir: ... ve cenazesinin arkasından gitmek.', 'Buhârî, Cenâiz 2')}

<h2>Cenaze Namazının Şartları</h2>
<ul>
  <li>Namazı kılanın abdestli olması ve kıbleye yönelmesi. <a href="/ibadet/abdest-nasil-alinir/">Abdest nasıl alınır</a> rehberimiz yardımcı olabilir.</li>
  <li>Cenazenin yıkanmış ve kefenlenmiş olması.</li>
  <li>Cenazenin cemaatin önünde bulunması.</li>
</ul>
<p>Hanefî mezhebine göre imam, erkek veya kadın cenazenin göğüs hizasında durur. Cenaze namazında cemaat şart değildir; bir kişi de kılabilir.</p>

<h2>Cenaze Namazı Adım Adım</h2>
<ol>
  <li><strong>Niyet:</strong> "Allah rızası için cenaze namazı kılmaya ve ölü için dua etmeye" diye niyet edilir, eller kaldırılarak ilk tekbir alınır ve eller bağlanır.</li>
  <li><strong>Birinci tekbirden sonra:</strong> Sübhâneke duası okunur. "Ve celle senâüke" ifadesi cenaze namazındaki Sübhâneke'ye eklenir.</li>
  <li><strong>İkinci tekbir:</strong> Eller kaldırılmadan tekbir alınır; Allahümme salli ve Allahümme bârik duaları okunur.</li>
  <li><strong>Üçüncü tekbir:</strong> Tekbir alınır ve cenaze duası okunur: "Allahümmağfir li hayyinâ ve meyyitinâ..."</li>
  <li><strong>Dördüncü tekbir ve selam:</strong> Tekbir alınır, ardından önce sağa sonra sola selam verilir.</li>
</ol>
<p>Cenaze namazında rükû, secde ve ka'de yoktur; namazın tamamı ayakta kılınır. Duaları bilmeyen kişi, tekbirler arasında "Allahümmağfir leh" (Allah'ım, onu bağışla) diyebilir.</p>

<h2>Cenaze Namazının Adabı</h2>
<ul>
  <li>Namazı vakit kaybetmeden, mümkünse müteveffanın yakınlarının da katılımıyla kılmak.</li>
  <li>Üç saf oluşturmaya çalışmak; bu, sünnette teşvik edilmiştir.</li>
  <li>Namazdan sonra sessizce kabre kadar eşlik etmek ve defin sırasında dua etmek.</li>
</ul>
<p>Kerahat vakitlerinde (güneş doğarken, tam tepedeyken ve batarken) cenaze namazı kılınmaz; bu anlar geçtikten sonra kılınır.</p>
<p><em>Not: Cenaze namazının ayrıntıları mezheplere göre farklılık gösterir. Burada Hanefî mezhebi esas alınmıştır. Kesin bilgi için Diyanet İlmihali'ne veya bir din görevlisine danışabilirsiniz.</em></p>
`,
    faq: [
      { q: 'Cenaze namazı kaç tekbirle kılınır?', a: 'Cenaze namazı dört tekbirle kılınır. Rükû ve secde yoktur; namazın tamamı ayakta durularak kılınır.' },
      { q: 'Cenaze namazı farz mıdır?', a: 'Cenaze namazı farz-ı kifayedir. Bir grup Müslüman kıldığında diğer Müslümanlardan sorumluluk düşer.' },
      { q: 'Cenaze namazında neler okunur?', a: 'Birinci tekbirden sonra Sübhâneke, ikinciden sonra salli ve bârik duaları, üçüncüden sonra cenaze duası okunur; dördüncü tekbirden sonra selam verilir.' },
      { q: 'Cenaze namazını bir kişi yalnız kılabilir mi?', a: 'Evet. Hanefî mezhebine göre cenaze namazında cemaat şart değildir; bir kişi de kılabilir.' },
    ],
    sources: ['Buhârî, Cenâiz 2', 'Müslim, Cenâiz 58', 'Diyanet İşleri Başkanlığı, İlmihal'],
  },
];
