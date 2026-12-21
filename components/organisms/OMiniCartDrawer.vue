<script setup lang="ts">
const ui = useUiStore()
const cart = useCartStore()

const open = computed({
  get: () => ui.activeDrawer === 'mini-cart',
  set: (v: boolean) => (v ? ui.openDrawer('mini-cart') : ui.closeDrawer()),
})
const progress = computed(() => Math.min(100, ((FREE_SHIPPING_THRESHOLD - cart.remainingForFreeShipping) / FREE_SHIPPING_THRESHOLD) * 100))
</script>

<template>
  <DrawerShell v-model="open" :title="`SEPETİM (${cart.count})`">
    <EmptyState v-if="cart.isEmpty" icon="cart" title="SEPETİNİZ ŞİMDİLİK BOŞ" description="Bir sonraki favorini keşfet.">
      <BaseButton to="/koleksiyon/tum-urunler" @click="ui.closeDrawer()">ALIŞVERİŞE DEVAM ET</BaseButton>
    </EmptyState>

    <template v-else>
      <div class="mc__ship">
        <p v-if="cart.remainingForFreeShipping > 0">
          Ücretsiz kargo için <strong>{{ formatPrice(cart.remainingForFreeShipping) }}</strong> daha ekle.
        </p>
        <p v-else><BaseIcon name="truck" :size="16" /> Kargo bedava!</p>
        <div class="mc__bar"><span :style="{ width: `${progress}%` }" /></div>
      </div>
      <ul class="mc__list">
        <li v-for="item in cart.items" :key="item.key">
          <CartLine :item="item" compact @update:quantity="q => cart.setQuantity(item.key, q)" @remove="cart.removeItem(item.key)" />
        </li>
      </ul>
    </template>

    <template v-if="!cart.isEmpty" #footer>
      <div class="mc__total">
        <span>ARA TOPLAM</span>
        <strong>{{ formatPrice(cart.subtotal) }}</strong>
      </div>
      <div class="mc__actions">
        <BaseButton variant="secondary" to="/sepet" block @click="ui.closeDrawer()">SEPETE GİT</BaseButton>
        <BaseButton to="/odeme/adres" block @click="ui.closeDrawer()">ÖDEMEYE GEÇ</BaseButton>
      </div>
    </template>
  </DrawerShell>
</template>

<style scoped>
.mc__ship { padding: 12px; margin-bottom: 12px; border: 1px solid var(--c-border); background: var(--c-surface-2); font-size: var(--fs-sm); }
.mc__ship p { display: flex; align-items: center; gap: 6px; }
.mc__ship strong { color: var(--c-accent); }
.mc__bar { height: 4px; margin-top: 8px; background: var(--c-border); }
.mc__bar span { display: block; height: 100%; background: var(--c-accent); transition: width 0.3s var(--ease); }
.mc__list { display: flex; flex-direction: column; gap: 8px; }
.mc__total { display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 12px; }
.mc__total strong { color: var(--c-accent); font-size: var(--fs-lg); }
.mc__actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
</style>
