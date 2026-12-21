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
