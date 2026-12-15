import { createRouter, createWebHashHistory } from 'vue-router';
import { useAuthStore } from '@/stores/authentication';
import LoginForm from '@/components/LoginForm.vue';
import RegistrationForm from '@/components/RegistrationForm.vue';
import WelcomeView from '@/views/WelcomeView.vue';
import storageRoutes from './storageRoutes';
import measureUnitRoutes from './measureUnitRoutes';
import itemRoutes from './itemRoutes';
import storageOperationRoutes from './storageOperationRoutes';
import budgetGroupRoutes from './budgetGroupRoutes';
import budgetCategoryRoutes from './budgetCategoryRoutes';
import accountRoutes from './accountRoutes';
import paymentTypeRoutes from './paymentTypeRoutes';
import financialOperationRoutes from './financialOperationRoutes';
import clientRoutes from './clientRoutes';
import supplierRoutes from './supplierRoutes';
import productRoutes from './productRoutes';
import merchandiseRoutes from './merchandiseRoutes';
import deliveryAddressRoutes from './deliveryAddressRoutes';
import salesOperationRoutes from './salesOperationRoutes';

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: () => ({
        name: useAuthStore().isAuthenticated ? 'dashboard.main' : 'welcome.login',
      }),
    },
    {
      path: '/welcome',
      name: 'welcome',
      component: WelcomeView,
      children: [
        {
          path: '',
          name: 'welcome.login',
          component: LoginForm,
        },
        {
          path: 'register',
          name: 'welcome.register',
          component: RegistrationForm,
        },
      ],
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('@/views/MainView.vue'),
      meta: {
        protected: true,
      },
      children: [
        {
          path: '',
          name: 'dashboard.main',
          component: () => import('@/views/DashboardView.vue'),
        },
        {
          path: 'users',
          name: 'dashboard.users',
          component: () => import('@/views/UserManagement/UserListView.vue'),
        },
        {
          path: 'settings',
          name: 'dashboard.settings',
          component: () => import('@/views/SettingsView.vue'),
        },
        ...storageOperationRoutes,
        ...storageRoutes,
        ...measureUnitRoutes,
        ...itemRoutes,
        ...budgetGroupRoutes,
        ...budgetCategoryRoutes,
        ...accountRoutes,
        ...paymentTypeRoutes,
        ...financialOperationRoutes,
        ...clientRoutes,
        ...supplierRoutes,
        ...productRoutes,
        ...merchandiseRoutes,
        ...deliveryAddressRoutes,
        ...salesOperationRoutes,
      ],
    },
  ],
});

router.beforeEach((to) => {
  const store = useAuthStore();

  if (!store.isAuthenticated && to.matched.some(record => record.meta.protected)) {
    return { name: 'welcome.login' };
  }
});

export default router;
