<script setup>
import { useRoute, useRouter } from 'vue-router';
import { getPostById, updatePost } from '@/api/posts';
import { ref } from 'vue';
import PostForm from '@/components/posts/PostForm.vue';
import { useAlert } from '@/composables/alert';
import AppError from '@/components/app/AppError.vue';
import AppLoading from '@/components/app/AppLoading.vue';

const route = useRoute();
const router = useRouter();
const id = route.params.id;

const form = ref({
  title: null,
  content: null,
});

const error = ref(null);
const loading = ref(false);

const editError = ref(null);
const editLoading = ref(false);

const goDetailPage = () => {
  router.push({ name: 'PostDetail', params: { id: route.params.id } });
};

const fetchPost = async () => {
  try {
    loading.value = true;
    const { data } = await getPostById(id);
    console.log(data);
    setForm(data);
  } catch (err) {
    console.error('Error fetching post:', err);
    error.value = err;
    vAlert('네트워크 오류!');
  } finally {
    loading.value = false;
  }
};

const setForm = ({ title, content, createdAt }) => {
  console.log('setForm - received data:', { title, content, createdAt });
  form.value.title = title;
  form.value.content = content;
  form.value.createdAt = createdAt; // 원본 값 그대로 저장
  console.log('setForm - form.value after setting:', form.value);
};

fetchPost();

const edit = async () => {
  // 수정 로직 구현
  try {
    editLoading.value = true;
    const updateData = {
      title: form.value.title,
      content: form.value.content,
      createdAt: form.value.createdAt, // createdAt 명시적으로 포함
    };
    console.log('edit - updateData:', updateData);
    await updatePost(id, updateData);
    console.log('edit - updatePost completed');
    // router.push({ name: 'PostDetail', params: { id } });
    vSuccess('수정이 완료되었습니다.');
  } catch (error) {
    console.error('Error editing post:', error);
    editError.value = error;
    vAlert(error.message, 'error');
  } finally {
    editLoading.value = false;
  }
};

// alert
const { vAlert, vSuccess } = useAlert();
</script>

<template>
  <AppLoading v-if="loading"></AppLoading>

  <AppError v-else-if="error" :message="error.value"></AppError>

  <div v-else>
    <h2>게시글 수정</h2>
    <hr class="my-4" />
    <AppError v-if="editError" :message="editError.message"></AppError>

    <PostForm
      v-model:title="form.title"
      v-model:content="form.content"
      @submit.prevent="edit"
    >
      <template #actions>
        <button
          type="button"
          class="btn btn-outline-danger me-2"
          @click="goDetailPage"
        >
          취소
        </button>
        <button type="submit" class="btn btn-primary" :disabled="editLoading">
          <template v-if="editLoading">
            <span
              class="spinner-grow spinner-grow-sm"
              aria-hidden="true"
            ></span>
            <span role="status"> Loading...</span>
          </template>
          <template v-else>수정</template>
        </button>
      </template>
    </PostForm>
  </div>
</template>

<style scoped lang="scss"></style>
