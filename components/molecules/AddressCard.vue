<script setup lang="ts">
import type { Address } from '~/types'

withDefaults(defineProps<{ address: Address; selectable?: boolean; selected?: boolean; deletable?: boolean }>(), { selectable: false, selected: false, deletable: true })
const emit = defineEmits<{ edit: []; delete: []; select: [] }>()
</script>

<template>
  <article class="addr" :class="{ 'addr--selected': selected }">
    <header class="addr__head">
      <h3 class="addr__title">{{ address.title }}</h3>
      <BaseBadge v-if="address.isDefault" variant="accent">Varsayılan</BaseBadge>
    </header>
    <p class="addr__name">{{ address.fullName }} · {{ address.phone }}</p>
    <p class="addr__line">{{ address.line }}, {{ address.district }} / {{ address.city }} {{ address.postalCode }}</p>
    <footer class="addr__actions">
      <BaseButton v-if="selectable" size="sm" :variant="selected ? 'primary' : 'outline'" :aria-pressed="selected" @click="emit('select')">
        {{ selected ? 'Seçili' : 'Bu adresi seç' }}
      </BaseButton>
      <BaseButton size="sm" variant="ghost" @click="emit('edit')"><template #icon><BaseIcon name="edit" :size="14" /></template>Düzenle</BaseButton>
      <BaseButton v-if="deletable" size="sm" variant="ghost" @click="emit('delete')"><template #icon><BaseIcon name="trash" :size="14" /></template>Sil</BaseButton>
    </footer>
  </article>
</template>

<style scoped>
.addr { display: flex; flex-direction: column; gap: 8px; padding: 16px; background: var(--c-surface-1); border: 1px solid var(--c-border); }
.addr--selected { border-color: var(--c-accent); }
.addr__head { display: flex; align-items: center; gap: 10px; }
.addr__title { font-size: var(--fs-sm); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.addr__name { font-size: var(--fs-sm); font-weight: 600; }
.addr__line { font-size: var(--fs-sm); color: var(--c-text-muted); line-height: 1.5; }
.addr__actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px; }
</style>
