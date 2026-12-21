<script setup lang="ts">
withDefaults(defineProps<{ placeholder?: string; id?: string }>(), { placeholder: 'Ürün, seri veya kategori ara', id: undefined })

const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ submit: [value: string]; clear: [] }>()

function clear() {
  model.value = ''
  emit('clear')
}
</script>

<template>
  <form class="search" role="search" @submit.prevent="emit('submit', model.trim())">
    <BaseIcon name="search" :size="18" class="search__icon" />
    <BaseInput :id="id" v-model="model" class="search__input" type="search" :placeholder="placeholder" autocomplete="off" aria-label="Ara" />
    <button v-if="model" type="button" class="search__clear" aria-label="Aramayı temizle" @click="clear">
      <BaseIcon name="close" :size="16" />
    </button>
  </form>
</template>

<style scoped>
.search { position: relative; display: flex; align-items: center; width: 100%; }
.search__icon { position: absolute; left: 14px; color: var(--c-text-muted); pointer-events: none; }
.search__input :deep(input), .search__input { padding-left: 42px; padding-right: 42px; }
.search__clear {
  position: absolute; right: 4px; display: grid; place-items: center; width: 36px; height: 36px;
  background: transparent; border: 0; border-radius: 0; color: var(--c-text-muted);
}
.search__clear:hover { color: var(--c-accent); }
</style>
