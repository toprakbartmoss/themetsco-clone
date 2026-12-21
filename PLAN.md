# THEMETSCO Klonu — Proje Planı

> Hedef site: **themetsco.com** (anime / gaming / film temalı, siparişe özel üretilen oversize tişört, hoodie, eşofman ve şort satan Türkçe mağaza).
> Gereksinim kaynağı: `proje_gereksinimleri.pdf`. Plan tarihi: 21.12.2026.
> Bu belge yaşayan bir belgedir; kararlar değiştikçe güncellenir ve değişiklik `AI-LOG.md`'ye işlenir.

---

## 0. Hedef site analizi (21.12.2026 tarayıcı incelemesi)

### 0.1 Tasarım değerleri (computed style'dan ölçüldü)

| Değer | Hedef sitede | Projede token |
|---|---|---|
| Sayfa zemini | `#000000` + kenarlarda yeşil/siyah bulanık degrade | `--c-bg` |
| Kart / panel zemini | `#070707`, `#101010`, `#050505` | `--c-surface-1/2/3` |
| Vurgu (neon yeşil) | `#B4FF41` (fiyat, aktif buton, CTA) | `--c-accent` |
| Vurgu üzerindeki yazı | `#000` | `--c-on-accent` |
| Ana yazı | `#FFFFFF` | `--c-text` |
| İkincil yazı / eski fiyat | `rgba(255,255,255,.6)` | `--c-text-muted` |
| Kenarlık | `1px rgba(255,255,255,.14)` | `--c-border` |
| Hata / uyarı | `#FF6666` | `--c-danger` |
| Overlay | `rgba(0,0,0,.72)` – `.88` | `--c-overlay` |
| Yazı tipi | **Space Grotesk** (tek aile, Google Fonts'ta serbest) | `--font` |
| Köşe yarıçapı | **0** (her şey keskin köşe) | `--radius: 0` |
| Başlıklar | H2 ~36px / 700 / BÜYÜK HARF, solunda küçük yeşil kare | — |
| Butonlar | 13px / 600 / büyük harf / letter-spacing ~.06em | — |
| Header yüksekliği | 70px, siyah | `--header-h` |

### 0.2 Gözlenen bileşen ve davranışlar
- **Header:** sol logo · ortada kutu şeklinde nav butonları (YENİ GELENLER, KATEGORİLER, KOLEKSİYONLAR, İSTEK LİSTEM, YARDIM; Kategoriler/Koleksiyonlar mega menü açar) · sağda ikonlar (arama, WhatsApp, sepet, hesap).
- **Ana sayfa:** tam genişlik hero carousel (ok + nokta, yeşil CTA) → "ÜRÜN KATEGORİLERİ" görsel kutuları → "YENİ GELENLER" yatay ürün carousel + "TÜMÜNÜ GÖR" → "EN ÇOK SATANLAR" → karakter/seri kısayolları → rehber blokları → footer.
- **Ürün kartı:** görsel, sol üstte `YENİ` ve `-32%` rozetleri, sağ üstte kalp (favori), görsel altında koleksiyon etiketleri, ad (büyük harf), eski fiyat (üstü çizili, soluk) + yeni fiyat (yeşil, kalın), sağ altta sepet ikon butonu.
- **Listeleme (`/koleksiyon/:slug`):** geri butonu + başlık + ürün sayısı `(572)` · sağda **FİLTRE** açılır paneli (Sırala, Ürün Türü, Seri, Fiyat Aralığı akordiyonları + UYGULA / SIFIRLA) · masaüstünde 4 sütun · 12'şerli "DAHA FAZLA ÜRÜN" (`?sayfa=2`).
- **Ürün detay (`/urun/:slug`):** başlık barı (geri, ad, paylaş, favori) · sol dikey küçük resim şeridi + büyük görsel (yakınlaştırma butonu) · sağda indirim rozeti ve koleksiyon etiketleri, fiyat kutusu ("KDV DAHİL"), BEDEN (S–XXL) + adet seçici, RENK, BEDEN TABLOSU butonu, SEPETE EKLE + HEMEN SATIN AL, AÇIKLAMA ve ÜRÜN DETAYLARI akordiyonları · altta "BUNLAR DA İLGİNİZİ ÇEKEBİLİR" carousel.
- **Sepet (`/sepet`):** başlık barı + çöp kutusu (sepeti boşalt) · boş durum kartı ("ALIŞVERİŞE DEVAM ET") · "KEŞFET" carousel.
- **Hesabım:** ortalanmış kart (logo, kısa metin, GİRİŞ YAP, ÜYE OL, KVKK linki) + "Yardım ve yasal bilgiler" akordiyonu.
- **Diğer:** çerez banner'ı (Ayarlar / Reddet / Kabul Et), WhatsApp linki, bilgi sayfaları `/bilgi/:slug`, rehber yazıları `/rehber/:slug`, iletişim `/iletisim` (formsuz).
- **İş kuralları (simüle edilecek):** kargo 129 TL, 3.500 TL üzeri ücretsiz · yalnız kartla ödeme (taksit seçenekli) · siparişe özel üretim 5–7 iş günü · kupon kodu sepette uygulanır.

### 0.3 Hedef sitede olmayan ama PDF'in istediği şeyler → nasıl eşleşecek
| PDF'in istediği | Hedef sitedeki karşılığı | Kararımız |
|---|---|---|
| Marka / mağaza sayfası | Marka yok, tek marka. "Seri/karakter" koleksiyonları var | **Seri = marka.** `/seri/:slug` (seri banner'ı + ürünleri). En az 8 seri. |
| Kampanya sayfası | "Kuponlar" bilgi sayfası, indirim rozetleri | `/kampanyalar` + `/kampanya/:slug` (indirimli ürün seçkileri, kupon kodu) |
| Arama sonuçları sayfası | Yalnız arama overlay'i | Overlay'de öneriler + Enter ile `/arama?q=` sayfası |
| Yorumlar | Görünmüyor | Ürün detayına puan + yorum sekmesi (Firestore `reviews`) |
| Ödeme adımları, sipariş onayı | PayTR'ye yönleniyor | Kendi 3 adımlı akışımız, aynı görsel dille, simülasyon |
| Hızlı önizleme, giriş modalı | Yok | Siteye uygun görünümde eklenir |

> **Telif notu:** Hedef sitenin logosu, ürün fotoğrafları ve metinleri kullanılmaz. Ürün/seri adları **kurgusal** olacak (ör. "Neon Ronin", "Void Pilot") — gerçek anime/film markalarının adları ve görselleri yer almaz. Görseller script ile üretilen SVG tişört/hoodie maketleri veya yapay zekayla üretilmiş örnek görsellerdir. Logo: "THEMETSCO" yazısının kendi yaptığımız sade bir wordmark'ı (orijinal logo dosyası kopyalanmaz).

---

## 1. Teknoloji kararları

| Konu | Karar | Gerekçe |
|---|---|---|
| Çatı | **Nuxt 3** (`nuxt@^3`) — `nuxi init` artık Nuxt 4 kuruyor, sürüm sabitlenecek | PDF açıkça Nuxt 3 istiyor |
| Dil | TypeScript `strict: true`, `noImplicitAny`, ESLint'te `no-explicit-any: error` | PDF kuralı |
| Durum | `@pinia/nuxt` | PDF |
| Stil | Saf CSS + CSS değişkenleri (`assets/css/tokens.css`, `base.css`), bileşenlerde `<style scoped>` | Hedef site tasarımı tek font, keskin köşe, az renk; Tailwind'e gerek yok, savunmada açıklaması kolay |
| Font | `@fontsource/space-grotesk` (yerel, GDPR sorunu yok) | Hedef siteyle aynı font, serbest lisans |
| İkonlar | Kendi `BaseIcon` atomu içinde inline SVG seti (lucide'dan seçilmiş ~25 ikon, ISC lisans) | Bağımlılık az |
| Firebase | Modüler `firebase` SDK, `plugins/firebase.client.ts` — VueFire kullanılmaz | Savunmada her satır açıklanabilsin |
| Express | `server-api/` altında Express + TypeScript, `tsx` ile çalışır, port **3001** | PDF: json-server yasak |
| Ortak tipler | Kök `types/` — hem Nuxt hem Express aynı dosyaları import eder | Uçtan uca tip güvenliği |
| Test (bonus) | Vitest + `@nuxt/test-utils` (store, composable, utils, API) | +bonus |
| Komutlar | `npm run api`, `npm run dev`, `npm run dev:all` (concurrently) | "1–2 komutla ayağa kalksın" |

> **Risk — `nuxt generate`:** SSR sayfaları prerender edilirken Express API ayakta olmalı. `generate` script'i API'yi `concurrently` + `wait-on` ile önce başlatacak. `nitro.prerender.crawlLinks` açık; CSR sayfaları zaten boş kabuk olarak üretilir.

---

## 2. Klasör yapısı

```
.
├── assets/css/            tokens.css, base.css, utilities.css
├── components/
│   ├── atoms/             (≥15)
│   ├── molecules/         (≥12)
│   └── organisms/         (≥8)
├── layouts/               default, auth, checkout, account, info
├── pages/                 (bkz. §4)
├── stores/                auth, cart, favorites, catalog, ui, checkout, orders
├── composables/           (bkz. §6)
├── middleware/            auth, guest, cart-not-empty, checkout-step
├── plugins/               firebase.client.ts, auth-listener.client.ts
├── types/                 product.ts, catalog.ts, cart.ts, user.ts, order.ts, api.ts, ...
├── utils/                 formatPrice.ts, slugify.ts, validators.ts, shipping.ts
├── public/img/            üretilmiş görseller
├── server-api/
│   ├── src/index.ts       Express app (CORS, hata yakalayıcı)
│   ├── src/routes/        products.ts, catalog.ts, content.ts, search.ts
│   ├── src/lib/           query.ts (filtre/sırala/sayfala), errors.ts
│   ├── data/*.json        products, categories, series, campaigns, banners, pages, guides, menu
│   └── scripts/generate-data.ts   (örnek veri + SVG görsel üretici)
├── firebase/              firestore.rules, firestore.indexes.json, seed.ts
├── tests/                 vitest
├── error.vue              genel hata + 404
├── app.vue
├── nuxt.config.ts         routeRules, runtimeConfig
├── AGENTS.md  AI-LOG.md  README.md  NOTDEFTERI.md  .env.example
```

---

## 3. Layout'lar (≥4 → 5)

| Layout | İçerik | Kullanan sayfalar |
|---|---|---|
| `default` | TheHeader + slot + TheFooter + global overlay'ler (MiniCart, SearchOverlay, MobileMenu, LoginModal, QuickView, Toast, CookieBanner) | Alışveriş sayfaları |
| `auth` | Sade: ortada logo + kart, header/footer yok, arka plan degradesi | giriş, üye ol, şifre sıfırlama |
| `checkout` | Yalnız logo + "Güvenli ödeme" + CheckoutStepper (Adres → Kargo → Ödeme) + sağda CheckoutSummary slotu | `/odeme/*` |
| `account` | Header/footer + sol yan menü (Profilim, Siparişlerim, Adreslerim, İstek Listem, Yorumlarım, Çıkış); mobilde yatay sekme | `/hesabim/*` |
| `info` | Header/footer + sol bilgi sayfaları menüsü (footer'daki 17 link) + içerik sütunu | `/bilgi/*`, `/iletisim`, `/rehber/*` |

---

## 4. Sayfa envanteri ve render modu

Rotalar hedef sitenin Türkçe URL yapısını izler. **Toplam 36 sayfa dosyası** (asgari 15).

| # | Dosya (`pages/`) | URL | Mod | Not |
|---|---|---|---|---|
| 1 | `index.vue` | `/` | SSR | hero, kategoriler, yeni gelenler, çok satanlar, seriler, rehber |
| 2 | `koleksiyon/[slug].vue` | `/koleksiyon/oversize-tshirt` | SSR | ürün türü + tema listeleri; filtre/sıralama/sayfalama query'de |
| 3 | `seri/[slug].vue` | `/seri/neon-ronin` | SSR | **marka/mağaza karşılığı** |
| 4 | `seri/index.vue` | `/seri` | SSR | tüm seriler (Koleksiyonlar mega menüsünün sayfası) |
| 5 | `urun/[slug].vue` | `/urun/...` | SSR | galeri, varyant, yorumlar, benzer ürünler |
| 6 | `arama.vue` | `/arama?q=` | SSR | |
| 7 | `yeni-gelenler.vue` | `/yeni-gelenler` | SSR | |
| 8 | `kampanyalar/index.vue` | `/kampanyalar` | SSR | |
| 9 | `kampanya/[slug].vue` | `/kampanya/...` | SSR | |
| 10 | `sepet.vue` | `/sepet` | CSR | |
| 11 | `odeme.vue` (parent) | `/odeme` | CSR | `<NuxtPage>`; middleware: cart-not-empty, checkout-step |
| 12 | `odeme/adres.vue` | `/odeme/adres` | CSR | **iç içe rota** |
| 13 | `odeme/kargo.vue` | `/odeme/kargo` | CSR | |
| 14 | `odeme/odeme.vue` | `/odeme/odeme` | CSR | kart formu (simüle) |
| 15 | `siparis-onay/[id].vue` | `/siparis-onay/:id` | CSR | |
| 16 | `giris.vue` | `/giris` | CSR | guest |
| 17 | `uye-ol.vue` | `/uye-ol` | CSR | guest |
| 18 | `sifremi-unuttum.vue` | `/sifremi-unuttum` | CSR | guest |
| 19 | `hesabim.vue` (parent) | `/hesabim` | CSR | auth; giriş yoksa hedef sitedeki "Giriş yap / Üye ol" kartı |
| 20 | `hesabim/index.vue` | `/hesabim` | CSR | Profilim |
| 21 | `hesabim/siparislerim/index.vue` | | CSR | |
| 22 | `hesabim/siparislerim/[id].vue` | | CSR | **dinamik + iç içe** |
| 23 | `hesabim/adreslerim.vue` | | CSR | adres modalı |
| 24 | `hesabim/istek-listem.vue` | | CSR | favoriler (header'daki "İSTEK LİSTEM") |
| 25 | `hesabim/yorumlarim.vue` | | CSR | |
| 26 | `bilgi/biz-kimiz.vue` | | SSG | Hakkımızda |
| 27 | `bilgi/sss.vue` | | SSG | akordiyon |
| 28 | `bilgi/gizlilik-ve-guvenlik.vue` | | SSG | |
| 29 | `bilgi/iptal-ve-iade.vue` | | SSG | |
| 30 | `bilgi/kullanim-sartlari.vue` | | SSG | |
| 31 | `bilgi/beden-rehberi.vue` | | SSG | etkileşimli beden önerici (istemci tarafı) |
| 32 | `bilgi/[slug].vue` | kalan 11 yasal sayfa | SSG | içerik `/api/pages/:slug`'tan build'de |
| 33 | `iletisim.vue` | | SSG | |
| 34 | `rehber/index.vue` + 35 `rehber/[slug].vue` | | SSG | |
| — | `[...slug].vue` | her şey | — | `throw createError({statusCode:404})` → `error.vue` |
| — | `error.vue` (kök) | | — | 404 ve genel hata tasarımı |

**Dağılım:** SSR 9 (≥6) · SSG 10+ (≥4) · CSR 16 (≥2). **Dinamik/iç içe rota:** koleksiyon/[slug], seri/[slug], urun/[slug], kampanya/[slug], siparis-onay/[id], bilgi/[slug], rehber/[slug], odeme/*, hesabim/*, hesabim/siparislerim/[id] (≥4).

```ts
// nuxt.config.ts — özet
routeRules: {
  '/': { ssr: true }, '/koleksiyon/**': { ssr: true }, '/seri/**': { ssr: true },
  '/urun/**': { ssr: true }, '/arama': { ssr: true }, '/kampanya/**': { ssr: true }, ...
  '/bilgi/**': { prerender: true }, '/iletisim': { prerender: true }, '/rehber/**': { prerender: true },
  '/sepet': { ssr: false }, '/odeme/**': { ssr: false }, '/siparis-onay/**': { ssr: false },
  '/hesabim/**': { ssr: false }, '/giris': { ssr: false }, '/uye-ol': { ssr: false }, '/sifremi-unuttum': { ssr: false },
}
```

### Modal / çekmece envanteri (PDF §7)
| Pencere | Bileşen | Tetikleyen |
|---|---|---|
| Mini sepet çekmecesi | `OMiniCartDrawer` | header sepet ikonu, "Sepete ekle" sonrası |
| Mobil menü | `OMobileMenu` | <768px hamburger |
| Filtre paneli | `OFilterPanel` | masaüstünde açılır panel (hedef sitedeki gibi), mobilde alttan çekmece |
| Adres ekle/düzenle | `OAddressFormModal` | adreslerim, ödeme/adres |
| Giriş modalı | `OLoginModal` | favori/yorum için giriş gerektiğinde |
| Hızlı ürün önizleme | `OQuickViewModal` | ürün kartında göz ikonu (hover) |
| Bildirim (toast) | `OToastContainer` | ui store |
| + Arama overlay'i | `OSearchOverlay` | header arama ikonu (öneriler, son aramalar) |
| + Beden tablosu modalı | `OSizeChartModal` | ürün detay "BEDEN TABLOSU" |
| + Mega menü | `OMegaMenu` | KATEGORİLER / KOLEKSİYONLAR |
| + Çerez banner'ı | `OCookieBanner` | ilk ziyaret |

---

## 5. Bileşen kütüphanesi (Atomic Design)

İsimlendirme: `components/atoms/BaseButton.vue` → Nuxt'ta `<AtomsBaseButton>` otomatik isim yerine `nuxt.config` `components: [{ path: '~/components', pathPrefix: false }]` ile `<BaseButton>`. Organism'ler `The*` / bölüm adı.

**Atoms (19, ≥15)** — store/API yok, başka bileşen import etmez:
`BaseButton` (primary=yeşil, secondary=koyu çerçeveli, ghost, icon) · `BaseIcon` · `BaseInput` · `BaseTextarea` · `BaseSelect` · `BaseCheckbox` · `BaseRadio` · `BaseBadge` (YENİ, -32%) · `BaseTag` (koleksiyon etiketi) · `PriceText` · `RatingStars` · `BaseSpinner` · `BaseSkeleton` · `BaseLogo` · `SizeChip` · `ColorSwatch` · `CountBubble` (sepet sayısı) · `SectionMarker` (başlık önündeki yeşil kare) · `BaseImage` (lazy + boyut)

**Molecules (20, ≥12)** — yalnız props/emits:
`SearchInput` · `FormField` (label + input + hata) · `QuantitySelector` · `ProductPrice` (eski + yeni + "KDV DAHİL") · `PageTitleBar` (geri + başlık + sayı + aksiyon slotu; hedef sitedeki breadcrumb karşılığı) · `Breadcrumb` · `SectionHeader` (marker + başlık + "TÜMÜNÜ GÖR" + carousel okları) · `CartLine` · `SizeSelector` · `ColorSelector` · `AccordionItem` · `LoadMore` · `CategoryTile` · `ProductBadges` · `AddressCard` · `OrderRow` · `ReviewItem` · `CheckoutStepper` · `EmptyState` · `ToastItem` · `FilterGroup` · `NavBox` (header kutu butonu)

**Organisms (22, ≥8)** — composable/store kullanabilir:
`TheHeader` · `TheFooter` · `OMegaMenu` · `OMobileMenu` · `OProductCard` (favori + sepet store'a erişir → organism) · `OProductGrid` (yükleme/boş/hata durumları dahil) · `OProductCarousel` · `OHeroCarousel` · `OCategoryShowcase` · `OFilterPanel` · `OMiniCartDrawer` · `OSearchOverlay` · `OQuickViewModal` · `OLoginModal` · `OAddressFormModal` · `OSizeChartModal` · `OCheckoutSummary` · `OProductGallery` · `OProductBuyBox` · `OReviewSection` · `OToastContainer` · `OCookieBanner` · `OAccountSidebar`

Ortak altyapı: `BaseModal` / `BaseDrawer` aslında yerleşim kabuğudur → **molecule** olarak `ModalShell`, `DrawerShell` (Teleport + focus trap + ESC + scroll kilidi).

**Bağımlılık kontrolü:** ESLint `import/no-restricted-paths` kuralı — atoms → molecules/organisms import edemez, molecules → organisms ve `stores/` import edemez. Bu, savunmada "kural kodla korunuyor" diye gösterilebilir.

---

## 6. Durum, composable, middleware

**Pinia store'ları (7, ≥5)**
| Store | State | Not |
|---|---|---|
| `auth` | `user: AppUser \| null`, `ready` | Firebase `onAuthStateChanged` plugin'den beslenir |
| `cart` | `items: CartItem[]`, `coupon` | misafirde localStorage, girişte Firestore `carts/{uid}` ile birleştirilir; getters: subtotal, shipping (129 / 3500 eşiği), discount, total, count |
| `favorites` | `ids: string[]` | Firestore `favorites/{uid}` |
| `catalog` | menü, kategoriler, seriler önbelleği | SSR'de bir kez çekilir |
| `ui` | `activeModal`, `drawer`, `toasts[]`, `searchOpen` | tek modal kuralı |
| `checkout` | adres, kargo, adım tamamlanma durumu | |
| `orders` | kullanıcının siparişleri | Firestore |

**Composable'lar (10, ≥6):** `useApi` (tipli `$fetch` sarmalayıcı, baseURL runtimeConfig'ten) · `useProducts` (liste/detay, query ↔ URL senkronu) · `useAuth` · `useCart` · `useFavorites` · `useDebounce` · `useFormValidation` · `useToast` · `useFirestoreCollection` · `usePageSeo` (useSeoMeta sarmalayıcı) · `useBreakpoint`

**Middleware (4, ≥3):** `auth` (giriş şart → `/giris?redirect=`) · `guest` (girişliyse `/hesabim`) · `cart-not-empty` (boş sepetle ödeme yok) · `checkout-step` (adres seçilmeden kargoya, kargo seçilmeden ödemeye geçilemez)

**Form doğrulaması (6 form, ≥4):** giriş · üye ol (şifre gücü, KVKK onayı) · şifre sıfırlama · adres (TR telefon, il/ilçe, posta kodu) · ödeme kartı (Luhn, SKT, CVV) · yorum yazma. Kurallar `utils/validators.ts`'de saf fonksiyon → Vitest ile test edilir.

---

## 7. Veri katmanı

### 7.1 TypeScript tipleri (`types/`, ≥12 → ~20)
`Product`, `ProductVariant`, `ProductImage`, `ProductType`, `Category`, `Series`, `Campaign`, `Banner`, `Guide`, `InfoPage`, `MenuNode`, `ProductQuery` (filtre parametreleri), `ApiResponse<T>`, `Paginated<T>`, `ApiError`, `CartItem`, `Coupon`, `AppUser`, `Address`, `ShippingOption`, `Order`, `OrderStatus`, `Review`, `ToastMessage`, `SizeChart`.

### 7.2 Express API (`server-api/`, port 3001) — 18 uç (≥12)
Yanıt sözleşmesi: başarı `{ data, meta? }`, hata `{ error: { code, message } }` + doğru HTTP kodu (400 geçersiz parametre, 404 bulunamadı, 500).

| Uç | Parametreler |
|---|---|
| `GET /api/products` | `type, theme, series, size, minPrice, maxPrice, onSale, sort (yeni\|fiyat-artan\|fiyat-azalan\|cok-satan\|indirim), page, limit` ★ |
| `GET /api/products/new` | `limit` |
| `GET /api/products/bestsellers` | `limit` |
| `GET /api/products/:slug` | — |
| `GET /api/products/:slug/related` | `limit` |
| `GET /api/categories` | `kind=type\|theme` |
| `GET /api/categories/:slug` | kategori + ürün sayısı |
| `GET /api/series` | — |
| `GET /api/series/:slug` | — |
| `GET /api/campaigns` | — |
| `GET /api/campaigns/:slug` | ürünler `page, sort` ★ |
| `GET /api/banners` | `placement=home-hero\|...` |
| `GET /api/search` | `q, page, limit, sort` ★ |
| `GET /api/search/suggestions` | `q` (ürün + seri + kategori önerileri) |
| `GET /api/menu` | mega menü ağacı |
| `GET /api/pages/:slug` | bilgi sayfası içeriği |
| `GET /api/guides`, `GET /api/guides/:slug` | rehber yazıları |
| `GET /api/shipping-options`, `GET /api/coupons/:code` | kargo seçenekleri, kupon doğrulama |

Filtre/sıralama/sayfalama mantığı tek bir saf fonksiyon (`lib/query.ts`) → Vitest ile test edilir.

### 7.3 Örnek veri (script ile üretilecek)
- **~160 ürün** (≥100): 4 ürün türü × 10 tema × kurgusal seriler; fiyatlar hedef sitedeki bantlarda (tişört 749–1.049 ₺, hoodie ~1.249 ₺, eski fiyat %30–35 yukarı), beden S–XXL, çoğu siyah, `isNew`, `soldCount`, `createdAt`.
- **14 kategori** (≥10): 4 ürün türü (Oversize Tişört, Oversize Hoodie, Eşofman, Şort) + 10 tema (Anime, Film/Dizi, Gaming, Comics, Dark Art, Japanese Art, Tokio Riders Club, Car Merch, Metal, Diğer). *Kategori isimleri genel tür adları olduğu için telif sorunu yok.*
- **10 seri** (≥8, marka karşılığı): kurgusal adlar.
- 4 kampanya, 5 hero banner, 17 bilgi sayfası (kendi yazdığımız metin), 3 rehber yazısı, menü JSON'u.
- Görseller: `generate-data.ts` her ürün için yeşil/siyah paletli SVG maket (tişört/hoodie silüeti + seri adı) üretir; isteğe bağlı olarak sonradan AI görselleriyle değiştirilebilir.

### 7.4 Firebase
- **Auth:** e-posta/şifre (+ isteğe bağlı Google). Şifre sıfırlama `sendPasswordResetEmail`.
- **Firestore koleksiyonları (6, ≥4):** `users/{uid}` · `carts/{uid}` · `favorites/{uid}` · `addresses/{id}` (uid alanlı) · `orders/{id}` (uid alanlı, durum: hazırlanıyor/üretimde/kargoda/teslim) · `reviews/{id}` (productId, uid; herkes okur, sahibi yazar).
- **Kurallar (`firebase/firestore.rules`):** kullanıcı yalnız kendi `uid` belgelerini okur/yazar; `reviews` okuma herkese açık, oluşturma `request.resource.data.uid == request.auth.uid` ve 1–5 puan doğrulaması.
- **Geliştirme:** Firebase Emulator Suite ile çalışılır (gerçek anahtar gerekmez); demo için gerçek proje. `firebase/seed.ts` test kullanıcısı + örnek sipariş oluşturur.
- Anahtarlar `.env` → `runtimeConfig.public.firebase*`; repoda yalnız `.env.example`.

---

## 8. SEO, durumlar, responsive, kalite
- Herkese açık her sayfada `usePageSeo({ title, description, ogImage })` → "… | THEMETSCO" kalıbı.
- Veri çeken her sayfada üç durum: skeleton (`BaseSkeleton` kart ızgarası), hata (`EmptyState` + tekrar dene), boş ("Sepetiniz şimdilik boş" tarzı).
- Hidrasyon: tarih/rastgelelik/`window` kullanan her şey `<ClientOnly>` veya `onMounted`'da; localStorage okuması yalnız istemci plugin'inde.
- Kırılımlar: **mobil <768** (2 sütun kart, hamburger, alttan filtre çekmecesi), **tablet 768–1199** (3 sütun), **masaüstü ≥1200** (4 sütun, kutu nav butonları).
- Erişilebilirlik (bonus): modal focus trap, `aria-label`'lı ikon butonlar, kontrast (yeşil zemin üstünde siyah yazı zaten yeterli).
- Bonus hedefleri: Vitest, Lighthouse ≥80, a11y. ("Karanlık tema" bonusu: site zaten koyu; tokenlarla **açık tema** anahtarı eklenebilir — en sona.)

---

## 9. Yol haritası (görev listesi)

Her satır ≈ 1–3 commit. **Hedef: 60+ anlamlı commit.** ✅ = bitti.

### Aşama 1 — İskelet
1. `git init`, Nuxt 3 kurulumu (sürüm sabit), TS strict, ESLint (+ katman kuralı), Prettier
2. `AGENTS.md`, `AI-LOG.md`, `README.md` iskeleti, `.env.example`, `.gitignore`
3. Tasarım tokenları + Space Grotesk + base CSS
4. `types/` tüm arayüzler
5. Klasör yapısı, `routeRules`, boş sayfa dosyaları (rotalar çalışıyor mu kontrolü)

### Aşama 2 — Veri ve API
6. `generate-data.ts` + JSON verisi + SVG maketler
7. Express iskeleti (CORS, hata yakalayıcı, ortak yanıt tipi)
8. `lib/query.ts` + ürün uçları + testleri
9. Katalog/içerik/arama uçları
10. `useApi` + `catalog` store

### Aşama 3 — Bileşen kütüphanesi
11. Atom'lar (2–3 commit)
12. Molecule'ler (2–3 commit) + `ModalShell`/`DrawerShell`
13. Layout'lar (5)
14. TheHeader + OMegaMenu + OMobileMenu + TheFooter
15. OProductCard + OProductGrid + OProductCarousel

### Aşama 4 — Alışveriş sayfaları (SSR)
16. Ana sayfa (OHeroCarousel, OCategoryShowcase)
17. Koleksiyon listesi + OFilterPanel + URL query senkronu + load more
18. Ürün detay (galeri, buy box, beden tablosu modalı, benzer ürünler)
19. Seri sayfaları, kampanya sayfaları, yeni gelenler
20. OSearchOverlay + `/arama`
21. OQuickViewModal

### Aşama 5 — Kullanıcı akışları (Firebase, CSR)
22. Firebase plugin + emulator + `auth` store + `useAuth`
23. Giriş / üye ol / şifre sıfırlama + OLoginModal + `guest`/`auth` middleware
24. `cart` store + OMiniCartDrawer + `/sepet` (kupon, kargo eşiği)
25. `favorites` store + istek listem
26. Adresler + OAddressFormModal
27. Ödeme akışı (plan önce! — ajan planı → gözden geçirme → kod), `checkout-step` middleware
28. Sipariş oluşturma + sipariş onayı + siparişlerim liste/detay
29. Yorumlar (ürün detay + yorumlarım)
30. Firestore kuralları + seed

### Aşama 6 — Statik sayfalar (SSG)
31. `info` layout + 17 bilgi sayfası + iletişim + SSS akordiyonu
32. Beden rehberi (etkileşimli önerici) + rehber yazıları
33. `error.vue` + 404

### Aşama 7 — Cila ve teslim
34. Responsive turu (3 kırılım, hedef siteyle yan yana)
35. Konsol/hidrasyon temizliği, `nuxt build` + `nuxt generate` doğrulaması
36. Vitest testleri, Lighthouse, a11y
37. README (render tablosu, sayfa listesi, bilinen eksikler), kısa rapor, demo videosu senaryosu
38. Teslim öncesi kontrol listesi (PDF Ek) tek tek işaretlenir

---

## 10. Ajan iş bölümü (token ekonomisi)

| Kim | Ne yapar |
|---|---|
| **Opus (ana oturum)** | Mimari, tipler, store tasarımı, `nuxt.config`, Firebase kuralları, ödeme akışı, karmaşık organism'ler (FilterPanel, ProductCard, Header), alt ajan çıktılarının gözden geçirilmesi ve doğrulama |
| **Sonnet alt ajanları** | Sınırları net, spesifikasyonu bu planda yazılı işler: veri üretici script, Express uçları, atom/molecule setleri, statik sayfa metinleri, testler |
| **Haiku alt ajanları** | Mekanik işler: dosya iskeletleri, toplu yeniden adlandırma, lint düzeltmeleri |

Kurallar:
- Her alt ajana bu dosyanın ilgili bölümü + `AGENTS.md` verilir; çıktı **çalıştırılmadan** kabul edilmez (`npm run typecheck`, `lint`, ilgili test).
- Paralel çalışan ajanlar asla aynı dosyalara dokunmaz.
- Her önemli ajan görevi `AI-LOG.md`'ye işlenir (araç, istem özeti, değerlendirme, elle düzeltme).
- Görev aralarında isteyen `NOTDEFTERI.md`'ye yazabilir.

---

## 11. Açık sorular / kullanıcıdan teyit
1. **Teslim tarihi ve grup büyüklüğü?** (Commit geçmişinde her üyenin katkısı görünmeli — grupsa iş bölümü buna göre ayarlanır.)
2. **Hedef site hocadan onaylandı mı?** (Site PDF'in istediği bazı sayfalara sahip değil; §0.3'teki eşleştirme hocaya da gösterilebilir.)
3. **Firebase projesi:** kendi Google hesabınla bir proje açman gerekecek (bunu ben açamam). O zamana kadar emulator ile ilerleriz.
4. **GitHub deposu** açılsın mı, ne zaman push edilsin? (Push yalnız sen onaylayınca.)
5. Ürün/seri adlarının **kurgusal** olması uygun mu? (Önerim: evet, telif açısından güvenli.)
