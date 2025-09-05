<script setup>
import { useRouter } from 'vue-router';
import { ref } from 'vue';
import { createPost } from '@/api/posts';
import PostForm from '@/components/posts/PostForm.vue';
import AppAlert from '@/components/app/AppAlert.vue';
import { useAlert } from '@/composables/alert';
const router = useRouter();

const form = ref({
  title: null,
  content: null,
});

const save = async () => {
  // 저장 로직 구현
  try {
    await createPost({
      ...form.value,
      createdAt: Date.now(),
    });
    // router.push({ name: 'PostList' });
    vSuccess('등록이 완료되었습니다.');
  } catch (error) {
    console.error('Error creating post:', error);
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
    <PostForm
      v-model:title="form.title"
      v-model:content="form.content"
      @submit.prevent="save"
    >
      <template #actions>
        <button type="button" class="btn btn-primary me-2" @click="goListPage">
          목록
        </button>
        <button type="submit" class="btn btn-primary">저장</button>
      </template>
    </PostForm>
  </div>
</template>

<style scoped lang="scss"></style>
