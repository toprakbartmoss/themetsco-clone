# THEMETSCO Klonu — Web Programlama Dönem Projesi

**themetsco.com** ön yüzünün Nuxt 3 ile yapılmış, eğitim amaçlı bir klonu. Yayımlanmaz, ticari değildir. Hedef sitenin logosu, görselleri ve metinleri kullanılmamıştır. Ürün ve seri adları kurgusaldır. Ürün fotoğrafları bu proje için yapay zekâyla (Gemini) üretilmiş tasarımlardır; banner ve seri logoları script ile üretilmiş SVG'lerdir.

## Hedef site ve seçim gerekçesi

themetsco.com, anime, gaming ve film temalı baskılı oversize tişört, hoodie, eşofman ve şort satan Türkçe bir mağaza. Seçme nedenlerimiz:

- **Belirgin bir tasarım dili var.** Siyah zemin, tek vurgu rengi (`#B4FF41`), tek yazı tipi (Space Grotesk) ve keskin köşeler. Birebir benzerliği ölçmek kolay.
- **Arayüzde zengin etkileşimler var.** Mega menü, filtre paneli, hero carousel, mini sepet, beden tablosu, çerez banner'ı.
- **Sitede olmayan sayfalar var.** Marka, kampanya ve ödeme adımları gibi sayfaları sitenin görsel diliyle tasarlamak ayrı bir öğrenme fırsatı oldu.

Tasarım değerleri tarayıcıda computed style ölçülerek alındı (bkz. `PLAN.md` §0).

## Teknoloji yığını

Nuxt 3 (3.21) · Vue 3 Composition API · TypeScript (strict) · Pinia · Vue Router · Express 5 (yerel JSON API) · Firebase Auth + Firestore · Vitest · Atomic Design

## Kurulum ve çalıştırma

Gereksinimler: Node 20+ ve Firebase Emulator için Java 11+.

```bash
npm install
cp .env.example .env
```

Üç ayrı terminalde:

```bash
npm run emulators   # Firebase Auth + Firestore emulator (demo projesi, giriş gerektirmez)
```

```bash
npm run seed        # emulator'e test kullanıcısı, adres, sipariş ve yorum ekler
```

```bash
npm run dev:all     # Express API (3001) + Nuxt (3000) birlikte
```

Uygulama: http://localhost:3000. API: http://localhost:3001/api/health. Emulator arayüzü: http://localhost:4000.

Emulator verisi kalıcı değildir: emulator her yeniden başlatıldığında `npm run seed` tekrar çalıştırılmalıdır.

Seed ile gelen test hesaplarının (müşteri ve admin) bilgileri `firebase/seed.ts` dosyasının başında. Bu hesaplar yalnız yerel emulator'de var. Ödeme adımında test kartı olarak `4242 4242 4242 4242` kullanılabilir. Ödeme simüle edilir ve kart bilgisi hiçbir yere gönderilmez.

Gerçek bir Firebase projesi kullanmak için `.env` içindeki `NUXT_PUBLIC_FIREBASE_*` değerlerini doldurun ve `NUXT_PUBLIC_FIREBASE_USE_EMULATOR=false` yapın. Kuralları yüklemek için `firebase deploy --only firestore` komutunu çalıştırın.

| Komut | Açıklama |
|---|---|
| `npm run dev` / `npm run api` | Nuxt / Express ayrı ayrı |
| `npm run build` | Üretim derlemesi |
| `npm run generate` | API'yi başlatıp statik çıktı üretir (`.output/public`) |
| `npm run data` | Örnek veriyi ve SVG banner/logo görsellerini yeniden üretir (deterministik) |
| `npm run photos` | `collections/` klasöründeki asıl ürün fotoğraflarını 600/1200px WebP'ye çevirir (ImageMagick gerekir; asıl dosyalar repoda yok, çıktılar `public/img/photos` içinde) |
| `npm run typecheck` / `npm run typecheck:api` | Nuxt ve Express tip kontrolü |
| `npm run lint` | ESLint (Atomic Design katman kuralı dahil) |
| `npm test` | Vitest birim testleri |

## Canlı yayın (Firebase Hosting + Render)

Firebase'in ücretsiz Spark planında sunucu kodu çalışmadığı için yayın iki parçalı:

| Parça | Nerede | Not |
|---|---|---|
| Site (statik HTML) | Firebase Hosting | `nuxt generate` ile bütün sayfalar önceden üretilir (≈450 rota) |
| Auth + Firestore | Firebase | Kurallar ve indeksler `firebase deploy` ile yüklenir |
| Express API | Render (ücretsiz web servisi) | `render.yaml`; arama, filtre, "daha fazla ürün" buraya istek atar |

