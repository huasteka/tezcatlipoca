<script setup>
import { ref } from 'vue';
import {
  Odometer,
  Setting,
  SwitchButton,
  User,
} from '@element-plus/icons-vue';
import { useAuthStore } from '@/stores/authentication';
import { useNavigationStore } from '@/stores/navigation';
import router from '@/router';
import NavigationHeaderFinance from './NavigationHeaderFinance.vue';
import NavigationHeaderSales from './NavigationHeaderSales.vue';
import NavigationHeaderStorage from './NavigationHeaderStorage.vue';

const authStore = useAuthStore();
const navigationStore = useNavigationStore();

// decides what the menu shows
authStore.fetchUserProfile().catch(() => null);

const activeIndex = ref(navigationStore.currentDashboardPath);

const handleSelect = (key, keyPath) => {
  // Fix bug inserted by Element UI when elipsis is activated
  const removeIndex = keyPath.findIndex((k) => k === 'sub-menu-more');
  if (removeIndex !== -1) {
    keyPath.splice(removeIndex, 1);
  }

  if (key === 'logout') {
    authStore.logout();
    navigationStore.logout();
    router.push({ path: '/' });
    return;
  }

  navigationStore.setDashboardPath(key);
  router.push({ path: `/${keyPath.join('/')}` });
}
</script>

<template>
  <el-menu :default-active="activeIndex" mode="horizontal" @select="handleSelect">
    <el-menu-item index="dashboard">
      <el-icon>
        <Odometer />
      </el-icon>
      <span>Dashboard</span>
    </el-menu-item>

    <NavigationHeaderStorage />

    <NavigationHeaderFinance />

    <NavigationHeaderSales />

    <el-menu-item v-if="authStore.can('auth.role.read')" index="dashboard/users">
      <el-icon>
        <User />
      </el-icon>
      <span>Users</span>
    </el-menu-item>

    <el-menu-item index="dashboard/settings" class="dock-right">
      <el-icon>
        <Setting />
      </el-icon>
      <span>Settings</span>
    </el-menu-item>

    <el-menu-item index="logout">
      <el-icon>
        <SwitchButton />
      </el-icon>
      <span>Logout</span>
    </el-menu-item>
  </el-menu>
</template>


<style scoped>
/* Dock Settings and Logout to the right with a flexible pseudo-element rather than an auto margin:
   Element Plus counts margins when deciding what to collapse into the "..." menu. */
.el-menu--horizontal::after {
  content: '';
  flex: 1;
  order: 1;
}
.el-menu--horizontal > .el-menu-item.dock-right,
.el-menu--horizontal > .el-menu-item.dock-right ~ .el-menu-item {
  order: 2;
}
</style>
