// ============================================================
//  SİTE AYARLARI — yayınlamadan önce burayı düzenleyin
//  (Alan adını ayrıca şu şekilde de verebilirsiniz:
//   SITE_URL=https://www.siteniz.com npm run build)
// ============================================================
export const site = {
  name: 'MEC',
  slogan: 'Sana İyi Gelen Her Şey',
  title: 'MEC – Sana İyi Gelen Her Şey | İslami İçerik ve İbadet Rehberi',
  description:
    'MEC; namaz, abdest, oruç, zekât, dualar, Kur\'an-ı Kerim, siyer ve güzel ahlak üzerine sade ve kaynaklı İslami içerikler. Namaz vakitleri ve Esmaül Hüsna bir arada.',
  url: (process.env.SITE_URL || 'https://mecmedya.org').replace(/\/+$/, ''),
  email: 'info@mecmedya.org',
  lang: 'tr',
  locale: 'tr_TR',
  themeColor: '#0d8b97',
  // Sosyal medya hesaplarınızı ekleyin (boş bırakılanlar gösterilmez)
  social: {
    youtube: 'https://www.youtube.com/@MecMecra',
    instagram: 'https://www.instagram.com/mecmecra/',
    tiktok: 'https://www.tiktok.com/@mecmecra',
    facebook: 'https://www.facebook.com/people/Mec-Mecra/61596628307828/',
    x: 'https://x.com/mec_mecra',
    telegram: '',
  },
  // IndexNow (Bing, Yandex vb.) anahtarı — /<anahtar>.txt olarak yayınlanır, yeni içerikte otomatik bildirilir
  indexNowKey: '1485b5e6b913f59fdf097da11b3dc1f8',
  // Google Search Console doğrulama kodu (isteğe bağlı)
  googleVerification: 'iOT0MKLFbcO_QafYVVioFpplEVBu_tXV20fErAefGTQ',
};

// ============================================================
//  YAYINLAR (YouTube videoları)
//  Yeni yayın eklemek için listeye şu şekilde bir kayıt ekleyin:
//  { id: 'YOUTUBE_VIDEO_ID', title: 'Başlık', description: 'Kısa açıklama', date: '2026-10-20', category: 'Sohbet' }
//  id: videonun adresindeki v= değeri (örn. youtube.com/watch?v=ABC123 -> ABC123)
// ============================================================
export const videos = [
  // { id: 'ABC123xyz00', title: 'İlk Yayınımız', description: 'Yayının kısa açıklaması.', date: '2026-10-20', category: 'Sohbet' },
  { id: 'xd881bpPOe4', category: 'Tanıtım', slug: 'islami-yayincilikta-yeni-bir-donem' },
];

// Kanal adresiniz (boş bırakılırsa "Abone ol" butonu gösterilmez)
export const youtubeChannel = 'https://www.youtube.com/@MecMecra';
// Kanal kimliği: videolar bu kanaldan otomatik alınır (npm run youtube ve her yayında).
// Yukarıdaki videos listesine aynı id ile kayıt eklerseniz o kayıttaki alanlar öncelikli olur.
export const youtubeChannelId = 'UCBPCf9GUz6ChW1JDLuBHBgg';