Canlıda SSR sayfaları önceden üretilmiş HTML olarak sunulur. Gerçek SSR, yerelde `npm run build` sonrası `node .output/server/index.mjs` ile çalışır. Statik sitede `?sirala=`, `?q=` gibi parametrelerle doğrudan açılan sayfaların verisi tarayıcıda yeniden çekilir (`utils/staticRefresh.ts`).

**Bir kerelik kurulum**

1. **Firebase konsolu:**
   - Yeni bir proje oluştur (Spark planı yeterli).
   - **Authentication → E-posta/Şifre** girişini aç.
   - **Firestore**'u oluştur (bölge: `europe-west1`).
   - Proje ayarlarından bir **Web uygulaması** ekle.
2. **Render:** GitHub deposunu bağla ve **New → Blueprint** ile `render.yaml`'ı seç. Bu adım için deponun GitHub'da olması gerekir. Servis açılınca `CORS_ORIGIN` değişkenine Hosting adresini yaz, örneğin `https://<proje>.web.app,https://<proje>.firebaseapp.com`.
3. **`.env.production`:** `.env.production.example` dosyasını bu adla kopyala. Firebase web yapılandırmasını ve Render API adresini (`https://...onrender.com/api`) yaz.
4. **Firebase CLI'ya giriş ve proje seçimi:**

```bash
npx firebase login
```

```bash
npx firebase use --add
```

**Her yayında**

```bash
npm run deploy
```

Bu komut sırasıyla şunları yapar:
- API'yi yerelde başlatıp siteyi üretim ayarlarıyla derler (`generate:prod`).
- Firestore kurallarını, indeksleri ve siteyi yükler.

Yalnız kuralları güncellemek için `npm run deploy:rules` yeterli.

Render'ın ücretsiz servisi 15 dakika boşta kalınca uyur; ilk istek 30–50 sn gecikebilir. Demo öncesi API adresini (`/api/health`) bir kez açmak yeterli.

## Yönetim paneli

`/admin` adresinde bulunur. Giriş yapılmamışsa `/admin/giris` yönetim giriş sayfası açılır; yetkisiz hesapla girilirse bu sayfa durumu açıklar. Bütün siparişleri listeler; özet kutuları, durum filtresi ve arama içerir. Sipariş durumu listeden ya da detay sayfasından (`/admin/siparis/:id`) değiştirilebilir. Müşteri bu değişikliği **Hesabım → Siparişlerim** sayfasındaki zaman çizelgesinde görür.

- **Admin kimdir:** Firestore'da `admins/{uid}` belgesi olan kullanıcı. Admin olan kullanıcının hesap menüsünde **YÖNETİM** bağlantısı görünür.
- **Yetki nerede denetlenir:** Asıl denetim `firebase/firestore.rules` içinde.
  - Admin bütün siparişleri okuyabilir.
  - Admin yalnız `status` ve `updatedAt` alanlarını, izinli bir değere değiştirebilir.
  - `admins` koleksiyonuna istemciden yazılamaz.
  - `admin` middleware'i yalnız arayüzü yönlendirir.
- **Gerçek projede admin eklemek:** Firebase konsolunda **Firestore → Veri** bölümünden `admins` koleksiyonunu oluştur. Belge kimliği olarak kullanıcının UID'sini yaz (**Authentication → Users** listesinde görünür); belge içine herhangi bir alan eklenebilir, ör. `addedAt`.
- **Kural testleri:** Emulator kapalıyken `npm run test:rules` komutu emulator'ü açıp kuralları 9 senaryoyla test eder. Senaryolardan bazıları: başkasının siparişini okuma, kendini admin yapma, adminin tutar değiştirmesi.

## Klasör yapısı

```
components/atoms|molecules|organisms   Atomic Design katmanları
layouts/            default, auth, checkout, account, info (template katmanı)
pages/              rotalar
stores/             Pinia: auth, cart, favorites, catalog, ui, checkout, orders, addresses, reviews
composables/        useApi, useProducts, useAuth, useCart, useFavorites, useDebounce, useFormValidation, useToast, usePageSeo, useBreakpoint, useFirebase
middleware/         auth, guest, cart-not-empty, checkout-step
plugins/            firebase.client.ts, auth-listener.client.ts
types/              ortak tipler (Nuxt ve Express aynı dosyaları kullanır)
utils/              fiyat biçimleme, form kuralları, sepet hesapları, beden önerici
server-api/         Express uygulaması, data/*.json, veri üretici script
firebase/           firestore.rules, indeksler, seed
tests/              Vitest
```

## Sayfalar ve render modları

Render modları `nuxt.config.ts` içindeki `routeRules` ile tanımlı.

