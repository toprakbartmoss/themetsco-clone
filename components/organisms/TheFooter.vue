<script setup lang="ts">
const groups = [
  {
    title: 'ALIŞVERİŞ',
    links: [
      { label: 'Biz Kimiz', to: '/bilgi/biz-kimiz' },
      { label: 'Sıkça Sorulan Sorular', to: '/bilgi/sss' },
      { label: 'Beden Rehberi', to: '/bilgi/beden-rehberi' },
      { label: 'Teslimat ve Sipariş Takibi', to: '/bilgi/teslimat-ve-siparis-takibi' },
      { label: 'Ödeme ve Güvenli Alışveriş', to: '/bilgi/odeme-ve-guvenli-alisveris' },
      { label: 'Sipariş Üzerine Üretim', to: '/bilgi/siparis-uzerine-uretim' },
    ],
  },
  {
    title: 'BİLGİ',
    links: [
      { label: 'Kuponlar', to: '/bilgi/kuponlar' },
      { label: 'Ürün Bakımı', to: '/bilgi/urun-bakimi' },
      { label: 'Kişiselleştirilmiş Üretim', to: '/bilgi/kisisellestirilmis-uretim' },
      { label: 'Rehber', to: '/rehber' },
      { label: 'Kampanyalar', to: '/kampanyalar' },
      { label: 'İletişim', to: '/iletisim' },
    ],
  },
  {
    title: 'YASAL',
    links: [
      { label: 'Mesafeli Satış Sözleşmesi', to: '/bilgi/mesafeli-satis-sozlesmesi' },
      { label: 'Ön Bilgilendirme Formu', to: '/bilgi/on-bilgilendirme-formu' },
      { label: 'İptal ve İade', to: '/bilgi/iptal-ve-iade' },
      { label: 'Teslimat Koşulları', to: '/bilgi/teslimat-kosullari' },
      { label: 'KVKK Aydınlatma Metni', to: '/bilgi/kvkk' },
      { label: 'Gizlilik ve Güvenlik', to: '/bilgi/gizlilik-ve-guvenlik' },
      { label: 'Çerez Politikası', to: '/bilgi/cerez-politikasi' },
      { label: 'Kullanım Şartları', to: '/bilgi/kullanim-sartlari' },
    ],
  },
]
const quick = [
  { label: 'KATEGORİLER', to: '/koleksiyon/tum-urunler' },
  { label: 'KOLEKSİYONLAR', to: '/seri' },
  { label: 'İSTEK LİSTEM', to: '/hesabim/istek-listem' },
  { label: 'HESABIM', to: '/hesabim' },
  { label: 'YARDIM', to: '/bilgi/sss' },
  { label: 'İLETİŞİM', to: '/iletisim' },
  { label: 'YASAL BİLGİLER', to: '/bilgi/kullanim-sartlari' },
]
const year = new Date().getFullYear()
</script>

<template>
  <div class="foot-wrap container">
    <section class="follow" aria-label="Bizi takip et">
      <div>
        <p class="follow__title">YENİ SERİLERİ İLK SEN GÖR</p>
        <p class="follow__text">Yeni baskılar, sınırlı seriler ve kupon kodları önce Instagram'da paylaşılıyor.</p>
      </div>
      <a href="https://instagram.com" target="_blank" rel="noopener" class="follow__btn">
        <BaseIcon name="instagram" :size="20" /> TAKİP ET
      </a>
    </section>

    <footer class="footer">
      <nav class="footer__quick" aria-label="Hızlı erişim">
        <NuxtLink v-for="l in quick" :key="l.label" :to="l.to" class="footer__box">{{ l.label }}</NuxtLink>
      </nav>

      <div class="footer__brand">
        <BaseLogo />
        <p class="footer__slogan">SİPARİŞE ÖZEL BASKI. SOKAK KÜLTÜRÜ.</p>
        <p class="footer__tagline">Her parça sipariş verildiğinde üretilir ve 5–7 iş gününde kargoya verilir.</p>
        <div class="footer__social">
          <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><BaseIcon name="instagram" /></a>
          <a href="https://wa.me/905000000000" target="_blank" rel="noopener" aria-label="WhatsApp"><BaseIcon name="whatsapp" /></a>
        </div>
      </div>

      <div class="footer__groups">
        <nav v-for="g in groups" :key="g.title" class="footer__group" :aria-label="g.title">
          <p class="footer__title">{{ g.title }}</p>
          <ul>
            <li v-for="l in g.links" :key="l.to"><NuxtLink :to="l.to" class="footer__link">{{ l.label }}</NuxtLink></li>
          </ul>
        </nav>
      </div>

      <div class="footer__bottom">
        <span>© {{ year }} THEMETSCO klonu — eğitim amaçlı proje, ticari değildir.</span>
        <span class="footer__pay"><BaseIcon name="shield" :size="16" /> 256-bit SSL · Kartla güvenli ödeme</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.foot-wrap { display: flex; flex-direction: column; gap: var(--gap); margin-top: var(--gap); padding-bottom: var(--gap); }

