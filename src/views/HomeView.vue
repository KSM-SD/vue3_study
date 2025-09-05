<script setup>
import { useRouter } from 'vue-router';
import { inject } from 'vue';

const router = useRouter();
// const person = inject('person');
// console.log('person.name:', person.name);

const goAboutPage = () => {
  // $router는 Vue 컴포넌트 인스턴스에서만 접근 가능
  // Composition API에서는 useRouter() 훅을 사용
  // $router.push('/about')와 동일
  // import { useRouter } from 'vue-router';
  // const router = useRouter();
  // router.push('/about');
  router.push('/about');
};
</script>

<script>
export default {
  created() {
    console.log('HomeView created');
  },
};
</script>

<template>
  <div>
    <h2>HomeView</h2>
    <p>{{ $route.path }}</p>
    <p>{{ $route.name }}</p>
    <button class="btn btn-primary" @click="goAboutPage()">
      About으로 이동
    </button>
  </div>
</template>

<style scoped lang="scss"></style>
