<script setup>
// const vFocus = {
//   mounted: e => {
//     e.focus();
//   },
// };
defineProps({
  title: {
    type: String,
    default: '',
  },
  content: {
    type: String,
    default: '',
  },
});

defineEmits(['update:title', 'update:content', 'submit']);
</script>

<template>
  <form @submit="$emit('submit', $event)">
    <div class="mb-3">
      <label v-focus v-color="'blue'" for="title" class="form-label"
        >제목</label
      >
      <input
        :value="title"
        @input="$emit('update:title', $event.target.value)"
        v-color="'blue'"
        type="text"
        class="form-control"
        id="title"
      />
    </div>
    <div class="mb-3">
      <label for="content" class="form-label">내용</label>
      <textarea
        :value="content"
        @input="$emit('update:content', $event.target.value)"
        class="form-control"
        id="content"
        rows="3"
      ></textarea>
    </div>
    <div class="d-flex gap-2 mt-4">
      <slot name="actions"> </slot>
    </div>
  </form>
</template>

<style scoped lang="scss"></style>
