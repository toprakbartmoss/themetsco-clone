<script setup lang="ts">
const props = defineProps<{ count: number }>()
const text = computed(() => (props.count > 99 ? '99+' : String(props.count)))
</script>

<template>
  <span v-if="count > 0" class="count" :aria-label="`${count} ürün`">{{ text }}</span>
</template>

<style scoped>
.count {
  display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px; padding: 0 4px;
  background: var(--c-accent); color: var(--c-on-accent); border-radius: 0;
  font-size: 10px; font-weight: 700; line-height: 1;
}
</style>