export const categories = [
  {
    slug: 'temel-bilgiler',
    name: 'İslam ve İman',
    icon: '',
    description: 'İslam\'ın ve imanın şartları, temel dinî kavramlar ve İslam\'ı tanımak isteyenler için başlangıç rehberi.',
    intro: 'İslam\'ı doğru ve sağlam temellerle tanımak için gereken temel bilgiler: iman esasları, İslam\'ın şartları ve ihsan bilinci.',
  },
  {
    slug: 'ibadet',
    name: 'İbadet',
    icon: '🕌',
    description: 'Namaz, abdest, zekât ve oruç başta olmak üzere ibadetlerin nasıl yapılacağını adım adım anlatan rehberler.',
    intro:
      'İbadet, kulun Rabbine yönelişinin en güzel ifadesidir. Bu bölümde namaz, abdest, zekât ve diğer ibadetleri sade bir dille, kaynaklara dayanarak ve adım adım öğrenebilirsiniz.',
  },
  {
    slug: 'kuran-i-kerim',
    name: 'Kur\'an-ı Kerim',
    icon: '📖',
    description: 'Kur\'an-ı Kerim okuma adabı, hatim, meal okuma ve Kur\'an ile ilişki kurma üzerine yazılar.',
    intro: 'Kur\'an-ı Kerim, hidayet rehberimiz ve kalplerin şifasıdır. Onunla bağ kurmanın yollarını ve okuma adabını bu bölümde bulabilirsiniz.',
  },
  {
    slug: 'dua-ve-zikir',
    name: 'Dua ve Zikir',
    icon: '🤲',
    description: 'Sabah-akşam duaları, namaz sonrası tesbihat, günlük zikirler ve dua adabı.',
    intro: 'Dua ibadetin özü, zikir ise kalbin huzurudur. Günlük hayatınıza kolayca katabileceğiniz dua ve zikirleri keşfedin.',
  },
  {
    slug: 'siyer',
    name: 'Siyer',
    icon: '🌙',
    description: 'Hz. Muhammed\'in (s.a.v.) hayatı, örnek ahlakı ve İslam tarihinden önemli kesitler.',
    intro: 'Siyer, Peygamber Efendimiz\'in (s.a.v.) hayatını ve örnek ahlakını anlatır. O\'nun yolunu tanımak, O\'nu sevmenin ilk adımıdır.',
  },
  {
    slug: 'ahlak-ve-manevi-hayat',
    name: 'Ahlak ve Manevi Hayat',
    icon: '💚',
    description: 'Sabır, tevekkül, doğruluk, komşuluk ve güzel ahlak üzerine ayet ve hadislerle yazılar.',
    intro: 'Güzel ahlak, imanın meyvesidir. Sabır, tevekkül, doğruluk ve iyilik gibi değerleri ayet ve hadisler ışığında ele alıyoruz.',
  },
  {
    slug: 'dini-gunler',
    name: 'Dini Günler ve Geceler',
    icon: '✨',
    description: 'Ramazan, kandil geceleri, bayramlar ve mübarek günlerin anlamı ve nasıl değerlendirileceği.',
    intro: 'Mübarek gün ve geceler, rahmetin bol, tevbenin makbul olduğu fırsat zamanlarıdır. Bu günleri nasıl değerlendireceğinizi öğrenin.',
  },
];

// ============================================================
//  CANLI YAYIN ve YAYIN AKIŞI
//  live.videoId: YouTube canlı yayın (veya premiere) video kimliği; boşsa "yayın yok" durumu gösterilir.
//  schedule: haftalık program akışı. day: Pazartesi…Pazar, time: 'SS:DD' (Türkiye saati), duration: dakika
//  { day: 'Cuma', time: '21:00', duration: 60, title: 'Cuma Sohbeti', description: 'Haftalık sohbet programı.' }
// ============================================================
export const live = { videoId: '', note: '' };
export const schedule = [
  // { day: 'Cuma', time: '21:00', duration: 60, title: 'Cuma Sohbeti', description: 'Haftalık sohbet programı.' },
];

// ============================================================
//  HOCALARIMIZ
//  { slug: 'ad-soyad', name: 'Ad Soyad', instagram: 'kullaniciadi', photo: '/img/hocalar/ad.webp' (isteğe bağlı), bio: '' (isteğe bağlı) }
// ============================================================
export const hocalar = [
  { slug: 'mustafa-bayraktar', name: 'Mustafa Bayraktar', instagram: 'mustafabayraktarhoca' },
  { slug: 'osman-bayraktar', name: 'Osman Bayraktar', instagram: 'osmanbayraktarhoca' },
  { slug: 'emre-yazar', name: 'Emre Yazar', instagram: 'emreyazarhoca' },
  { slug: 'abdurrahman-kalkan', name: 'Abdurrahman Kalkan', instagram: 'genchocaofficial' },
  { slug: 'mecit-ozden', name: 'Mecit Özden' },
  { slug: 'kazim-okur', name: 'Kazım Okur', instagram: 'kazimmokur' },
  { slug: 'orhan-gazi-bayraktar', name: 'Orhan Gazi Bayraktar', instagram: 'orhangazihoca' },
  { slug: 'abdulhalik-kartal', name: 'Abdülhalik Kartal' },
  { slug: 'muhammed-emin-akdemir', name: 'Muhammed Emin Akdemir' },
];

