# AI-LOG — Yapay zeka kullanım günlüğü

Her kayıt: tarih, araç/model, görev, istem özeti, çıktının değerlendirmesi, elle yapılan düzeltmeler.

---

## 1. 21.12.2026 — Claude Code (Opus 5.5) — Gereksinim analizi ve plan
- **İstem:** "Gereksinim PDF'ini oku, hedef site themetsco.com, proje planını çıkar."
- **Çıktı:** `PLAN.md`: sayfa envanteri (36 sayfa), render modu dağılımı, bileşen listeleri, API uçları, Firebase koleksiyonları, yol haritası.
- **Değerlendirme:** Planın ilk taslağı, düz metin okuyan bir alt ajanın raporuna dayanıyordu. Rapor siteyi "filtresiz, aramasız" gösterdi. Tarayıcıda kontrol edince sitenin bir web component içinde JS ile çizildiği, filtre paneli, mega menü ve hero carousel olduğu görüldü. Plan buna göre düzeltildi.
- **Elle düzeltme:** Tasarım tokenları tahminle değil, tarayıcıda computed style ölçülerek alındı (`#B4FF41`, Space Grotesk, köşe yarıçapı 0).

## 2. 21.12.2026 — Claude Code (Opus 5.5) — Proje iskeleti
- **İstem:** "Gereksinimlere göre projeyi geliştirmeye başla."
- **Çıktı:** Nuxt 3 iskeleti, `routeRules`, TS strict, ESLint katman kuralı, tokenlar, `types/`.
- **Değerlendirme / düzeltme:** `nuxi init` artık Nuxt 4 kuruyor, bu yüzden sürüm `nuxt@3.21.11` olarak elle sabitlendi. TypeScript 7 yerine `vue-tsc` ile uyumlu olan 5.9 seçildi.

## 3. 21.12.2026 — Claude Code alt ajanı (Sonnet) — Atom ve molecule kütüphanesi
- **İstem:** "components/atoms ve components/molecules altında PLAN.md §5'teki bileşenleri yaz; yalnız tokenları kullan, erişilebilir olsun, `typecheck` ve `eslint` temiz çıksın."
- **Çıktı:** 19 atom, 24 molecule (ModalShell ve DrawerShell dahil: Teleport, ESC, dış tıklama, scroll kilidi, odak tuzağı ve odağı geri verme).
- **Değerlendirme:** `npx nuxt typecheck` ve `npx eslint components` ilk çalıştırmada hatasız geçti. Görsel kontrol henüz yapılmadı, sayfalar bağlanınca tarayıcıda bakılmalı.
- **Elle düzeltme / sapmalar:** `PageTitleBar`'a geri butonu için `showBack` prop'u eklendi (olay dinleyicisi var mı diye çalışma anında bakılamıyor). `IconName` tipi `BaseIcon.vue` içinden dışa aktarıldı. İkonlar lucide stilinde elle yazıldı.

## 4. 21.12.2026 — Claude Code alt ajanı (Sonnet) — Örnek veri üreticisi ve Express API
- **İstem:** "`server-api/` altında deterministik veri üreticisi, kurgusal içerik, SVG görseller, Express 5 API, tip denetimi ve Vitest testleri yaz; `types/` değişmeyecek."
- **Çıktı:** `generate-data.ts` (tohumlu mulberry32, `Math.random` yok) 160 ürün, 14 kategori, 10 kurgusal seri, 4 kampanya, 5 banner, 3 kupon, 2 kargo, 4 beden tablosu, menü, 17 bilgi sayfası, 12 SSS, 3 rehber ve 440'a yakın SVG üretir. API'de 25 uç, saf filtre/sıralama/sayfalama (`lib/query.ts`), girdi doğrulama (`lib/parse.ts`) ve `ApiError` biçiminde hata yanıtları var. `tests/api/query.test.ts` 41 test içerir.
- **Değerlendirme:** `typecheck:api` temiz, testler geçti, uçlar curl ile denendi (filtre+sıralama+sayfa kombinasyonları, 400 ve 404 dahil).
- **Test sonrası düzeltmeler:** (1) Seri adları `toLocaleUpperCase('tr')` ile büyütülünce "SYNDICATE" "SYNDİCATE" oldu; İngilizce seri adları için düz `toUpperCase()` kullanıldı. (2) Arama "tisort" yazımını "TİŞÖRT" ile eşlemiyordu; Türkçe küçük harfe ek olarak aksan katlama (`fold`) eklendi. (3) Ürün SVG'leri ImageMagick'te çizgi ve konturları göstermedi; tarayıcıda doğru göründüğü doğrulandı, sorun yalnız dönüştürücüdeydi.