| Sayfa | Rota | Mod | Gerekçe |
|---|---|---|---|
| Ana sayfa | `/` | SSR | SEO ve ilk yükleme hızı, içerik sık değişir |
| Koleksiyon (kategori/tema) | `/koleksiyon/[slug]` | SSR | Kategori sayfaları aramada bulunmalı. Filtreler URL'de olduğu için paylaşılabilir |
| Seri listesi | `/seri` | SSR | |
| Seri (marka/mağaza) | `/seri/[slug]` | SSR | |
| Ürün detay | `/urun/[slug]` | SSR | Ürün JSON-LD, fiyat ve stok güncel olmalı |
| Arama | `/arama?q=` | SSR | İlk sonuçlar sunucuda gelir, `noindex` |
| Yeni gelenler | `/yeni-gelenler` | SSR | |
| Kampanyalar | `/kampanyalar` | SSR | |
| Kampanya detay | `/kampanya/[slug]` | SSR | |
| Bilgi sayfaları (17) | `/bilgi/*` | SSG | İçerik nadiren değişir, build sırasında HTML üretilir |
| SSS | `/bilgi/sss` | SSG | FAQPage JSON-LD |
| Beden rehberi | `/bilgi/beden-rehberi` | SSG | Statik HTML, beden önerici istemcide çalışır |
| İletişim | `/iletisim` | SSG | |
| Rehber listesi / yazı | `/rehber`, `/rehber/[slug]` | SSG | |
| Sepet | `/sepet` | CSR | Kullanıcıya özel, localStorage veya Firestore'dan gelir |
| Ödeme (adres → kargo → ödeme) | `/odeme/*` | CSR | Giriş gerekir, SEO gerekmez |
| Sipariş onayı | `/siparis-onay/[id]` | CSR | |
| Giriş / Üye ol / Şifre sıfırlama | `/giris`, `/uye-ol`, `/sifremi-unuttum` | CSR | Firebase Auth yalnız tarayıcıda çalışır |
| Hesabım (profil, siparişler, sipariş detay, adresler, istek listesi, yorumlar) | `/hesabim/*` | CSR | Kullanıcıya özel |
| 404 / genel hata | `error.vue`, `[...slug].vue` | — | |

Modal ve çekmeceler:
- mini sepet
- mobil menü
- filtre paneli (mobilde çekmece)
- adres ekleme/düzenleme
- giriş modalı
- hızlı ürün önizleme
- beden tablosu
- arama overlay'i
- mega menü
- toast bildirimleri
- çerez banner'ı

## Veri katmanı

- **Express API** (`server-api/`): 24 GET ucu. `/api/products` ve `/api/search` filtre (`type, theme, series, size, minPrice, maxPrice, onSale`), sıralama (`sort`) ve sayfalama (`page, limit`) destekler. `/api/campaigns/:slug` ürünleri sayfalı döner. Geçersiz parametrede 400, bulunamayan kayıtta 404 döner, hata gövdesi her zaman `{ error: { code, message } }` biçimindedir.
- **Örnek veri:** 160 ürün, 14 kategori (4 ürün türü + 10 tema), 10 seri (marka karşılığı), 4 kampanya, 5 banner, 17 bilgi sayfası, 3 rehber.
- **Firebase:** 6 koleksiyon var: `users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`. Kurallar `firebase/firestore.rules` dosyasında:
  - Kullanıcı yalnız kendi belgelerine erişir.
  - Sipariş yalnız `alindi` durumunda oluşturulabilir ve sonradan değiştirilemez.
  - Yorum puanı 1–5 arasında olmalıdır.

## Bilinen eksikler

- Ödeme, kargo ve stok simüledir. Sipariş durumu yönetim panelinden elle ilerletilir.
- Google ile giriş eklenmedi, yalnız e-posta/şifre var.
- Her seri ve ürün türü için tek bir fotoğraf var (10 seri × 4 tür = 40 tasarım). Aynı serinin aynı türdeki farklı ürünleri (ör. bir serinin 7 tişörtü) aynı görseli paylaşıyor.
- Kategori başlıklarındaki Türkçe/İngilizce karışık kelimelerde başlık biçimi her zaman kusursuz değil (ör. "Metal Gruplari").

## Yapay zeka kullanımı

Proje Claude Code ile geliştirildi:
- Planlama, mimari, store'lar ve ödeme akışını ana oturum (Opus) yazdı.
- Kapsamı net işleri alt ajanlar (Sonnet) yaptı: veri/API, atom/molecule kütüphanesi, statik sayfalar, listeleme sayfaları, hesap sayfaları.
- Ajan kuralları `AGENTS.md` dosyasında, kullanım günlüğü ve yakalanan hatalar `AI-LOG.md` dosyasında.
- `NOTDEFTERI.md` geliştirme sırasında tutulan serbest bir not defteri.