// ============================================================
//  PROGRAMLAR (seri sayfaları)
//  day: yayın günü, start: ilk yayın tarihi, hosts: hocalar listesindeki slug'lar
//  programCycle: aynı programın kaç günde bir yayınlandığı (iki haftada bir = 14)
//  Başlığında program adı geçen YouTube videoları programa otomatik bağlanır.
//  Elle bağlamak için videos kaydına  program: 'fikhen'  ekleyin.
//  Her videoya isteğe bağlı  transcript: 'Metin…\n\nİkinci paragraf…'  ve  slug  ekleyebilirsiniz.
// ============================================================
export const programCycle = 14;
export const programs = [
  {
    slug: 'bir-derdimiz-var', name: 'Bir Derdimiz Var', day: 'Cuma', start: '2027-01-01', icon: 'heart',
    hosts: ['mustafa-bayraktar', 'osman-bayraktar'],
    description: 'Gönlümüze dert olan meseleleri samimiyetle konuştuğumuz, derdimizi paylaştığımız bir sohbet programı.',
    related: ['sabir', 'ahlak', 'dualar', 'sss'],
  },
  {
    slug: 'fikhen', name: 'Fıkhen', day: 'Pazartesi', start: '2027-01-04', icon: 'scale',
    hosts: ['emre-yazar', 'abdurrahman-kalkan'],
    description: 'Günlük hayatımızdaki fıkhi meseleleri hocalarımızla ele aldığımız, merak edilen sorulara ışık tutan program.',
    related: ['sss', 'namaz', 'zekat', 'sozluk'],
  },
  {
    slug: 'iz-birakanlar', name: 'İz Bırakanlar', day: 'Çarşamba', start: '2027-01-06', icon: 'star',
    hosts: ['mecit-ozden'],
    description: 'Tarihimize ve gönüllerimize iz bırakan şahsiyetlerin hayatlarını ve bıraktıkları mirası anlattığımız program.',
    related: ['siyer', 'ahlak', 'sozluk', 'iman'],
  },
  {
    slug: 'gundemin-icinden', name: 'Gündemin İçinden', day: 'Cuma', start: '2027-01-08', icon: 'news',
    hosts: ['abdurrahman-kalkan', 'kazim-okur'],
    description: 'Gündemdeki gelişmeleri ve günümüzün toplumsal meselelerini değerlerimizin ışığında değerlendirdiğimiz program.',
    related: ['ahlak', 'sabir', 'sss', 'takvim'],
  },
  {
    slug: 'kurani-anlamak', name: 'Kur\'an\'ı Anlamak', day: 'Pazartesi', start: '2027-01-11', icon: 'book',
    hosts: ['orhan-gazi-bayraktar'],
    description: 'Kur\'an-ı Kerim\'in mesajını daha iyi anlamak ve hayatımıza taşımak için hazırladığımız program.',
    related: ['kuran', 'kuranAdab', 'hatim', 'sureler'],
  },
  {
    slug: 'nebinin-izinde', name: 'Nebinin İzinde', day: 'Çarşamba', start: '2027-01-13', icon: 'moon',
    hosts: ['abdulhalik-kartal', 'muhammed-emin-akdemir'],
    description: 'Peygamber Efendimiz\'in (s.a.v.) örnek hayatını ve sünnetini adım adım takip ettiğimiz siyer programı.',
    related: ['siyer', 'ahlak', 'dualar', 'zikir'],
  },
];

// ============================================================
//  EKİP / YAYIN KURULU  (gerçek kişi bilgilerini siz ekleyin)
//  { name: 'Ad Soyad', role: 'Editör', bio: 'Kısa özgeçmiş', photo: '/img/ekip/ad.jpg' (isteğe bağlı) }
// ============================================================
export const team = [];

// ============================================================
//  FORMLAR (Soru Sor / Bülten)
//  Sunucu gerektirmeyen servislerden biriyle çalışır (örn. Formspree, Getform, Web3Forms, Netlify Forms).
//  endpoint: formun POST edileceği adres. Boşsa form, e-posta uygulamasını (mailto) açar.
// ============================================================
//  Web3Forms: mailler site e-postasına (info@mecmedya.org) düşer. Anahtar herkese açıktır (yalnızca bu adrese gönderim yapar).
const WEB3FORMS_KEY = '8e4cdab3-9133-4b4d-8ec0-bc724e9f1f3d';
const W3F = 'https://api.web3forms.com/submit';
export const forms = {
  askEndpoint: WEB3FORMS_KEY ? W3F : '',
  newsletterEndpoint: WEB3FORMS_KEY ? W3F : '',
  // Formlara eklenen gizli alanlar (anahtar, konu, spam tuzağı)
  fields(subject) {
    if (!WEB3FORMS_KEY) return '';
    const s = String(subject).replace(/"/g, '&quot;');
    return `<input type="hidden" name="access_key" value="${WEB3FORMS_KEY}"><input type="hidden" name="subject" value="${s}"><input type="hidden" name="from_name" value="MEC Web Sitesi">`;
  },
};

// ============================================================
//  FİTRE: Diyanet her yıl açıklar. Açıklanınca buraya yazın (TL). Boşsa kullanıcı kendisi girer.
// ============================================================
export const fitre = { amount: null, year: null };
