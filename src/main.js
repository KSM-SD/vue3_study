import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.js';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { createApp } from 'vue';
import App from './App.vue';
import router from '@/router';
import globalComponents from '@/plugins/global-components';
import focus from '@/directives/focus';
import globalDirectives from '@/plugins/global-directives';
import dayjs from '@/plugins/dayjs';

const app = createApp(App);
app.directive('focus', focus);
app.use(globalComponents);
app.use(globalDirectives);
app.use(dayjs);
app.use(router);
app.mount('#app');
