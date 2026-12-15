<script setup>
import {
  Histogram,
  Sell,
  Shop,
  SoldOut,
} from '@element-plus/icons-vue';
import { useAuthStore } from '@/stores/authentication';

const authStore = useAuthStore();
</script>

<template>
  <el-sub-menu v-if="authStore.canAny('sales.') || authStore.canAny('procurement.')" index="dashboard/sales-management">
    <template #title>
      <el-icon>
        <Shop />
      </el-icon>
      <span>Sales Management</span>
    </template>

    <el-menu-item v-if="authStore.can('sales.client.read')" index="clients">Clients</el-menu-item>
    <el-menu-item v-if="authStore.can('procurement.supplier.read')" index="suppliers">Suppliers</el-menu-item>
    <el-menu-item v-if="authStore.can('sales.product.read')" index="products">Products</el-menu-item>
    <el-menu-item v-if="authStore.can('sales.merchandise.read')" index="merchandises">Merchandises</el-menu-item>
    <el-menu-item v-if="authStore.can('sales.delivery_address.read')" index="delivery-addresses">Delivery Addresses</el-menu-item>

    <el-menu-item-group title="Sales Operations">
      <el-menu-item v-if="authStore.can('sales.sale.read') || authStore.can('procurement.purchase.read')" index="sales-history">
        <el-icon>
          <Histogram />
        </el-icon>
        <span>History</span>
      </el-menu-item>

      <el-menu-item v-if="authStore.can('procurement.purchase.create')" index="purchase-order">
        <el-icon>
          <SoldOut />
        </el-icon>
        <span>Purchase Order</span>
      </el-menu-item>

      <el-menu-item v-if="authStore.can('sales.sale.create')" index="sales-order">
        <el-icon>
          <Sell />
        </el-icon>
        <span>Sales Order</span>
      </el-menu-item>
    </el-menu-item-group>
  </el-sub-menu>
</template>
