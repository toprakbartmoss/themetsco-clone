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

## 3. 21.12.2026 — Claude Code alt ajanı (Sonnet) — Örnek veri üreticisi ve Express API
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
