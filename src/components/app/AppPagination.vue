<script setup>
import { computed } from 'vue';

const props = defineProps({
  totalItems: {
    type: Number,
    required: true,
  },
  itemsPerPage: {
    type: Number,
    required: true,
    default: 10,
  },
  currentPage: {
    type: Number,
    required: true,
    default: 1,
  },
  pagesPerGroup: {
    type: Number,
    required: false,
    default: 5,
  },
});

const emit = defineEmits(['page-change']);

// 총 페이지 수 계산
const totalPages = computed(() =>
  Math.ceil(props.totalItems / props.itemsPerPage),
);

// 현재 페이지 그룹 계산
const currentGroup = computed(() =>
  Math.ceil(props.currentPage / props.pagesPerGroup),
);

// 총 그룹 수 계산
const totalGroups = computed(() =>
  Math.ceil(totalPages.value / props.pagesPerGroup),
);

// 페이징 버튼에 표시할 페이지 범위 계산
const paginationPages = computed(() => {
  const pages = [];
  const maxVisiblePages = props.pagesPerGroup;

  if (totalPages.value <= maxVisiblePages) {
    // 전체 페이지가 maxVisiblePages개 이하면 모두 표시
    for (let i = 1; i <= totalPages.value; i++) {
      pages.push(i);
    }
  } else {
    // 현재 페이지가 속한 그룹의 시작 페이지 계산
    const startPage = (currentGroup.value - 1) * maxVisiblePages + 1;
    const endPage = Math.min(startPage + maxVisiblePages - 1, totalPages.value);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
  }

  return pages;
});

// 페이지 이동 함수
const goToPage = page => {
  if (page >= 1 && page <= totalPages.value) {
    emit('page-change', page);
  }
};

// 이전 그룹으로 이동
const goToPreviousGroup = () => {
  const prevGroup = currentGroup.value - 1;
  if (prevGroup >= 1) {
    const prevGroupStartPage = (prevGroup - 1) * props.pagesPerGroup + 1;
    goToPage(prevGroupStartPage);
  }
};

// 다음 그룹으로 이동
const goToNextGroup = () => {
  const nextGroup = currentGroup.value + 1;
  if (nextGroup <= totalGroups.value) {
    const nextGroupStartPage = (nextGroup - 1) * props.pagesPerGroup + 1;
    goToPage(nextGroupStartPage);
  }
};
</script>

<template>
  <nav class="mt-5" aria-label="Page navigation example">
    <ul class="pagination justify-content-center">
      <!-- 이전 그룹 버튼 (첫 번째 그룹이 아닐 때만) -->
      <li v-if="currentGroup > 1" class="page-item">
        <a
          class="page-link"
          href="#"
          aria-label="Previous Group"
          @click.prevent="goToPreviousGroup"
        >
          <span aria-hidden="true">&laquo;</span>
        </a>
      </li>

      <!-- 페이지 번호들 -->
      <li
        v-for="page in paginationPages"
        :key="page"
        class="page-item"
        :class="{ active: currentPage === page }"
      >
        <a class="page-link" href="#" @click.prevent="goToPage(page)">
          {{ page }}
        </a>
      </li>

      <!-- 다음 그룹 버튼 (마지막 그룹이 아닐 때만) -->
      <li v-if="currentGroup < totalGroups" class="page-item">
        <a
          class="page-link"
          href="#"
          aria-label="Next Group"
          @click.prevent="goToNextGroup"
        >
          <span aria-hidden="true">&raquo;</span>
        </a>
      </li>
    </ul>
  </nav>
</template>

<style scoped lang="scss"></style>
