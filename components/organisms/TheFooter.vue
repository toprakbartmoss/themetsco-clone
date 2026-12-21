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
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer__inner container">
      <div class="footer__brand">
        <BaseLogo />
        <p class="footer__tagline">Siparişe özel basılan oversize tişört, hoodie ve eşofmanlar. Her parça sipariş verildiğinde üretilir.</p>
        <div class="footer__social">
          <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><BaseIcon name="instagram" /></a>
          <a href="https://wa.me/905000000000" target="_blank" rel="noopener" aria-label="WhatsApp"><BaseIcon name="whatsapp" /></a>
        </div>
      </div>

      <nav v-for="g in groups" :key="g.title" class="footer__group" :aria-label="g.title">
        <p class="footer__title"><SectionMarker /> {{ g.title }}</p>
        <ul>
          <li v-for="l in g.links" :key="l.to"><NuxtLink :to="l.to" class="footer__link">{{ l.label }}</NuxtLink></li>
        </ul>
      </nav>
    </div>
    <div class="footer__bottom container">
      <span>© {{ year }} THEMETSCO klonu — eğitim amaçlı proje, ticari değildir.</span>
      <span class="footer__pay"><BaseIcon name="shield" :size="16" /> 256-bit SSL · Kartla güvenli ödeme</span>
    </div>
  </footer>
</template>

<style scoped>
.footer { margin-top: 64px; background: var(--c-surface-3); border-top: 1px solid var(--c-border); }
.footer__inner { display: grid; gap: 32px; padding-block: 40px; }
.footer__tagline { margin-top: 14px; color: var(--c-text-muted); font-size: var(--fs-sm); max-width: 320px; }
.footer__social { display: flex; gap: 8px; margin-top: 18px; }
.footer__social a { display: grid; place-items: center; width: 40px; height: 40px; border: 1px solid var(--c-border); }
.footer__social a:hover { border-color: var(--c-accent); color: var(--c-accent); }
.footer__title { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: var(--fs-sm); letter-spacing: var(--ls-caps); margin-bottom: 14px; }
.footer__link { display: inline-block; padding: 4px 0; font-size: var(--fs-sm); color: var(--c-text-muted); }
.footer__link:hover { color: var(--c-accent); }
.footer__bottom {
  display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px;
  padding-block: 18px; border-top: 1px solid var(--c-border); font-size: var(--fs-xs); color: var(--c-text-dim);
}
.footer__pay { display: inline-flex; align-items: center; gap: 6px; }

@media (min-width: 768px) {
  .footer__inner { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1200px) {
  .footer__inner { grid-template-columns: 1.4fr 1fr 1fr 1fr; }
}
</style>