## 5. 21.12.2026 — Claude Code alt ajanı (Sonnet) — Bilgi, iletişim, rehber sayfaları ve hata sayfası
- **İstem:** "bilgi/*, iletişim, rehber/*, [...slug] ve error.vue sayfalarını yaz; beden önericisi saf fonksiyon olsun ve testi bulunsun."
- **Çıktı:** `OInfoArticle` organism'i (5 adlandırılmış bilgi sayfası ve `[slug]` onu kullanır), SSS (FAQPage JSON-LD), etkileşimli beden rehberi (`utils/sizeRecommender.ts` + 6 Vitest testi), iletişim (kurgusal satıcı bilgisi), rehber liste/detay (Article JSON-LD), `error.vue` ve `[...slug].vue`.
- **Değerlendirme:** `nuxt typecheck`, eslint ve vitest temiz. Dev sunucuda tüm rotalar 200, bilinmeyen bilgi/rehber/genel yollar 404 döndü; 404 sayfası HTML isteğinde (Accept: text/html) tasarımla geliyor.
- **Notlar:** Öneri eşikleri (kilo basamakları, boy ±1 beden) sezgisel; gerçek ölçü verisine dayanmıyor. Tarayıcıda görsel kontrol yapılmadı.

## 6. 21.12.2026 — Claude Code alt ajanı (Sonnet) — Listeleme sayfaları (seri, arama, yeni gelenler, kampanya)
- **İstem:** "seri/index, seri/[slug], arama, yeni-gelenler, kampanyalar, kampanya/[slug] sayfalarını `useProductList` ve mevcut organism'lerle yaz; SSR'de ilk render tam gelsin."
- **Çıktı:** 6 sayfa + `OCampaignCard` organism'i. Arama `/search` ucunu `useProductList` ile kullanır (`q` yoksa ürün isteği hata verir, sayfa boş durumu gösterir). Kampanya sayfası `/campaigns/:slug` yanıtı (`{ campaign, products }`) kompozable'a uymadığından sayfa içinde küçük bir `useAsyncData` + "daha fazla" ile yazıldı. Bilinmeyen seri/kampanya 404 döner.
- **Değerlendirme:** `nuxt typecheck` ve eslint temiz; curl ile tüm rotalarda beklenen durum kodu, `<title>` ve SSR'de ürün kartları doğrulandı. Tarayıcıda görsel kontrol yapılmadı; kupon kopyalama (clipboard) elle denenmedi.

## 7. 21.12.2026 — Claude Code alt ajanı (Sonnet) — Giriş/üyelik ve hesap sayfaları
- **İstem:** "giris, uye-ol, sifremi-unuttum ile hesabim altındaki profil, sipariş (liste/detay), adres, istek listesi ve yorum sayfalarını mevcut store ve organism'lerle yaz; doğrulama blur + gönderimde, ilk hatalı alana odak."
- **Çıktı:** 3 kimlik doğrulama sayfası ve 8 hesap sayfası (`hesabim.vue` üst rota giriş kartını gösterir). Şifre sıfırlamada `auth/user-not-found` da başarı sayılır; yönlendirme hedefi yalnız site içi yol olabilir.
- **Değerlendirme:** `nuxt typecheck` ve `eslint pages` temiz; tüm rotalar 200. Tarayıcıda emülatörle denendi: boş gönderimde ilk alana odak ve `aria-invalid`, giriş sonrası `redirect`, sipariş listesi/detayı, adresler, yorumlar, olmayan sipariş boş durumu çalıştı.
- **Sapma / not:** `hesabim/index.vue` `auth` middleware'i taşımıyor; yoksa `/hesabim` doğrudan `/giris`'e yönlenir ve üst sayfadaki giriş kartı hiç görünmezdi. Girişten hemen sonra profil store'a yerleşene kadar beklenmezse `auth` middleware'i yanlış yönlendiriyordu; sayfalar `isLoggedIn`'i bekliyor. Silme akışları, kayıt ve şifre sıfırlama elle denenmedi.

