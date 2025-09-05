<script setup>
defineProps({
  items: {
    type: Array,
    default: () => [],
  },
});

defineEmits(['item-click']);
</script>

<template>
  <div class="app-grid">
    <div
      v-for="(item, index) in items"
      :key="item.id || index"
      class="grid-item"
      @click="$emit('item-click', item)"
    >
      <slot :item="item" :index="index">
        {{ item }}
      </slot>
    </div>
  </div>
</template>

<style scoped lang="scss">
.app-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;

  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
}

.grid-item {
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
}
</style>
