<script setup lang="ts">
const ui = useUiStore()
const catalog = useCatalogStore()
const auth = useAuthStore()

const open = computed({
  get: () => ui.activeDrawer === 'mobile-menu',
  set: (v: boolean) => (v ? ui.openDrawer('mobile-menu') : ui.closeDrawer()),
})
const close = () => ui.closeDrawer()
</script>

<template>
  <DrawerShell v-model="open" side="left" width="340px" title="MENÜ">
    <nav class="mm" aria-label="Mobil menü">
      <NuxtLink to="/yeni-gelenler" class="mm__link mm__link--accent" @click="close">YENİ GELENLER</NuxtLink>

      <AccordionItem title="ÜRÜNLER" default-open>
        <NuxtLink to="/koleksiyon/tum-urunler" class="mm__link" @click="close">TÜM ÜRÜNLER</NuxtLink>
        <NuxtLink v-for="c in catalog.productTypes" :key="c.slug" :to="`/koleksiyon/${c.slug}`" class="mm__link" @click="close">{{ c.name }}</NuxtLink>
      </AccordionItem>
      <AccordionItem title="TEMALAR">
        <NuxtLink v-for="c in catalog.themes" :key="c.slug" :to="`/koleksiyon/${c.slug}`" class="mm__link" @click="close">{{ c.name }}</NuxtLink>
      </AccordionItem>
      <AccordionItem title="SERİLER">
        <NuxtLink v-for="s in catalog.series" :key="s.slug" :to="`/seri/${s.slug}`" class="mm__link" @click="close">{{ s.name }}</NuxtLink>
      </AccordionItem>

      <NuxtLink to="/kampanyalar" class="mm__link" @click="close">KAMPANYALAR</NuxtLink>
      <NuxtLink to="/hesabim/istek-listem" class="mm__link" @click="close">İSTEK LİSTEM</NuxtLink>
      <NuxtLink to="/hesabim" class="mm__link" @click="close">{{ auth.isLoggedIn ? 'HESABIM' : 'GİRİŞ YAP / ÜYE OL' }}</NuxtLink>
      <NuxtLink to="/bilgi/sss" class="mm__link" @click="close">YARDIM</NuxtLink>
      <NuxtLink to="/iletisim" class="mm__link" @click="close">İLETİŞİM</NuxtLink>
    </nav>
  </DrawerShell>
</template>

<style scoped>
.mm { display: flex; flex-direction: column; gap: 6px; }
.mm__link {
  display: block; padding: 12px 14px; font-size: var(--fs-sm); font-weight: 600; letter-spacing: var(--ls-caps);
  border: 1px solid var(--c-border); background: var(--c-surface-2);
}
.mm__link + .mm__link { margin-top: 0; }
.mm__link.router-link-active, .mm__link:hover { border-color: var(--c-accent); color: var(--c-accent); }
.mm__link--accent { background: var(--c-accent); color: var(--c-on-accent); border-color: var(--c-accent); }
</style>
