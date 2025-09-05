<script setup>
import { computed } from 'vue';
import dayjs from 'dayjs';

const props = defineProps({
  modelValue: Boolean,
  title: String,
  content: String,
  createdAt: [String, Number, Date],
});

const emit = defineEmits(['update:modelValue']);

const show = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit('update:modelValue', value);
  },
});

const closeModal = () => (show.value = false);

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
  <AppModal v-model="show" title="게시글">
    <template #default>
      <div class="row g-3">
        <div class="col-3 text-muted">제목</div>
        <div class="col-9">{{ title }}</div>
        <div class="col-3 text-muted">내용</div>
        <div class="col-9">{{ content }}</div>
        <div class="col-3 text-muted">등록일</div>
        <div class="col-9">
          {{ formattedDate }}
        </div>
      </div>
    </template>
    <template #actions>
      <button type="button" class="btn btn-secondary" @click="closeModal">
        닫기
      </button>
    </template>
  </AppModal>
</template>

<style scoped lang="scss"></style>
