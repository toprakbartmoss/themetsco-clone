<script setup lang="ts">
const links = [
  { label: 'Biz Kimiz', to: '/bilgi/biz-kimiz' },
  { label: 'Sıkça Sorulan Sorular', to: '/bilgi/sss' },
  { label: 'Beden Rehberi', to: '/bilgi/beden-rehberi' },
  { label: 'Teslimat ve Sipariş Takibi', to: '/bilgi/teslimat-ve-siparis-takibi' },
  { label: 'Ödeme ve Güvenli Alışveriş', to: '/bilgi/odeme-ve-guvenli-alisveris' },
  { label: 'Sipariş Üzerine Üretim', to: '/bilgi/siparis-uzerine-uretim' },
  { label: 'Kuponlar', to: '/bilgi/kuponlar' },
  { label: 'Ürün Bakımı', to: '/bilgi/urun-bakimi' },
  { label: 'Mesafeli Satış Sözleşmesi', to: '/bilgi/mesafeli-satis-sozlesmesi' },
  { label: 'Ön Bilgilendirme Formu', to: '/bilgi/on-bilgilendirme-formu' },
  { label: 'İptal ve İade', to: '/bilgi/iptal-ve-iade' },
  { label: 'Teslimat Koşulları', to: '/bilgi/teslimat-kosullari' },
  { label: 'Kişiselleştirilmiş Üretim', to: '/bilgi/kisisellestirilmis-uretim' },
  { label: 'KVKK Aydınlatma Metni', to: '/bilgi/kvkk' },
  { label: 'Gizlilik ve Güvenlik', to: '/bilgi/gizlilik-ve-guvenlik' },
  { label: 'Çerez Politikası', to: '/bilgi/cerez-politikasi' },
  { label: 'Kullanım Şartları', to: '/bilgi/kullanim-sartlari' },
  { label: 'Rehber', to: '/rehber' },
  { label: 'İletişim', to: '/iletisim' },
]
</script>

<template>
  <div class="info-layout">
    <TheHeader />
    <div class="info container">
      <aside class="info__side">
        <AccordionItem title="YARDIM VE YASAL BİLGİLER" class="info__acc">
          <nav aria-label="Yardım ve yasal">
            <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="info__link">{{ l.label }}</NuxtLink>
          </nav>
        </AccordionItem>
        <nav class="info__nav" aria-label="Yardım ve yasal">
          <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="info__link">{{ l.label }}</NuxtLink>
        </nav>
      </aside>
      <main id="main" class="info__main"><slot /></main>
    </div>
    <TheFooter />
    <ClientOnly>
      <OMobileMenu />
      <OMiniCartDrawer />
      <OSearchOverlay />
      <OToastContainer />
    </ClientOnly>
  </div>
</template>

<style scoped>
.info-layout { display: flex; flex-direction: column; min-height: 100vh; }
.info { display: grid; gap: 16px; padding-top: 16px; flex: 1; align-content: start; }
.info__main { min-width: 0; }
.info__nav { display: none; }
.info__link { display: block; padding: 9px 12px; font-size: var(--fs-sm); color: var(--c-text-muted); border-left: 2px solid transparent; }
.info__link:hover { color: var(--c-text); }
.info__link.router-link-active { color: var(--c-accent); border-left-color: var(--c-accent); background: var(--c-surface-2); }
@media (min-width: 1200px) {
  .info { grid-template-columns: 280px minmax(0, 1fr); align-items: start; }
  .info__side { position: sticky; top: calc(var(--header-h) + 16px); padding: 8px; background: var(--c-surface-1); border: 1px solid var(--c-border); }
  .info__acc { display: none; }
  .info__nav { display: block; }
}
</style>
