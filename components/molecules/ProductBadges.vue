<script setup lang="ts">
withDefaults(defineProps<{ isNew?: boolean; discountPercent?: number }>(), { isNew: false, discountPercent: 0 })
</script>

<template>
  <div v-if="isNew || discountPercent > 0" class="badges">
    <BaseBadge v-if="isNew" variant="new">YENİ</BaseBadge>
    <BaseBadge v-if="discountPercent > 0" variant="discount">-{{ discountPercent }}%</BaseBadge>
  </div>
</template>

<style scoped>
.badges { display: inline-flex; flex-direction: column; align-items: flex-start; gap: 4px; }
</style>
