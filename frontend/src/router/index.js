import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import UploadView from '../views/UploadView.vue';
import HistoryView from '../views/HistoryView.vue';

// Define routes
const routes = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/upload',
    name: 'Upload',
    component: UploadView
  },
  {
    path: '/history',
    name: 'History',
    component: HistoryView
  }
];

// Create router instance
const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
