<script setup>
import { computed } from 'vue';
import dayjs from 'dayjs';

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
  },
  createdAt: {
    type: [String, Date, Number],
  },
});

defineEmits(['modal']);

// 날짜 포맷팅 computed
const formattedDate = computed(() => {
  if (!props.createdAt) return '날짜 정보 없음';

  const date = dayjs(props.createdAt);

  // 유효한 날짜인지 확인
  if (!date.isValid()) {
    return '날짜 정보 없음';
  } else {
    return date.format('YYYY.MM.DD HH:mm');
  }
});
</script>

<template>
  <div class="card">
    <div class="card-body">
      <h5 class="card-title">{{ title }}</h5>
      <p class="card-text">{{ content }}</p>
      <p class="text-muted">{{ formattedDate }}</p>
    </div>
    <div class="card-footer">
      <div class="d-flex flex-row-reverse">
        <button
          class="btn btn-outline-primary btn-sm"
          @click.stop="$emit('modal')"
        >
          <i class="bi bi-bookmark"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
