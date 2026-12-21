<script setup lang="ts">
type MegaKey = 'kategoriler' | 'koleksiyonlar'

const ui = useUiStore()
const cart = useCartStore()
const route = useRoute()
const openMega = ref<MegaKey | null>(null)

const WHATSAPP_URL = 'https://wa.me/905000000000'

function toggleMega(key: MegaKey) {
  openMega.value = openMega.value === key ? null : key
}

watch(() => route.fullPath, () => {
  openMega.value = null
})
</script>

<template>
  <header class="header" @keydown.esc="openMega = null">
    <div class="header__bar container">
      <button class="header__burger" type="button" aria-label="Menüyü aç" @click="ui.openDrawer('mobile-menu')">
        <BaseIcon name="menu" :size="22" />
      </button>

      <div class="header__logo"><BaseLogo /></div>

      <nav class="header__nav" aria-label="Ana menü">
        <NavBox label="YENİ GELENLER" to="/yeni-gelenler" :active="route.path === '/yeni-gelenler'" />
        <NavBox label="KATEGORİLER" :active="openMega === 'kategoriler'" @click="toggleMega('kategoriler')" />
        <NavBox label="KOLEKSİYONLAR" :active="openMega === 'koleksiyonlar'" @click="toggleMega('koleksiyonlar')" />
        <NavBox label="İSTEK LİSTEM" to="/hesabim/istek-listem" :active="route.path === '/hesabim/istek-listem'" />
        <NavBox label="YARDIM" to="/bilgi/sss" :active="route.path.startsWith('/bilgi')" />
      </nav>

      <div class="header__icons">
        <button class="header__icon" type="button" aria-label="Ara" @click="ui.setSearch(true)">
          <BaseIcon name="search" />
        </button>
        <a class="header__icon header__icon--wa" :href="WHATSAPP_URL" target="_blank" rel="noopener" aria-label="WhatsApp ile yazın">
          <BaseIcon name="whatsapp" />
        </a>
        <button class="header__icon" type="button" aria-label="Sepetim" @click="ui.openDrawer('mini-cart')">
          <BaseIcon name="cart" />
          <!-- sepet localStorage'dan istemcide okunur; hidrasyon uyuşmazlığı olmasın -->
          <ClientOnly><CountBubble class="header__count" :count="cart.count" /></ClientOnly>
        </button>
        <NuxtLink class="header__icon" to="/hesabim" aria-label="Hesabım" active-class="header__icon--active">
          <BaseIcon name="user" />
        </NuxtLink>
      </div>
    </div>

    <OMegaMenu v-if="openMega" :section="openMega" @close="openMega = null" />
  </header>
</template>

<style scoped>
.header {
  position: sticky; top: 0; z-index: var(--z-header);
  background: var(--c-bg);
}
.header__bar {
  display: flex; align-items: center; gap: var(--gap);
  height: var(--header-h); padding-block: 10px;
}
.header__logo { display: flex; align-items: center; height: 100%; flex-shrink: 0; }
.header__nav { display: none; flex: 1; gap: var(--gap); height: 100%; }
.header__nav > * { flex: 1; justify-content: center; height: 100%; }
.header__icons { display: flex; align-items: center; margin-left: auto; height: 100%; }
.header__nav + .header__icons { margin-left: 0; }
.header__icon {
  position: relative; display: grid; place-items: center;
  width: 44px; height: 48px; background: none; border: 0; color: var(--c-text);
  transition: color 0.15s var(--ease);
}
.header__icon:hover, .header__icon--active { color: var(--c-accent); }
.header__icon--wa { display: none; }
.header__count { position: absolute; top: 6px; right: 4px; }
.header__burger {
  display: grid; place-items: center; width: 44px; height: 100%;
  background: var(--c-surface-1); border: 1px solid var(--c-border); color: var(--c-text);
}

@media (min-width: 768px) {
  .header__icon--wa { display: grid; }
}
@media (min-width: 1200px) {
  .header__burger { display: none; }
  /* hedef sitede logo kutusu bir ürün kartı sütunu genişliğinde */
  .header__logo {
    width: calc((100% - 3 * var(--gap)) / 4); justify-content: center;
    background: var(--c-surface-1); border: 1px solid var(--c-border);
  }
  .header__nav { display: flex; }
  .header__icon { width: 80px; }
  .header__count { right: 22px; }
}
</style>
