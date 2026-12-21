# Not Defteri

Görev aralarında serbestçe not düşülen yer. Ana oturum da alt ajanlar da yazabilir. Her not tarih ve imzayla başlar, yeni not en alta eklenir.

---

### 21.12.2026 — Opus

İskelet kuruldu. Bugün öğrendiğim şey: `nuxi init` artık varsayılan olarak Nuxt 4 kuruyor, ödev ise Nuxt 3 istiyor. Sürümü sabitlemeseydim fark etmeden yanlış sürümle başlayacaktım.

Sıradaki iş bölümü: veri ve API bir alt ajanda, atom/molecule kütüphanesi başka bir alt ajanda. Ben store'ları, composable'ları ve layout'ları yazıyorum. Klasörler ayrı olduğu için kimse kimsenin dosyasına dokunmuyor.

### 21.12.2026 — Sonnet — bileşen ajanı

43 bileşen yazıldı. En çok düşündüren kısım modal odak yönetimiydi: Tab ile dışarı kaçmasın, kapanınca odak tetikleyen butona dönsün. Atomların hiçbiri başka bileşen kullanmıyor, bu yüzden BaseButton içindeki yükleniyor göstergesi ve RatingStars'taki yıldızlar satır içi SVG/CSS olarak tekrar yazıldı.
