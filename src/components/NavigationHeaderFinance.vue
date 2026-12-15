<script setup>
import {
  Back,
  CreditCard,
  Histogram,
  Right,
  Switch,
} from '@element-plus/icons-vue';
import { useAuthStore } from '@/stores/authentication';

const authStore = useAuthStore();
</script>

<template>
  <el-sub-menu v-if="authStore.canAny('finance.')" index="dashboard/finance-management">
    <template #title>
      <el-icon>
        <CreditCard />
      </el-icon>
      <span>Financial Management</span>
    </template>

    <el-menu-item v-if="authStore.can('finance.budget_group.read')" index="budget-groups">Budget Groups</el-menu-item>
    <el-menu-item v-if="authStore.can('finance.budget_category.read')" index="budget-categories">Budget Categories</el-menu-item>
    <el-menu-item v-if="authStore.can('finance.account.read')" index="accounts">Accounts</el-menu-item>
    <el-menu-item v-if="authStore.can('finance.payment_type.read')" index="payment-types">Payment Types</el-menu-item>

    <el-menu-item-group title="Financial Operations">
      <el-menu-item v-if="authStore.can('finance.entry.read')" index="financial-history">
        <el-icon>
          <Histogram />
        </el-icon>
        <span>History</span>
      </el-menu-item>

      <el-menu-item v-if="authStore.can('finance.entry.create')" index="receipts">
        <el-icon>
          <Right />
        </el-icon>
        <span>Receipts</span>
      </el-menu-item>

      <el-menu-item v-if="authStore.can('finance.entry.create')" index="payments">
        <el-icon>
          <Back />
        </el-icon>
        <span>Payments</span>
      </el-menu-item>

      <el-menu-item v-if="authStore.can('finance.transfer.create')" index="account-transfer">
        <el-icon>
          <Switch />
        </el-icon>
        <span>Transfer</span>
      </el-menu-item>
    </el-menu-item-group>
  </el-sub-menu>
</template>
