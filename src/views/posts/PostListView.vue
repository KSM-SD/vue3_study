<script setup>
import { ref, computed } from 'vue';
import { getPosts } from '@/api/posts';
import { useRouter } from 'vue-router';
import PostModal from '@/components/posts/PostModal.vue';
import dayjs from 'dayjs';
import AppLoading from '@/components/app/AppLoading.vue';
import AppError from '@/components/app/AppError.vue';

const allPosts = ref([]);
const posts = ref([]);
const router = useRouter();
const currentPage = ref(1);
const limit = 5;

const totalCount = ref(0);

const error = ref(null);
const loading = ref(false);

// 검색을 위한 params 객체
const params = ref({
  title_like: '',
});

// 첫 번째 포스트 가져오기 (안전하게) - 사용하지 않으므로 제거
// const firstPost = computed(() => {
//   return posts.value && posts.value.length > 0 ? posts.value[0] : null;
// });

// 현재 선택된 포스트 (첫 번째 포스트)
const selectedPost = ref(null);
const selectedPostIndex = ref(-1);

// 이전글, 다음글 정보를 computed로 계산
const prevPost = computed(() => {
  if (selectedPostIndex.value > 0) {
    return allPosts.value[selectedPostIndex.value - 1];
  }
  return null;
});

const nextPost = computed(() => {
  if (
    selectedPostIndex.value < allPosts.value.length - 1 &&
    selectedPostIndex.value >= 0
  ) {
    return allPosts.value[selectedPostIndex.value + 1];
  }
  return null;
});

const fetchPosts = async () => {
  try {
    loading.value = true;
    // 검색 파라미터 구성
    const searchParams = {
      _sort: 'createdAt',
      _order: 'desc',
    };

    // 검색어가 있을 때만 title_like 파라미터 추가
    if (params.value.title_like && params.value.title_like.trim() !== '') {
      searchParams.title_like = params.value.title_like.trim();
    }

    // 모든 데이터 가져오기
    const { data } = await getPosts(searchParams);

    allPosts.value = data;
    totalCount.value = data.length;

    // 클라이언트 사이드에서 페이징 처리
    updateDisplayedPosts();
  } catch (err) {
    console.error('Error fetching posts:', err);
    error.value = err;

    return;
  } finally {
    loading.value = false;
  }
};

const updateDisplayedPosts = () => {
  const startIndex = (currentPage.value - 1) * limit;
  const endIndex = startIndex + limit;
  posts.value = allPosts.value.slice(startIndex, endIndex);

  // 첫 번째 포스트를 선택된 포스트로 설정
  if (posts.value.length > 0) {
    selectPost(posts.value[0]);
  }
};

const goToPage = page => {
  currentPage.value = page;
  updateDisplayedPosts();
};

fetchPosts();

const goPage = post => {
  console.log('goPage called with:', post);
  const postId = post.id || post;
  console.log('Using postId:', postId);

  // id에 해당하는 게시글 상세 페이지로 이동
  router.push({
    name: 'PostDetail',
    params: { id: postId },
    query: {
      searchText: 'example', // 예시 쿼리 파라미터
    },
    hash: '#hi!!!', // 예시 해시 파라미터
  });
};

// 포스트 선택 함수
const selectPost = post => {
  selectedPost.value = post;
  selectedPostIndex.value = allPosts.value.findIndex(p => p.id === post.id);
  console.log('Selected post:', post.title, 'Index:', selectedPostIndex.value);
};

// 이전글 버튼 클릭 핸들러
const goToPrevPost = () => {
  console.log('이전글 버튼 클릭, prevPost:', prevPost.value);
  if (prevPost.value) {
    selectPost(prevPost.value);
  }
};

// 다음글 버튼 클릭 핸들러
const goToNextPost = () => {
  console.log('다음글 버튼 클릭, nextPost:', nextPost.value);
  if (nextPost.value) {
    selectPost(nextPost.value);
  }
};

// 검색 함수
const handleSearch = () => {
  currentPage.value = 1; // 검색 시 첫 페이지로 이동
  fetchPosts();
};

// 검색어 초기화 함수
const clearSearch = () => {
  params.value.title_like = '';
  currentPage.value = 1;
  fetchPosts();
};

// modal
const show = ref(false);
const modalTitle = ref('');
const modalContent = ref('');
const modalCreatedAt = ref('');

const openModal = ({ title, content, createdAt }) => {
  show.value = true;
  modalTitle.value = title;
  modalContent.value = content;
  modalCreatedAt.value = createdAt;
};
</script>

