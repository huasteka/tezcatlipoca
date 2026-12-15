<script setup>
import {
  Back,
  Histogram,
  Right,
  Switch,
  TakeawayBox
} from '@element-plus/icons-vue';
import { useAuthStore } from '@/stores/authentication';

const authStore = useAuthStore();
</script>

<template>
  <el-sub-menu v-if="authStore.canAny('storage.')" index="dashboard/storage-management">
    <template #title>
      <el-icon>
        <TakeawayBox />
      </el-icon>
      <span>Storage Management</span>
    </template>

    <el-menu-item v-if="authStore.can('storage.storage.read')" index="storages">Storages</el-menu-item>
    <el-menu-item v-if="authStore.can('storage.measure_unit.read')" index="measure-units">Measurement Units</el-menu-item>
    <el-menu-item v-if="authStore.can('storage.item.read')" index="items">Items</el-menu-item>

    <el-menu-item-group title="Storage Operations">
      <el-menu-item v-if="authStore.can('storage.stock.read')" index="storage-history">
        <el-icon>
          <Histogram />
        </el-icon>
        <span>History</span>
      </el-menu-item>

      <el-menu-item v-if="authStore.can('storage.stock.create')" index="storage-deposit">
        <el-icon>
          <Right />
        </el-icon>
        <span>Deposit</span>
      </el-menu-item>

      <el-menu-item v-if="authStore.can('storage.stock.create')" index="storage-withdraw">
        <el-icon>
          <Back />
        </el-icon>
        <span>Withdraw</span>
      </el-menu-item>

      <el-menu-item v-if="authStore.can('storage.stock.create')" index="storage-transfer">
        <el-icon>
          <Switch />
        </el-icon>
        <span>Transfer</span>
      </el-menu-item>
    </el-menu-item-group>
  </el-sub-menu>
</template>
