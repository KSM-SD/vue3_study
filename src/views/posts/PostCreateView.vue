<script setup>
import { useRouter } from 'vue-router';
import { ref } from 'vue';
import { createPost } from '@/api/posts';
import PostForm from '@/components/posts/PostForm.vue';
import AppAlert from '@/components/app/AppAlert.vue';
import { useAlert } from '@/composables/alert';
import AppError from '@/components/app/AppError.vue';
const router = useRouter();
const loading = ref(false);
const error = ref(null);

const form = ref({
  title: null,
  content: null,
});

const save = async () => {
  // 저장 로직 구현
  try {
    loading.value = true;
    await createPost({
      ...form.value,
      createdAt: Date.now(),
    });
    router.push({ name: 'PostList' });
    vSuccess('등록이 완료되었습니다.');
  } catch (err) {
    console.error('Error creating post:', err);
    error.value = err;
  } finally {
    loading.value = false;
  }
};

const goListPage = () => {
  router.push({ name: 'PostList' });
};

// alert
const { vAlert, vSuccess } = useAlert();
</script>

<template>
  <div>
    <h2>게시글 등록</h2>
    <hr class="my-4" />
    <AppError v-if="error" :message="error.message"></AppError>
    <PostForm
      v-model:title="form.title"
      v-model:content="form.content"
      @submit.prevent="save"
    >
      <template #actions>
        <button type="button" class="btn btn-primary me-2" @click="goListPage">
          목록
        </button>
        <!--        <button type="submit" class="btn btn-primary">저장</button>-->
        <button type="submit" class="btn btn-primary" :disabled="loading">
          <template v-if="loading">
            <span
              class="spinner-grow spinner-grow-sm"
              aria-hidden="true"
            ></span>
            <span role="status"> Loading...</span>
          </template>
          <template v-else>저장</template>
        </button>
      </template>
    </PostForm>
  </div>
</template>

<style scoped lang="scss"></style>
