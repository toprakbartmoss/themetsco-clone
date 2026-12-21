<script setup lang="ts">
definePageMeta({ layout: 'info' })
usePageSeo(() => ({ title: 'İletişim', description: 'Bize WhatsApp veya e-posta ile ulaşabilirsin.' }))

// Tamamen kurgusal bilgiler (eğitim projesi)
const seller = [
  { label: 'Ünvan', value: 'THEMETSCO Klon Eğitim Projesi' },
  { label: 'Adres', value: 'Örnek Mah. Eğitim Sk. No:1, Muğla' },
  { label: 'Vergi no', value: '0000000000' },
]
</script>

<template>
  <section class="contact">
    <PageTitleBar title="İletişim" />
    <div class="cards">
      <article class="card panel">
        <h2 class="card__title"><SectionMarker />WhatsApp</h2>
        <p class="card__text">Sipariş ve ürün sorularını yazabilirsin.</p>
        <BaseButton to="https://wa.me/905000000000" block>WHATSAPP'TAN YAZ</BaseButton>
      </article>
      <article class="card panel">
        <h2 class="card__title"><SectionMarker />E-posta</h2>
        <p class="card__text">Destek ekibimize yazabilirsin.</p>
        <a class="card__link" href="mailto:destek@ornek-themetsco.test">destek@ornek-themetsco.test</a>
      </article>
      <article class="card panel">
        <h2 class="card__title"><SectionMarker />Çalışma saatleri</h2>
        <p class="card__text">Hafta içi 09:00 – 18:00<br>Cumartesi 10:00 – 16:00<br>Pazar kapalı</p>
      </article>
    </div>
    <section class="panel seller" aria-labelledby="seller-title">
      <h2 id="seller-title" class="card__title"><SectionMarker />Satıcı bilgileri</h2>
      <dl class="seller__list">
        <div v-for="s in seller" :key="s.label" class="seller__row">
          <dt>{{ s.label }}</dt>
          <dd>{{ s.value }}</dd>
        </div>
      </dl>
      <p class="seller__note">Bu bilgiler eğitim projesi için kurgusaldır.</p>
    </section>
  </section>
</template>

<style scoped>
.contact { display: flex; flex-direction: column; gap: 12px; }
.cards { display: grid; gap: 12px; }
.card { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; padding: 20px 16px; }
.card__title { display: flex; align-items: center; gap: 10px; font-size: var(--fs-md); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.card__text { font-size: var(--fs-sm); color: var(--c-text-muted); line-height: 1.7; }
.card__link { color: var(--c-accent); font-weight: 600; word-break: break-all; }
.card__link:hover { text-decoration: underline; }
.seller { display: flex; flex-direction: column; gap: 14px; padding: 20px 16px; }
.seller__list { display: grid; gap: 0; }
.seller__row { display: grid; gap: 4px; padding: 12px 0; border-bottom: 1px solid var(--c-border); font-size: var(--fs-sm); }
.seller__row dt { font-size: var(--fs-xs); font-weight: 600; text-transform: uppercase; letter-spacing: var(--ls-caps); color: var(--c-text-muted); }
.seller__note { font-size: var(--fs-xs); color: var(--c-text-dim); }
@media (min-width: 768px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
  .seller__row { grid-template-columns: 160px 1fr; }
}
</style>
