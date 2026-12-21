<script setup lang="ts">
import type { CartItem } from '~/types'

const props = withDefaults(defineProps<{ item: CartItem; compact?: boolean }>(), { compact: false })
const emit = defineEmits<{ 'update:quantity': [quantity: number]; remove: [] }>()

const quantity = computed({
  get: () => props.item.quantity,
  set: (v: number) => emit('update:quantity', v),
})
</script>

<template>
  <article class="line" :class="{ 'line--compact': compact }">
    <NuxtLink :to="`/urun/${item.slug}`" class="line__img"><BaseImage :src="item.image" :alt="item.name" ratio="4/5" /></NuxtLink>
    <div class="line__body">
      <NuxtLink :to="`/urun/${item.slug}`" class="line__name">{{ item.name }}</NuxtLink>
      <p class="line__meta">Beden: {{ item.size }} · Renk: {{ item.color }}</p>
      <div class="line__row">
        <QuantitySelector v-model="quantity" />
        <div class="line__price">
          <PriceText v-if="item.oldPrice" :amount="item.oldPrice * item.quantity" variant="old" />
          <PriceText :amount="item.price * item.quantity" />
        </div>
      </div>
    </div>
    <button type="button" class="line__remove" :aria-label="`${item.name} ürününü sepetten kaldır`" @click="emit('remove')">
      <BaseIcon name="trash" :size="18" />
    </button>
  </article>
</template>

<style scoped>
.line { display: grid; grid-template-columns: 88px 1fr auto; gap: 14px; padding: 14px; background: var(--c-surface-1); border: 1px solid var(--c-border); }
.line--compact { grid-template-columns: 64px 1fr auto; gap: 10px; padding: 10px; }
.line__body { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.line__name { font-size: var(--fs-sm); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.line__name:hover { color: var(--c-accent); }
.line__meta { font-size: var(--fs-xs); color: var(--c-text-muted); text-transform: uppercase; letter-spacing: var(--ls-caps); }
.line__row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-top: auto; }
.line__price { display: flex; align-items: baseline; gap: 8px; }
.line__remove { align-self: start; display: grid; place-items: center; width: 36px; height: 36px; background: transparent; border: 0; border-radius: 0; color: var(--c-text-muted); }
.line__remove:hover { color: var(--c-danger); }
</style>
