<script setup>
import { useRouter, useRoute } from 'vue-router';
import { deletePost, getPostById, getPosts } from '@/api/posts';
import { ref, computed, watch } from 'vue';
import dayjs from 'dayjs';
import AppError from '@/components/app/AppError.vue';

const router = useRouter();
const route = useRoute();

// 라우터 params에서 id 가져오기
const id = computed(() => {
  const routeId = route.params.id;
  console.log('Route params id:', routeId);
  const parsedId = parseInt(routeId);
  console.log('Parsed id:', parsedId);
  return isNaN(parsedId) ? null : parsedId;
});
/**
 * ref()로 선언한 변수의 장단점
 * 장점) 객체할당 가능, 일관성 유지
 * 단점) form.value.title <-- 이런 식으로 접근해야 함
 *
 * * reactive()로 선언한 변수의 장단점
 * 장점) form.title로 접근 가능
 * 단점) 객체할당 불가능
 */
const post = ref({
  title: null,
  content: null,
  createdAt: null,
});

// 로딩 상태와 에러 상태 추가
const loading = ref(false);
const error = ref(null);

const removeError = ref(null);
const removeLoading = ref(false);

// 모든 게시글 목록을 저장할 ref
const allPosts = ref([]);
const currentPostIndex = ref(-1);

// 이전글, 다음글 정보를 computed로 계산
const prevPost = computed(() => {
  if (currentPostIndex.value > 0) {
    return allPosts.value[currentPostIndex.value - 1];
  }
  return null;
});

const nextPost = computed(() => {
  if (
    currentPostIndex.value < allPosts.value.length - 1 &&
    currentPostIndex.value >= 0
  ) {
    return allPosts.value[currentPostIndex.value + 1];
  }
  return null;
});

const goListPage = () => {
  router.push({ name: 'PostList' });
};

const goEditPage = () => {
  router.push({ name: 'PostEdit', params: { id: id.value } });
};

// 모든 게시글을 가져오는 함수
const fetchAllPosts = async () => {
  if (!id.value) {
    console.log('No valid id provided, skipping fetchAllPosts');
    return;
  }

  try {
    const { data } = await getPosts({
      _sort: 'createdAt',
      _order: 'desc',
    });
    allPosts.value = data;

    // 현재 게시글의 인덱스 찾기
    const currentId = String(id.value);
    currentPostIndex.value = allPosts.value.findIndex(
      post => String(post.id) === currentId,
    );
  } catch (error) {
    console.error('Error fetching all posts:', error);
  }
};

const fetchPost = async () => {
  if (!id.value) {
    console.log('No valid id provided, skipping fetch');
    error.value = '유효하지 않은 게시글 ID입니다.';
    return;
  }

  try {
    loading.value = true;
    error.value = null;
    console.log('Fetching post with id:', id.value);
    const { data } = await getPostById(id.value);
    console.log('Fetched post data:', data);
    setPost(data);
  } catch (err) {
    console.error('Error fetching post:', err);
    error.value = err.message || '게시글을 불러오는데 실패했습니다.';
  } finally {
    loading.value = false;
  }
};

const setPost = ({ title, content, createdAt }) => {
  post.value.title = title;
  post.value.content = content;

  // dayjs를 사용하여 날짜 처리
  const date = dayjs(createdAt);

  // 유효한 날짜인지 확인
  if (!date.isValid()) {
    post.value.createdAt = '날짜 정보 없음';
  } else {
    post.value.createdAt = date.format('YYYY.MM.DD HH:mm');
  }
};

// 초기화 함수
const initialize = async () => {
  if (!id.value) {
    console.log('No valid id provided, skipping initialize');
    error.value = '유효하지 않은 게시글 ID입니다.';
    return;
  }
  await Promise.all([fetchPost(), fetchAllPosts()]);
};

// id가 변경될 때마다 데이터 다시 로드
watch(
  () => id.value,
  () => {
    initialize();
  },
  { immediate: true },
);

const remove = async () => {
  // 삭제 로직 구현
  try {
    if (confirm('삭제 하시겠습니까?') === false) {
      return;
    }
    removeLoading.value = true;
    await deletePost(id.value);
    router.push({ name: 'PostList' });
  } catch (error) {
    removeError.value = error;
    console.error('Error deleting post:', error);
  } finally {
    removeLoading.value = false;
  }
};

// 이전글 버튼 클릭 핸들러
const goToPrevPost = () => {
  if (prevPost.value) {
    router.push({ name: 'PostDetail', params: { id: prevPost.value.id } });
  }
};

// 다음글 버튼 클릭 핸들러
const goToNextPost = () => {
  if (nextPost.value) {
    router.push({ name: 'PostDetail', params: { id: nextPost.value.id } });
  }
};
</script>

<template>
  <div>
    <!-- 로딩 상태 -->
    <div v-if="loading" class="text-center">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p>게시글을 불러오는 중...</p>
    </div>

    <!-- 에러 상태 -->
    <!--    <div v-else-if="error" class="alert alert-danger">-->
    <!--      <h4>오류가 발생했습니다</h4>-->
    <!--      <p>{{ error }}</p>-->
    <!--      <button class="btn btn-primary" @click="initialize">다시 시도</button>-->
    <!--    </div>-->

    <!-- 게시글 내용 -->

    <div v-else>
      <h2>{{ post.title || '제목 없음' }}</h2>
      <p>{{ post.content || '내용 없음' }}</p>
      <p class="text-muted">{{ post.createdAt || '날짜 정보 없음' }}</p>
      <hr class="my-4" />
      <AppError v-if="removeError" :message="removeError.message"></AppError>

      <div class="row">
        <div class="col-auto">
          <button
            class="btn btn-outline-dark"
            :disabled="!prevPost"
            @click="goToPrevPost"
          >
            이전글
          </button>
        </div>
        <div class="col-auto">
          <button
            class="btn btn-outline-dark"
            :disabled="!nextPost"
            @click="goToNextPost"
          >
            다음글
          </button>
        </div>
        <div class="col-auto me-auto"></div>
        <div class="col-auto">
          <button class="btn btn-outline-dark" @click="goListPage">목록</button>
        </div>
        <div class="col-auto">
          <button class="btn btn-outline-primary" @click="goEditPage">
            수정
          </button>
        </div>
        <div class="col-auto">
          <button
            class="btn btn-outline-danger"
            @click="remove"
            :disabled="removeLoading"
          >
            <template v-if="removeLoading">
              <span
                class="spinner-grow spinner-grow-sm"
                aria-hidden="true"
              ></span>
              <span role="status"> Loading...</span>
            </template>
            <template v-else>삭제</template>
          </button>
        </div>
      </div>

      <!-- 디버깅 정보 -->
      <div class="mt-4">
        <small class="text-muted">
          <p>ID: {{ id }}</p>
          <p>Route params: {{ $route.params }}</p>
          <p>Post data: {{ post }}</p>
        </small>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
