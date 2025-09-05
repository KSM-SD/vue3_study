import HomeView from '@/views/HomeView.vue';
import AboutView from '@/views/AboutView.vue';
import { createRouter, createWebHistory } from 'vue-router';
import PostCreateView from '@/views/posts/PostCreateView.vue';
import PostListView from '@/views/posts/PostListView.vue';
import PostEditView from '@/views/posts/PostEditView.vue';
import PostDetailView from '@/views/posts/PostDetailView.vue';
import NotFoundView from '@/views/NotFoundView.vue';
import NestedView from '@/views/nested/NestedView.vue';
import NestedOneView from '@/views/nested/NestedOneView.vue';
import NestedTwoView from '@/views/nested/NestedTwoView.vue';
import NestedHomeView from '@/views/nested/NestedHomeView.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView,
  },
  {
    path: '/posts',
    name: 'PostList',
    component: PostListView,
  },
  {
    path: '/posts/create',
    name: 'PostCreate',
    component: PostCreateView,
  },
  {
    path: '/posts/:id',
    name: 'PostDetail',
    component: PostDetailView,
  },
  {
    path: '/posts/:id/edit',
    name: 'PostEdit',
    component: PostEditView,
  },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFoundView },
  {
    path: '/nested',
    name: 'NestedView',
    component: NestedView,
    children: [
      {
        path: '',
        name: 'NestedHomeView',
        component: NestedHomeView,
      },
      {
        path: 'one',
        name: 'NestedOneView',
        component: NestedOneView,
      },
      {
        path: 'two',
        name: 'NestedTwoView',
        component: NestedTwoView,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL), // SEO에 유리하지만 서버 설정이 필요
  // history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
