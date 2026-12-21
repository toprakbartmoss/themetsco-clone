import type { FaqItem, Guide, InfoPage, InfoSection } from '../../types'

const UPDATED = '2026-12-01T00:00:00.000Z'

const s = (heading: string, paragraphs: string[], list?: string[]): InfoSection =>
  list ? { heading, paragraphs, list } : { heading, paragraphs }

const page = (slug: string, title: string, description: string, sections: InfoSection[]): InfoPage => ({
  slug,
  title,
  description,
  updatedAt: UPDATED,
  sections
})

const legalNote = s('Bilgilendirme', [
  'Bu metin, eğitim amacıyla hazırlanmış kurgusal bir mağaza projesi için yazılmış örnek içeriktir. Gerçek bir hukuki işlem veya ticari taahhüt oluşturmaz.'
])

export const infoPages: InfoPage[] = [
  page('biz-kimiz', 'Biz Kimiz', 'Siyah giyimi ve özgün grafik tasarımı bir araya getiren, siparişe özel üretim yapan bir giyim markasıyız.', [
    s('Hikayemiz', [
      'Küçük bir tasarım masasında, siyah bir tişörtün üzerine çizilen ilk deneme baskıyla başladık. Bugün aynı merakla anime, oyun, çizgi roman ve motor kültüründen ilham alan özgün seriler tasarlıyoruz.',
      'Her seri, kendi içinde bir hikaye anlatan kurgusal karakterler ve semboller üzerine kurulu. Hiçbir tasarımımız başka bir yapımın görselini kullanmaz.'
    ]),
    s('Neden siparişe özel üretim?', [
      'Stok biriktirmek yerine siparişiniz verildikten sonra üretim yapıyoruz. Böylece hem gereksiz üretimin önüne geçiyor hem de her parçanın taze ve kusursuz baskıyla size ulaşmasını sağlıyoruz.'
    ]),
    s('Değerlerimiz', ['Kalite ve şeffaflık bizim için pazarlık konusu değildir.'], [
      'Dayanıklı, yüksek gramajlı pamuklu kumaşlar',
      'Yıkamada solmayan dijital baskı teknolojisi',
      'Açık fiyat, açık teslimat süresi',
      'Müşteri sorularına aynı gün dönüş'
    ])
  ]),
  page('sss', 'Sıkça Sorulan Sorular', 'Sipariş, ödeme, teslimat ve ürün bakımıyla ilgili en çok merak edilen soruların kısa yanıtları.', [
    s('Sipariş ve üretim', [
      'Ürünlerimiz siparişe özel üretildiği için hazırlık süresi 5–7 iş günüdür. Bu süre kargo süresine dahil değildir.',
      'Siparişiniz üretime alındıktan sonra iptal edilemeyebilir. Ayrıntılar için iptal ve iade sayfamıza bakabilirsiniz.'
    ]),
    s('Ödeme', [
      'Sitemizde yalnızca banka veya kredi kartıyla ödeme yapılır. Kartınızın desteklediği taksit seçenekleri ödeme adımında listelenir.'
    ]),
    s('Kargo', [
      'Standart kargo 129 TL, 3.500 TL ve üzeri siparişlerde ücretsizdir. Hızlı kargo seçeneği 199 TL’dir.'
    ]),
    s('Daha fazla yardım', ['Aradığınız yanıtı bulamadıysanız iletişim sayfamızdan bize ulaşabilirsiniz.'])
  ]),
  page('beden-rehberi', 'Beden Rehberi', 'Doğru bedeni seçmenize yardımcı olacak ölçü tabloları ve ölçü alma ipuçları.', [
    s('Ölçüleri nasıl almalısınız?', [
      'Sahip olduğunuz ve üzerinizde rahat oturan bir tişört ya da hoodie’yi düz bir zemine serin. Göğüs genişliğini koltuk altından koltuk altına, boyu ise omuz dikişinden etek ucuna kadar ölçün.'
    ]),
    s('Oversize kalıp hakkında', [
      'Ürünlerimiz oversize kalıptır; omuz çizgisi düşük, gövde bol kesimlidir. Normal bedeninizi seçerseniz modelde görülen bol görünümü yakalarsınız.',
      'Daha oturaklı bir görünüm istiyorsanız bir beden küçüğünü tercih edebilirsiniz.'
    ]),
    s('Beden tablosu', ['Ürün sayfasındaki BEDEN TABLOSU bağlantısından ürün türüne özel ölçüleri görebilirsiniz. Tablodaki değerler santimetre cinsindendir ve ±2 cm tolerans içerir.']),
    s('Beden değişimi', ['Siparişe özel üretilen ürünlerde, ürün kusurlu değilse beden değişimi yapılamamaktadır. Bu nedenle sipariş öncesinde tabloyu incelemenizi öneririz.'])
  ]),
  page('teslimat-ve-siparis-takibi', 'Teslimat ve Sipariş Takibi', 'Siparişinizin hangi aşamada olduğunu ve ne zaman elinize ulaşacağını öğrenin.', [
    s('Sipariş aşamaları', ['Siparişiniz dört aşamadan geçer.'], [
      'Alındı: Ödemeniz onaylandı',
      'Üretimde: Ürününüz baskıya girdi (5–7 iş günü)',
      'Kargoda: Paketiniz kargo firmasına teslim edildi',
      'Teslim edildi: Siparişiniz adresinize ulaştı'
    ]),
    s('Takip', ['Hesabım sayfasındaki siparişlerim bölümünden durumu anlık görebilirsiniz. Kargoya verildiğinde takip numarası e-posta ile paylaşılır.']),
    s('Teslimat süresi', ['Üretim süresine ek olarak standart kargo ile 2–4, hızlı kargo ile 1–2 iş günü teslimat süresi öngörülür.'])
  ]),
  page('odeme-ve-guvenli-alisveris', 'Ödeme ve Güvenli Alışveriş', 'Kart ile ödeme, taksit seçenekleri ve ödeme güvenliği hakkında bilgiler.', [
    s('Ödeme yöntemi', ['Mağazamızda yalnızca banka ve kredi kartı ile ödeme kabul edilir. Havale, kapıda ödeme ve benzeri yöntemler sunulmamaktadır.']),
    s('Taksit', ['Kartınızın bankası destekliyorsa ödeme adımında taksit seçeneklerini görürsünüz. Taksit sayısı ve vade farkı bankanıza göre değişebilir.']),
    s('Güvenlik', [
      'Kart bilgileriniz ödeme sağlayıcısının güvenli altyapısında işlenir; sistemlerimizde saklanmaz.',
      'Tüm sayfalar şifreli bağlantı üzerinden sunulur.'
    ]),
    s('İlk adımlar', ['Sorun yaşarsanız kartınızdan çekim yapılmadan önce işlemin iptal edildiğini bankanızdan doğrulayabilirsiniz.'])
  ]),
  page('siparis-uzerine-uretim', 'Siparişe Özel Üretim', 'Ürünlerimiz siz sipariş verdikten sonra üretilir. Süreç ve süreler hakkında ayrıntılar.', [
    s('Süreç nasıl işliyor?', [
      'Sipariş verdiğinizde ürününüz üretim sırasına alınır. Kumaş kesilir, baskı yapılır, kalite kontrolden geçirilir ve paketlenir.'
    ]),
    s('Üretim süresi', ['Üretim süresi 5–7 iş günüdür. Yoğun kampanya dönemlerinde bu süre bir iki gün uzayabilir; bu durumda size bilgi verilir.']),
    s('Avantajları', ['Siparişe özel üretimin sağladığı faydalar:'], [
      'Her ürün taze baskıyla hazırlanır',
      'Atıl stok ve gereksiz üretim azalır',
      'Geniş seri yelpazesini düşük maliyetle sunabiliriz'
    ]),
    s('Değişim koşulları', ['Üretimin doğası gereği, kusurlu olmadığı sürece beden değişimi yapılmaz. Ürünü sipariş etmeden önce beden rehberini inceleyin.'])
  ]),
  page('kuponlar', 'Kuponlar', 'İndirim kuponlarının nasıl kullanılacağı ve geçerlilik koşulları.', [
    s('Kupon nasıl kullanılır?', ['Sepet sayfasındaki kupon alanına kodunuzu yazıp uygula butonuna basın. İndirim tutarı özetin altında gösterilir.']),
    s('Güncel kuponlar', ['Aşağıdaki kodlar şu anda geçerlidir.'], [
      'HOSGELDIN10: Yeni üyelere ilk siparişte %10 indirim',
      'KIS20: Kış indirimi kampanyasında %20 indirim',
      'HOODIE15: Hoodie haftasında %15 indirim'
    ]),
    s('Koşullar', ['Her kupon yalnızca belirtilen alt sepet tutarının üzerinde geçerlidir. Aynı siparişte birden fazla kupon birleştirilemez.'])
  ]),
  page('urun-bakimi', 'Ürün Bakımı', 'Baskılı giyimlerin uzun ömürlü olması için yıkama ve ütüleme önerileri.', [
    s('Yıkama', ['Ürünü ters çevirip 30 derecede, benzer renklerle yıkayın. Çamaşır suyu ve yumuşatıcı kullanmayın.']),
    s('Kurutma', ['Kurutma makinesinden kaçının, gölgede ve yatay şekilde kurutun. Doğrudan güneş siyah kumaşın rengini soldurabilir.']),
    s('Ütüleme', ['Baskının üzerine doğrudan ütü basmayın. Ürünü ters çevirip düşük ısıda ütüleyin.']),
    s('Saklama', ['Hoodie ve eşofmanları asmak yerine katlayarak saklayın; kumaşın omuz bölgesinde esneme yapmasını engellersiniz.'])
  ]),
  page('mesafeli-satis-sozlesmesi', 'Mesafeli Satış Sözleşmesi', 'Mağaza ile alıcı arasındaki satış ilişkisinin temel koşulları.', [
    s('Taraflar', ['Bu sözleşme, siteden alışveriş yapan alıcı ile mağaza arasında, siparişin onaylandığı anda kurulur.']),
    s('Sözleşmenin konusu', ['Sözleşmenin konusu, alıcının internet sitesinde belirttiği nitelikteki ürünün satışı ve teslimidir. Ürünler siparişe özel üretilir.']),
    s('Teslimat', ['Ürün, üretim süresi olan 5–7 iş günü ve kargo süresi sonunda alıcının bildirdiği adrese teslim edilir. Kargo ücreti sipariş özetinde gösterilir; 3.500 TL ve üzeri siparişlerde standart kargo ücretsizdir.']),
    s('Ödeme', ['Ödeme yalnızca kredi veya banka kartıyla yapılır. Taksit seçenekleri bankaya göre belirlenir.']),
    legalNote
  ]),
  page('on-bilgilendirme-formu', 'Ön Bilgilendirme Formu', 'Satın alma işleminden önce alıcıya verilmesi gereken temel bilgiler.', [
    s('Ürün bilgileri', ['Ürünün adı, rengi, bedeni, adedi ve vergiler dahil fiyatı sipariş özetinde belirtilir.']),
    s('Üretim ve teslimat', ['Ürünler sipariş sonrasında üretildiği için hazırlık süresi 5–7 iş günüdür. Kargo ücreti sipariş özetinde ayrıca gösterilir.']),
    s('Cayma hakkı', ['Kişiye özel ve siparişe özel üretilen ürünlerde, mevzuatın izin verdiği ölçüde cayma hakkı sınırlı olabilir. Ayrıntılar iptal ve iade sayfasında yer alır.']),
    s('Başvuru yolları', ['Şikayet ve itirazlarınızı iletişim sayfamız üzerinden iletebilirsiniz.']),
    legalNote
  ]),
  page('iptal-ve-iade', 'İptal ve İade', 'Sipariş iptali, ürün iadesi ve kusurlu ürün durumunda izlenecek adımlar.', [
    s('Sipariş iptali', ['Siparişiniz üretime alınmadan önce iptal edebilirsiniz. Üretim başladıktan sonra iptal talebi, kumaş ve baskı maliyeti oluştuğu için kabul edilemeyebilir.']),
    s('Kusurlu ürün', ['Ürününüz hatalı baskılı, yırtık veya yanlış geldiyse teslimattan itibaren 7 gün içinde fotoğrafla bildirin. Ürün ücretsiz değiştirilir ya da ücret iadesi yapılır.']),
    s('Beden değişimi', ['Siparişe özel üretilen ürünlerde, kusurlu olmadığı sürece beden değişimi yapılamaz.']),
    s('İade süreci', ['Onaylanan iadelerde tutar, ödemenin yapıldığı karta bankanın süreçlerine bağlı olarak 2–10 iş günü içinde yansır.'])
  ]),
  page('teslimat-kosullari', 'Teslimat Koşulları', 'Kargo ücretleri, teslimat süreleri ve kargo firmaları hakkında bilgiler.', [
    s('Kargo seçenekleri', ['İki teslimat seçeneği sunuyoruz.'], [
      'Standart (DHL): 129 TL, 3.500 TL ve üzeri siparişlerde ücretsiz, 2–4 iş günü',
      'Hızlı (Sürat Kargo): 199 TL, 1–2 iş günü'
    ]),
    s('Toplam süre', ['Üretim süresi olan 5–7 iş günü ve seçilen kargo süresi toplanarak teslimat tarihi hesaplanır.']),
    s('Teslim alırken', ['Paketi teslim alırken ambalajda hasar varsa kargo görevlisi huzurunda tutanak tutturun ve bize bildirin.'])
  ]),
  page('kisisellestirilmis-uretim', 'Kişiselleştirilmiş Üretim', 'Siparişe özel hazırlanan ürünler için geçerli özel koşullar.', [
    s('Kapsam', ['Sipariş sonrası kumaşı kesilen ve baskısı yapılan tüm ürünler kişiselleştirilmiş üretim kapsamında değerlendirilir.']),
    s('Beden değişimi yok', ['Bu ürünlerde beden değişimi, ürün kusurlu değilse yapılamaz. Doğru bedeni seçmeniz için beden rehberini kullanın.']),
    s('Kusur halinde', ['Üretim hatası, baskı kayması veya kumaş kusuru varsa değişim veya iade hakkınız saklıdır.']),
    legalNote
  ]),
  page('kvkk', 'KVKK Aydınlatma Metni', 'Kişisel verilerinizin hangi amaçla işlendiğine dair aydınlatma bilgileri.', [
    s('İşlenen veriler', ['Ad, soyad, e-posta, telefon, teslimat adresi ve sipariş geçmişi gibi veriler yalnızca hizmeti sunmak için işlenir.']),
    s('İşleme amaçları', ['Verileriniz şu amaçlarla kullanılır.'], [
      'Siparişin alınması ve teslim edilmesi',
      'Müşteri destek taleplerinin yanıtlanması',
      'Yasal yükümlülüklerin yerine getirilmesi'
    ]),
    s('Haklarınız', ['Verilerinize erişme, düzeltme, silme ve işlemeye itiraz etme haklarına sahipsiniz. Başvurularınızı iletişim sayfamız üzerinden iletebilirsiniz.']),
    legalNote
  ]),
  page('gizlilik-ve-guvenlik', 'Gizlilik ve Güvenlik', 'Hesabınızı ve bilgilerinizi nasıl koruduğumuz hakkında kısa bir özet.', [
    s('Veri güvenliği', ['Hesap bilgileriniz güvenli bir kimlik doğrulama altyapısında tutulur. Şifreniz bizim tarafımızdan görülemez.']),
    s('Üçüncü taraflar', ['Verileriniz, hizmetin gerektirdiği ölçüde kargo ve ödeme firmalarıyla paylaşılır; reklam amaçlı satılmaz.']),
    s('Sizin için öneriler', ['Güçlü bir şifre seçin ve şifrenizi başka sitelerle paylaşmayın. Şüpheli bir durumda hemen şifrenizi sıfırlayın.']),
    legalNote
  ]),
  page('cerez-politikasi', 'Çerez Politikası', 'Sitede kullanılan çerezler ve tercihlerinizi nasıl yönetebileceğiniz.', [
    s('Çerez nedir?', ['Çerezler, tarayıcınızda saklanan küçük metin dosyalarıdır. Siteyi sizin için daha kullanışlı hale getirmeye yardımcı olurlar.']),
    s('Kullandığımız çerezler', ['Sitemizde şu türde çerezler bulunur.'], [
      'Zorunlu çerezler: Sepet ve oturum işlevleri',
      'Tercih çerezleri: Seçtiğiniz ayarların hatırlanması',
      'Analitik çerezler: Anonim kullanım istatistikleri'
    ]),
    s('Tercihleriniz', ['Çerez banner’ındaki Ayarlar bölümünden tercihlerinizi değiştirebilir veya zorunlu olmayan çerezleri reddedebilirsiniz.']),
    legalNote
  ]),
  page('kullanim-sartlari', 'Kullanım Şartları', 'Siteyi kullanırken geçerli olan genel kurallar.', [
    s('Genel', ['Siteyi kullanarak bu şartları kabul etmiş sayılırsınız. Şartlar zaman zaman güncellenebilir.']),
    s('İçerik hakları', ['Sitedeki tasarımlar, görseller ve metinler mağazaya aittir. İzinsiz kopyalanamaz veya ticari amaçla kullanılamaz.']),
    s('Kullanıcı sorumluluğu', ['Hesabınızdaki bilgilerin doğruluğundan ve şifrenizin güvenliğinden siz sorumlusunuz.']),
    s('Sorumluluğun sınırı', ['Mağaza, mücbir sebepler ve üçüncü kişilerden kaynaklanan kesintilerden sorumlu tutulamaz.']),
    legalNote
  ])
]

