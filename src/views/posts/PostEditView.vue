<script setup>
import { useRoute, useRouter } from 'vue-router';
import { getPostById, updatePost } from '@/api/posts';
import { ref } from 'vue';
import PostForm from '@/components/posts/PostForm.vue';
import { useAlert } from '@/composables/alert';

const route = useRoute();
const router = useRouter();
const id = route.params.id;

const form = ref({
  title: null,
  content: null,
});

const goDetailPage = () => {
  router.push({ name: 'PostDetail', params: { id: route.params.id } });
};

const fetchPost = async () => {
  try {
    const { data } = await getPostById(id);
    console.log(data);
    setForm(data);
  } catch (error) {
    console.error('Error fetching post:', error);
    vAlert('네트워크 오류!');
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
    vAlert(error.message, 'error');
  }
};

// alert
const { vAlert, vSuccess } = useAlert();
</script>

<template>
  <div>
    <h2>게시글 수정</h2>
    <hr class="my-4" />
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
        <button class="btn btn-primary">수정</button>
      </template>
    </PostForm>
  </div>
</template>

<style scoped lang="scss"></style>
