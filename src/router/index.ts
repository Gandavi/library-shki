import { createRouter, createWebHistory } from 'vue-router';
import LoginPage from '@/views/LoginPage.vue';
import { useAuthStore } from '@/stores/auth';
import DashboardPage from '@/views/DashboardPage.vue';

const routes = [
  { path: '/login', component: LoginPage },
  { path: '/dashboard', component: DashboardPage, meta: { requiresAuth: true } },
  // Другие защищённые маршруты
];


const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const requiresAuth = to.matched.some(route => route.meta?.requiresAuth === true);

  if (requiresAuth && !authStore.user) {
    next('/login');
  } else {
    next();
  }
});



export default router;