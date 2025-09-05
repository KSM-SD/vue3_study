<script setup></script>

<template>
  <div class="text-center py-5">
    <h1>Oops!</h1>
    <h2>404 Not Found</h2>
    <p>The page you are looking for does not exist.</p>
    {{ $route.params.pathMatch }}
    <div class="mt-4">
      <RouterLink to="/">
        <button class="btn btn-primary">Go to Home</button>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
