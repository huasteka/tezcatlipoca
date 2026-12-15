<script setup>
import { reactive } from 'vue';
import NotificationService from '@/services/notify';
import { useAuthStore } from '@/stores/authentication';

const roles = ['Guest', 'Financial Manager', 'Storage Manager', 'Procurement Manager', 'Sales Manager', 'System Admin'];

const store = useAuthStore();
const vm = reactive({ isLoading: true, users: [] });

const load = () => store.fetchUsers()
  .then((users) => vm.users = users)
  .catch(() => NotificationService.notifyError('Could not load users'))
  .finally(() => vm.isLoading = false);
load();

const handleRole = (user, role) => store.changeUserRole({ userId: user.id, role })
  .then(() => NotificationService.notifySuccess('Role changed'))
  .catch(() => NotificationService.notifyError('Could not change the role'))
  // show what the server has, also after a failure
  .finally(load);
</script>

<template>
  <h2>Users</h2>

  <el-table class="resize-and-center-data-table" row-key="id" :data="vm.users" v-loading="vm.isLoading">
    <el-table-column width="80" prop="id" label="#" />
    <el-table-column prop="name" label="Name" />
    <el-table-column prop="email" label="Email" />

    <el-table-column width="240" label="Role">
      <template #default="scope">
        <!-- admins cannot change their own role -->
        <el-select
          :model-value="scope.row.role"
          :disabled="scope.row.id === store.userProfile.id"
          :aria-label="`Role of ${scope.row.name}`"
          @change="handleRole(scope.row, $event)"
        >
          <el-option v-for="role in roles" :key="role" :label="role" :value="role" />
        </el-select>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped>
.resize-and-center-data-table {
  margin: 0 auto;
  width: 80%;
}
</style>