## 8. 21.12.2026 — Claude Code (Opus 5.5) — Store'lar, composable'lar, organism'ler, layout'lar
- **İstem:** "PLAN.md §6'daki store/composable/middleware tasarımını uygula; ardından header, mega menü, ürün kartı, mini sepet, modallar ve 5 layout."
- **Çıktı:** 9 Pinia store, 11 composable, 4 middleware, 2 Firebase eklentisi, 25+ organism, 5 layout.
- **Değerlendirme:** Tip kontrolü ilk turda 9 hata verdi (route query tipleri, `$firebase` tipinin plugin içinde `unknown` gelmesi). Hepsi düzeltildi. Lint, `delete errors[field]` kullanımına `no-dynamic-delete` hatası verdi, `undefined` atamasına geçildi.
- **Elle düzeltme:** Form kuralları önce tek tek `export` edildi. `utils/` otomatik import edildiği için `email`, `cvv` gibi isimler global olacaktı. Kurallar tek bir `rules` nesnesinde toplandı.

## 9. 21.12.2026 — Claude Code (Opus 5.5) — Listeleme sayfasında yakalanan iki hata
- **Belirti 1:** "Oversize Tişört" sayfası 70 yerine 160 ürün gösteriyordu. **Neden:** URL'den gelen `{ type: undefined }` alanı, spread sırasında sayfanın sabit filtresini eziyordu. **Düzeltme:** `undefined` alanlar birleştirmeden önce atılıyor.
- **Belirti 2:** Tarayıcı konsolunda "Hydration mismatch" vardı. Sunucu boş durum ekranını, istemci ürünleri çiziyordu. **Neden:** Liste, `watch` ile ref'e kopyalanıyordu. SSR'de `watch` geri çağrıları veri geldikten sonra çalışmaz. **Düzeltme:** İlk sayfa `computed` ile türetiliyor, "daha fazla" sayfaları ayrı bir ref'te tutuluyor. Bu ders sonraki ajan istemlerine kural olarak eklendi.
- **Ders:** Yalnız tip kontrolüne güvenilmez. İki hata da sadece tarayıcıda ve sayı kontrol edilince görüldü.

## 10. 21.12.2026 — Claude Code (Opus 5.5) — Ödeme akışı (önce plan, sonra kod)
- **Plan:** (1) sepet → (2) `/odeme` üst rotası, middleware zinciri auth → cart-not-empty → checkout-step → (3) adres / kargo / kart adımları → (4) Firestore'a sipariş, sepet sıfırlama, onay sayfası. Kart numarası hiçbir yere gönderilmez, yalnız son 4 hane saklanır.
- **Tarayıcı testi sırasında bulunan hatalar:**
  1. Sayfa yenilenince misafir sepeti siliniyordu. İlk `onAuthStateChanged(null)` çağrısı `detachRemote()`'u tetikliyordu. Artık yalnız gerçek çıkışta temizleniyor.
  2. Emulator'e hiç bağlanılmıyordu. Nuxt, `.env`'deki `"true"` değerini boolean'a çeviriyor, kod ise string ile karşılaştırıyordu.
  3. Girişli kullanıcı `/odeme/adres`'i doğrudan açınca sepet Firestore'dan gelmeden middleware çalışıyor ve sepeti boş sanıyordu. Sepet store'una `ready` durumu eklendi.
  4. Seed script'i `kargoda` durumunda sipariş yazmaya çalışınca Firestore kuralı reddetti (`PERMISSION_DENIED`). Bu bir hata değil, kuralın doğru çalıştığının kanıtıydı. Seed kurala uyduruldu.
- **Sonuç:** Ürün → sepet → kupon → giriş → adres → kargo → ödeme → onay akışı tarayıcıda uçtan uca geçti.

## 11. 21.12.2026 — Claude Code (Opus 5.5) — Alt ajan raporundaki hataların doğrulanması
- Hesap ajanı mevcut koddaki şu sorunları raporladı. Hepsi kod okunarak doğrulandı ve düzeltildi:
  - `guest` middleware'i `//evil.com` biçiminde açık yönlendirmeye izin veriyordu. Ortak `safeRedirect` util'i yazıldı ve test edildi.
  - Girişten hemen sonra `ready=true` iken `user=null` kalabiliyordu.
  - Kayıt sırasında profil boş adla ezilebiliyordu.
  - Profil adı güncellemesi Firebase Auth'a yansımıyordu.
- Ajanın iki sayfaya kopyaladığı 4 sn zaman aşımlı bekleme kaldırıldı. Bekleme `useAuth` içine tek yerde taşındı.
- **Ders:** Paralel çalışan ajanlar aynı tarayıcı panelini paylaşınca birbirinin testini bozabiliyor. Tarayıcı testleri sıralı yapılmalı.

