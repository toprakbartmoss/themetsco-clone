<script setup lang="ts">
withDefaults(defineProps<{ shown?: boolean; loading?: boolean; label?: string }>(), { shown: true, loading: false, label: 'DAHA FAZLA ÜRÜN' })
const emit = defineEmits<{ load: [] }>()
</script>

<template>
  <div v-if="shown" class="more">
    <BaseButton variant="outline" size="lg" :loading="loading" @click="emit('load')">{{ label }}</BaseButton>
  </div>
</template>

<style scoped>
.more { display: flex; justify-content: center; padding: 24px 0; }
</style>
