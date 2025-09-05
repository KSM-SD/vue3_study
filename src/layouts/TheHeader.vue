<template>
  <header>
    <nav class="navbar navbar-expand-sm bg-body-tertiary">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">Sorbit</a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <RouterLink class="nav-link active" to="/">Home</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link active" to="/about">About</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link active" to="/posts"
                >게시글</RouterLink
              >
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link active" to="/nested"
                >Nested</RouterLink
              >
            </li>
            <!--            <li class="nav-item">-->
            <!--              <a class="nav-link active" aria-current="page" href="/">Home</a>-->
            <!--            </li>-->
            <!--            <li class="nav-item">-->
            <!--              <a class="nav-link" href="/about">About</a>-->
            <!--            </li>-->
          </ul>
          <div class="d-flex" role="search">
            <button
              class="btn btn-outline-success"
              @click="goPage"
              type="button"
            >
              글쓰기
            </button>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();
const goPage = () => {
  router.push('/posts/create');
};
</script>

<style lang="scss" scoped></style>