## 12. 21.12.2026 — Claude Code (Opus 5.5) — Build / generate doğrulaması
- `npm run build`: başarılı. Tek uyarı, Firebase SDK kaynaklı büyük chunk uyarısı.
- `npm run generate`: API'yi kendisi başlatıp bekliyor. 413 rota hatasız üretildi.
- `npx vitest run`: 59 test geçti. `nuxt typecheck` ve `eslint .` temiz.

## 13. 21.12.2026 — Claude Code (Opus 5.5) — Masaüstü görsel ince ayar (ölçerek karşılaştırma)
- **İstem:** "Masaüstü görsel ince ayarla devam et."
- **Yöntem:** Tarayıcı bölmesi dar olduğu için ekran görüntüleri küçük çıkıyordu. Hedef sitede ve bizde aynı öğelerin boyut, konum, yazı boyutu ve kenarlıkları 1366px genişlikte JS ile ölçüldü (`getBoundingClientRect` + `getComputedStyle`; hedef site shadow DOM kullandığı için ağaç elle gezildi). Sonra sayılar karşılaştırıldı.
- **Bulunan farklar ve sonuç (hedef → bizim, düzeltmeden sonra):**
  - Kenar boşluğu 16 → 24 (16 yapıldı). Kutular arası 10 → 12–40 (10 yapıldı).
  - Logo, kart sütunu genişliğinde bir kutu: 322×50 (aynı). Nav kutuları 123×50 (aynı). İkonlar 80×48 (aynı).
  - Bölüm başlığı kenarlıklı kutu, 64 px, 32 px yazı; yanında sütun genişliğinde "TÜMÜNÜ GÖR" kutusu (eklendi).
  - Kategori ızgarası 3 sütun, 433×541 kutu, görsele oturan başlık şeridi (5 sütundan 3'e indi).
  - Kart 322×509 → 322×510. İç boşluk 10, ad 14,6 px, fiyat 19 px, sepet butonu 44×44.
  - Listeleme başlık barı 54 px; FİLTRE butonu sütun genişliğinde.
  - Ürün detay: breadcrumb yok, favori başlık barında, ad/fiyat ve satın alma ayrı panellerde, renk seçimi yazılı kutu, görsel ekrana sığıyor.
  - Footer kutulu; hızlı erişim kutuları ve üstünde yeşil takip paneli var.
- **Yan bulgular:**
  - Tablette ikonlar logonun yanına yığılıyordu: `nav + icons` margin kuralı nav gizliyken de geçerliydi.
  - Kategori görsellerine basılı yazı, başlık şeridini tekrarlıyordu; üreticiden kaldırıldı.
  - `displayCase` "Uyaniş" üretiyordu; kelime bazlı yerel ayara geçildi ve test eklendi.
  - Renk seçici değişince `ColorSwatch` atomu kullanılmaz kaldı ve silindi.

## 14. 21.12.2026 — Claude Code (Opus 5.5) — Canlı yayın hazırlığı (Firebase Hosting + Render)
- **İstem:** "Firebase'e nasıl çıkartabilirim?" Ardından: "B yolunu hazırla."
- **Karar:** Spark (ücretsiz) planda Cloud Functions yok. Site statik olarak Firebase Hosting'e, Express API Render'a gidiyor. Auth ve Firestore Firebase'de kalıyor.
- **Hazırlık sırasında bulunan hatalar:**
  1. **`nuxt build` SSR sayfalarını da statikleştiriyordu.** `crawlLinks: true`, SSG sayfalarındaki header/footer linklerini takip edip `/seri`, `/koleksiyon/...` gibi SSR sayfalarını da prerender ediyordu (811 kayıt). Build'de tarama kapatıldı, SSG rotaları açıkça listelendi. Şimdi 44 kayıt üretiliyor ve SSR sayfası yok. Üretim sunucusunda ürün ve sıralı liste sayfalarının sunucuda çizildiği doğrulandı.
  2. **`nuxt generate` 160 ürünün 144'ünü üretiyordu.** "Daha fazla ürün" bir link değil. Rotalar artık JSON verisinden üretiliyor: 447 rota, 160 ürün.
  3. **Parametreli doğrudan açılışta eski veri geliyordu.** Statik sitede `?sirala=` veya `?q=` ile açılan sayfa, derlemede gömülen filtresiz veriyi gösteriyordu. `payload.prerenderedAt` varsa veri tarayıcıda yeniden çekiliyor.
- **Doğrulama:** Firebase Hosting emulator'ü ile gerçek `firebase.json` kuralları denendi:
  - SSG/SSR sayfaları kendi HTML'iyle dönüyor.
  - `/hesabim/siparislerim/:id` ve `/siparis-onay/:id` tek sayfa kabuğuna yönleniyor.
  - Bilinmeyen adres 404 dönüyor.
  - Sıralama ve arama, doğrudan açılışta doğru sonuç veriyor.
- **Elle düzeltme:** Bir komut zincirinde ara adım başarısız olunca `render.yaml` hiç yazılmamış; commit sırasında fark edildi ve yeniden oluşturuldu.
- **Ders:** "Build başarılı" demek, render modlarının istendiği gibi çalıştığı anlamına gelmiyor; build çıktısındaki rota listesi de okunmalı.

## 15. 22.12.2026 — Claude Code (Opus 5.5) — Ürün fotoğraflarının yerleştirilmesi
- **İstem:** "collections klasörüne sitedeki kurgusal isimlerle aynı isimli tasarımlar koydum, onları yerlerine yerleştir."
- **Girdi:** Gemini ile üretilmiş 40 JPEG (1728×2304, toplam 88 MB). Dosya adlarında seri bilgisi yoktu.
- **Yöntem:** Görseller numaralı kontakt sayfalarında tek tek incelendi. Her biri bir seri ve ürün türüyle eşlendi; sonuç 10 seri × 4 tür, eksiksiz ve tekrarsız. Eşleme `server-api/scripts/import-photos.ts` içinde açıkça yazılı. Script görselleri 600 ve 1200 px WebP'ye çeviriyor (6,2 MB). Asıl dosyalar repoya girmiyor.
- **Veri:**
  - Ürünler seri+tür fotoğrafını kullanıyor.
  - Ürün rengi fotoğraftaki giysiye göre ayarlandı: ekru, gri melanj, lacivert, antrasit.
  - Kategori kutuları da fotoğraflara geçti.
- **Yakalanan hata:** İlk denemede renk sayısı değişince üreticinin rastgele sayı sırası kaydı ve 160 ürünün fiyat, puan ve satış sayıları da değişti. Eski rastgele çağrılar aynen korunarak düzeltildi; şimdi yalnız görsel, renk ve varyant alanları değişiyor, stoklar da aynı kalıyor. Bu, eski ve yeni JSON alan alan karşılaştırılarak doğrulandı.
- **Bilinen sınır:** Her seri+tür için tek tasarım var. Aynı serinin aynı türdeki farklı ürünleri aynı görseli paylaşıyor.

## 16. 22.12.2026 — Claude Code (Opus 5.5) — Yönetim (admin) paneli
- **İstem:** "Admin paneli yap, siparişleri oradan göreyim."
- **Tasarım kararı:** Yetki istemcide değil Firestore kurallarında. Admin, `admins/{uid}` belgesi olan kullanıcı; bu koleksiyona istemciden yazılamıyor. Admin bütün siparişleri okuyabiliyor ve yalnız `status`/`updatedAt` alanlarını izinli değerlere çevirebiliyor (`diff().affectedKeys().hasOnly(...)`).
- **Doğrulama:**
  - **Kural testleri:** `@firebase/rules-unit-testing` ile 9 kural testi yazıldı. Ardından okuma kuralı bilerek `signedIn()`'e gevşetildi; 2 test düştü, kural geri alınınca 9/9 geçti. Bu, testlerin kuralı gerçekten sınadığını gösteriyor.
  - **Tarayıcı:** Misafir giriş sayfasına yönlendiriliyor. Normal kullanıcı "yetkin yok" uyarısıyla hesabına dönüyor. Admin paneli görüyor ve durum değişikliği emulator'deki belgeye yazılıyor (REST ile kontrol edildi).
- **Yeniden kullanım:** Müşterinin sipariş detay görünümü `OOrderDetail` organism'ine çıkarıldı; müşteri ve admin sayfaları aynı bileşeni kullanıyor.
- **Yan bulgu:** `BaseSelect` kendisine verilen `aria-label`/`aria-describedby`'ı dış `<span>`'e yazıyordu. Adres formundaki hata bağlantısı da bu yüzden çalışmıyordu. `inheritAttrs: false` ile özniteliklerin `<select>`'e iletilmesi sağlandı.
- **Bilinen sınır:** Fotoğraflardan önce verilmiş siparişler eski SVG görsel adreslerini saklıyor; o siparişlerde ürün görseli yer tutucu görünüyor.
