# AGENTS.md — Yapay zeka ajanları için proje kuralları

Bu repo, **themetsco.com** ön yüzünün eğitim amaçlı bir klonudur. Ayrıntılı plan: `PLAN.md`.

## Teknoloji yığını
- Nuxt **3** (sürüm `3.21.x`; Nuxt 4'e yükseltme yapma), Vue 3, TypeScript strict, Pinia, Firebase modüler SDK (Auth + Firestore)
- Katalog verisi: `server-api/` içindeki Express + TypeScript sunucusu (port 3001), veri `server-api/data/*.json`
- Stil: saf CSS + `assets/css/tokens.css` değişkenleri, bileşenlerde `<style scoped>`. Tailwind/UI kütüphanesi ekleme.

## Komutlar
- `npm run api`: Express API (watch)
- `npm run dev`: Nuxt geliştirme sunucusu
- `npm run dev:all`: ikisi birlikte
- `npm run typecheck`, `npm run lint`, `npm test`: kod teslim edilmeden önce üçü de temiz olmalı

## Atomic Design kuralları
| Katman | Klasör | Kural |
|---|---|---|
| Atom | `components/atoms/` | Tek sorumluluk. Başka bileşen, store, composable veya API **kullanmaz**. |
| Molecule | `components/molecules/` | Atomları birleştirir. Yalnız props/emits. Store'a erişmez, API çağırmaz. |
| Organism | `components/organisms/` | Bağımsız arayüz bölümü. Store ve composable kullanabilir. |
| Template | `layouts/` | Yalnız yerleşim ve slot. Veri çekmez. |
| Page | `pages/` | Veriyi `useAsyncData`/`useFetch`/composable ile çeker, organism'leri birleştirir. |

Bağımlılık yönü yalnız yukarı doğrudur. ESLint `no-restricted-imports` ile denetlenir.

## İsimlendirme
- Bileşenler PascalCase. Atomlar `Base*` (ör. `BaseButton`) veya açıklayıcı tek ad (`PriceText`). Organism'ler `The*` (tekil yerleşim parçaları) ya da `O*`.
- `pathPrefix: false` olduğundan bileşen adları **benzersiz** olmalı.
- Composable: `useXxx.ts`, store: `stores/xxx.ts` içinde `useXxxStore`.
- URL'ler Türkçe ve hedef siteyle aynı kalıpta: `/koleksiyon/:slug`, `/urun/:slug`, `/bilgi/:slug`.
- Arayüz metinleri Türkçe. Kod tanımlayıcıları İngilizce, yorumlar Türkçe ve az.

## TypeScript kuralları
- Açık `any` yasak. `unknown` + daraltma kullan.
- Tipler yalnız `types/` altında tanımlanır, `~/types` üzerinden import edilir. Express de aynı tipleri kullanır.
- Props: `defineProps<{...}>()`, emits: `defineEmits<{...}>()`. Options API yasak.

## Tasarım
- Köşe yarıçapı her yerde 0. Tek font Space Grotesk. Vurgu rengi `var(--c-accent)` (#B4FF41).
- Sabit renk değeri yazma, token kullan.
- Kırılımlar: mobil < 768px, tablet 768–1199px, masaüstü ≥ 1200px.

## Yapılmaması gerekenler
- Hedef sitenin logosunu, ürün fotoğraflarını veya metinlerini kopyalama. Gerçek anime/film marka adlarını ürün verisine koyma.
- Hedef sitenin API'lerine istek atma (scraping yasak).
- `.env` içeriğini, API anahtarlarını veya kişisel verileri koda ya da sohbete koyma.
- `json-server` vb. hazır sahte API araçları kullanma.
- Çalıştırıp doğrulamadan "bitti" deme. Var olmayan paket veya API uydurma.
- Tek seferde devasa commit atma. Commit mesajları Türkçe, `tür(kapsam): açıklama` biçiminde.

## Günlükler
- Önemli her ajan görevi `AI-LOG.md`'ye eklenir: araç, istem özeti, sonucun değerlendirmesi, elle yapılan düzeltmeler.
- `NOTDEFTERI.md` serbest not defteridir; ajanlar görev aralarında isterse yazabilir.