<template>
  <div>
    <h2>게시글 목록</h2>
    <hr class="my-4" />
    <form @submit.prevent="handleSearch">
      <div class="row g-3">
        <div class="col">
          <input
            v-model="params.title_like"
            type="text"
            class="form-control"
            placeholder="제목으로 검색..."
            @keyup.enter="handleSearch"
          />
        </div>
        <div class="col-auto">
          <button type="submit" class="btn btn-primary">검색</button>
        </div>
        <div class="col-auto">
          <button
            type="button"
            class="btn btn-outline-secondary"
            @click="clearSearch"
            :disabled="!params.title_like || params.title_like.trim() === ''"
          >
            초기화
          </button>
        </div>
      </div>
    </form>
    <hr class="my-4" />

    <AppLoading v-if="loading"></AppLoading>

    <AppError v-else-if="error" :message="error.value"></AppError>

    <template v-else>
      <!-- 검색 결과 정보 -->
      <div
        v-if="params.title_like && params.title_like.trim() !== ''"
        class="alert alert-info mb-3"
      >
        <strong>검색 결과:</strong> "{{ params.title_like }}"에 대한 검색 결과
        {{ totalCount }}개를 찾았습니다.
      </div>

      <!-- 검색 결과가 없을 때 -->
      <div
        v-if="
          posts.length === 0 &&
          params.title_like &&
          params.title_like.trim() !== ''
        "
        class="alert alert-warning"
      >
        <strong>검색 결과가 없습니다.</strong> "{{ params.title_like }}"에
        해당하는 게시글이 없습니다. 다른 검색어를 시도해보세요.
      </div>

      <!-- 일반적으로 게시글이 없을 때 -->
      <div v-else-if="posts.length === 0" class="alert alert-warning">
        게시글이 없습니다.
      </div>
      <div v-else class="row">
        <div v-for="post in posts" :key="post.id" class="col-md-4 mb-3">
          <div class="card" @click="goPage(post)" style="cursor: pointer">
            <div class="card-body">
              <h5 class="card-title">{{ post.title || '제목 없음' }}</h5>
              <p class="card-text">{{ post.content || '내용 없음' }}</p>
              <small class="text-muted">{{
                post.createdAt
                  ? dayjs(post.createdAt).format('YYYY.MM.DD HH:mm')
                  : '날짜 정보 없음'
              }}</small>
            </div>
            <div class="card-footer">
              <div class="d-flex flex-row-reverse">
                <button
                  class="btn btn-outline-primary btn-sm"
                  @click.stop="openModal(post)"
                >
                  <i class="bi bi-bookmark"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center mt-3">
        <small class="text-muted">
          총 {{ totalCount }}개의 게시글 중
          {{ (currentPage - 1) * limit + 1 }}-{{
            Math.min(currentPage * limit, totalCount)
          }}번째 표시
        </small>
      </div>

      <!-- 페이징 컴포넌트 -->
      <AppPagination
        :total-items="totalCount"
        :items-per-page="limit"
        :current-page="currentPage"
        :pages-per-group="5"
        @page-change="goToPage"
      />

      <Teleport to="#modal">
        <PostModal
          v-model="show"
          :title="modalTitle"
          :content="modalContent"
          :created-at="modalCreatedAt"
        >
        </PostModal>
      </Teleport>
    </template>
    <template v-if="selectedPost">
      <hr class="my-5" />

      <!-- 이전글, 다음글 네비게이션 -->
      <div class="row mb-3">
        <div class="col-auto">
          <button
            class="btn btn-outline-dark"
            :disabled="!prevPost"
            @click="goToPrevPost"
          >
            ← 이전글
          </button>
        </div>
        <div class="col-auto">
          <button
            class="btn btn-outline-dark"
            :disabled="!nextPost"
            @click="goToNextPost"
          >
            다음글 →
          </button>
        </div>
        <div class="col-auto me-auto">
          <small class="text-muted">
            {{ selectedPostIndex + 1 }} / {{ allPosts.length }}번째 게시글
          </small>
        </div>
        <div class="col-auto">
          <button class="btn btn-primary" @click="goPage(selectedPost.id)">
            상세보기
          </button>
        </div>
      </div>

      <div class="card">
        <div class="card-body">
          <h5 class="card-title">{{ selectedPost.title || '제목 없음' }}</h5>
          <p class="card-text">{{ selectedPost.content || '내용 없음' }}</p>
          <small class="text-muted">{{
            selectedPost.createdAt
              ? dayjs(selectedPost.createdAt).format('YYYY.MM.DD HH:mm')
              : '날짜 정보 없음'
          }}</small>
        </div>
        <div class="card-footer">
          <button class="btn btn-primary" @click="goPage(selectedPost.id)">
            상세보기
          </button>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped lang="scss"></style>