.follow {
  display: flex; flex-direction: column; gap: 16px; padding: 24px 20px;
  background: var(--c-accent); color: var(--c-on-accent);
}
.follow__title { font-size: var(--fs-xl); font-weight: 700; line-height: 1.1; }
.follow__text { margin-top: 6px; font-size: var(--fs-sm); }
.follow__btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px; align-self: flex-start;
  min-height: 48px; padding: 0 24px; background: var(--c-on-accent); color: var(--c-accent);
  font-size: var(--fs-sm); font-weight: 700; letter-spacing: var(--ls-caps);
}
.follow__btn:hover { background: var(--c-surface-2); }

.footer { display: flex; flex-direction: column; gap: 24px; padding: 10px 16px 20px; background: var(--c-surface-1); border: 1px solid var(--c-border); }
.footer__quick { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--gap); }
.footer__box {
  display: flex; align-items: center; justify-content: center; min-height: 44px; padding: 6px 10px; text-align: center;
  background: var(--c-surface-2); border: 1px solid var(--c-border);
  font-size: var(--fs-sm); font-weight: 700; letter-spacing: var(--ls-caps);
}
.footer__box:hover, .footer__box.router-link-active { border-color: var(--c-accent); color: var(--c-accent); }

.footer__brand { display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; }
.footer__slogan { font-size: var(--fs-md); font-weight: 600; letter-spacing: var(--ls-caps); }
.footer__tagline { max-width: 420px; font-size: var(--fs-sm); color: var(--c-text-muted); }
.footer__social { display: flex; gap: var(--gap); }
.footer__social a { display: grid; place-items: center; width: 44px; height: 44px; background: var(--c-surface-2); border: 1px solid var(--c-border); }
.footer__social a:hover { border-color: var(--c-accent); color: var(--c-accent); }

.footer__groups { display: grid; gap: 20px; padding-top: 20px; border-top: 1px solid var(--c-border); }
.footer__title { font-weight: 700; font-size: var(--fs-xs); letter-spacing: var(--ls-caps); color: var(--c-text-dim); margin-bottom: 8px; }
.footer__link { display: inline-block; padding: 3px 0; font-size: var(--fs-sm); color: var(--c-text-muted); }
.footer__link:hover { color: var(--c-accent); }
.footer__bottom {
  display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px;
  padding-top: 16px; border-top: 1px solid var(--c-border); font-size: var(--fs-xs); color: var(--c-text-dim);
}
.footer__pay { display: inline-flex; align-items: center; gap: 6px; }

@media (min-width: 768px) {
  .follow { flex-direction: row; align-items: center; justify-content: space-between; gap: 40px; padding: 32px 42px; }
  .follow__title { font-size: var(--fs-2xl); }
  .follow__btn { align-self: auto; }
  .footer { padding: 10px 42px 24px; }
  .footer__quick { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .footer__groups { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 1200px) {
  .footer__quick { grid-template-columns: repeat(7, minmax(0, 1fr)); }
}
</style>