export const faqItems: FaqItem[] = [
  { question: 'Siparişim ne zaman gelir?', answer: 'Ürünler siparişe özel üretildiği için 5–7 iş günü içinde hazırlanır, ardından seçtiğiniz kargo yöntemine göre 1–4 iş günü içinde adresinize ulaşır.' },
  { question: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?', answer: 'Yalnızca banka veya kredi kartıyla ödeme yapılabilir. Kartınız destekliyorsa taksit seçenekleri ödeme adımında görünür.' },
  { question: 'Kargo ücreti ne kadar?', answer: 'Standart kargo 129 TL’dir; 3.500 TL ve üzeri siparişlerde ücretsizdir. Hızlı kargo 199 TL’dir.' },
  { question: 'Beden değişimi yapabilir miyim?', answer: 'Ürünler siparişe özel üretildiği için ürün kusurlu değilse beden değişimi yapılamaz. Sipariş öncesi beden tablosunu incelemenizi öneririz.' },
  { question: 'Ürünler oversize mi, dar mı kalıyor?', answer: 'Tişört ve hoodie modellerimiz oversize kalıptır. Normal bedeninizi seçerseniz bol bir görünüm elde edersiniz.' },
  { question: 'Siparişimi iptal edebilir miyim?', answer: 'Üretime alınmadan önce iptal edebilirsiniz. Üretim başladıktan sonra iptal talebi kabul edilemeyebilir.' },
  { question: 'Hasarlı veya hatalı ürün gelirse ne yapmalıyım?', answer: 'Teslimattan itibaren 7 gün içinde fotoğrafla bize bildirin. Ürün değiştirilir veya ücret iadesi yapılır.' },
  { question: 'Kupon kodunu nasıl kullanırım?', answer: 'Sepet sayfasındaki kupon alanına kodu yazıp uygula butonuna basmanız yeterlidir.' },
  { question: 'Baskılar yıkamada solar mı?', answer: 'Dijital baskılarımız yıkamaya dayanıklıdır. Ürünü ters çevirip 30 derecede yıkamanızı öneririz.' },
  { question: 'Stokta olmayan bir bedeni nasıl alabilirim?', answer: 'Ürünler talebe göre üretildiğinden bedenler genelde sipariş verilebilir durumdadır. Tükenen bedenler ürün sayfasında işaretlenir.' },
  { question: 'Siparişimi nasıl takip ederim?', answer: 'Hesabım sayfasındaki siparişlerim bölümünden durumu görebilirsiniz. Kargoya verildiğinde takip numarası e-postayla iletilir.' },
  { question: 'Kişisel verilerim güvende mi?', answer: 'Verileriniz yalnızca sipariş ve destek süreçleri için işlenir. Ayrıntılar KVKK ve gizlilik sayfalarında yer alır.' }
]

export const guides: Guide[] = [
  {
    slug: 'oversize-beden-secimi',
    title: 'Oversize Giyimde Doğru Beden Nasıl Seçilir?',
    excerpt: 'Bol kesim parçalarda omuz, boy ve kol ölçüsüne bakarak kendinize en uygun bedeni bulmanın pratik yolu.',
    cover: '/img/guides/oversize-beden-secimi.svg',
    publishedAt: '2026-10-12T09:00:00.000Z',
    sections: [
      s('Önce en sevdiğiniz parçayı ölçün', [
        'Dolabınızda üzerinizde en rahat duran tişört ya da hoodie’yi düz bir yüzeye serin ve göğüs genişliğini ölçün. Bu değeri ürün sayfasındaki beden tablosuyla karşılaştırın.'
      ]),
      s('Oversize ne demek?', [
        'Oversize kalıpta omuz çizgisi aşağıya düşer, gövde ve kollar bol kesilir. Bu yüzden normal bedeninizi seçmek çoğu zaman en doğru karardır.'
      ]),
      s('Hangi durumda bir beden küçük almalı?', [
        'Daha toplu bir görünüm istiyor ve geniş omuzlu değilseniz bir beden küçük seçebilirsiniz. Boyu kısa tutmak isteyenler için de bu yöntem işe yarar.'
      ], ['Boyunuz kısaysa bir beden küçük', 'Katmanlı giyecekseniz normal beden', 'Çok bol bir görünüm için bir beden büyük'])
    ]
  },
  {
    slug: 'baski-bakim-rehberi',
    title: 'Baskılı Ürünlerin Ömrünü Uzatmanın Yolları',
    excerpt: 'Yıkama, kurutma ve ütüleme sırasında dikkat edilmesi gereken küçük ayrıntılarla baskınız ilk günkü gibi kalsın.',
    cover: '/img/guides/baski-bakim-rehberi.svg',
    publishedAt: '2026-11-03T09:00:00.000Z',
    sections: [
      s('Yıkamadan önce', ['Ürünü ters çevirin ve fermuar varsa kapatın. Aynı yıkamada kaba dokulu kumaşlarla (jean gibi) birlikte yıkamayın, sürtünme baskıyı yıpratır.']),
      s('Yıkama ve kurutma', ['30 derecede, hassas veya normal programda yıkayın. Yumuşatıcı ve çamaşır suyu kullanmayın. Kurutma makinesi yerine gölgede ve yatay kurutun.']),
      s('Ütü ve saklama', ['Baskı bölgesine doğrudan ütü basmayın; ters yüzden düşük ısıda ütüleyin. Saklarken baskılı yüzleri birbirine temas ettirmemeye çalışın.'])
    ]
  },
  {
    slug: 'siyah-kombin-rehberi',
    title: 'Siyah Gardırop İçin Kombin Önerileri',
    excerpt: 'Siyah baskılı parçaları farklı alt ve üst giyimlerle birleştirerek günlük, sokak ve gece kombinleri oluşturun.',
    cover: '/img/guides/siyah-kombin-rehberi.svg',
    publishedAt: '2026-12-05T09:00:00.000Z',
    sections: [
      s('Günlük kombin', ['Siyah oversize tişörtü açık gri bir eşofmanla birleştirin. Beyaz spor ayakkabı kombine sade bir kontrast sağlar.']),
      s('Sokak stili', ['Hoodie üzerine uzun bir ceket giyerek katmanlı bir görünüm elde edin. Neon yeşil baskılar tek renk giyinildiğinde öne çıkar.']),
      s('Gece için', ['Siyah jogger ile siyah tişört, gümüş bir zincir veya saatle tamamlandığında şık ama rahat bir görünüm sunar.'])
    ]
  }
]
