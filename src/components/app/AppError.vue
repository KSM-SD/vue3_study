<script setup>
defineProps({
  message: {
    type: String,
  },
});
</script>

<template>
  <div class="text-center text-danger py-4">
    {{ message }}
  </div>
</template>

<style scoped lang="scss"></style>
