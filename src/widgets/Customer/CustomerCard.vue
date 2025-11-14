<script setup lang="ts">
import { ElDescriptions, ElDescriptionsItem } from "element-plus";
import {
  type Customer,
  ClientFieldLabel,
} from "@/pages/CustomersPage/customer.model";

defineProps<{
  customer?: Customer;
}>();

const labels = ClientFieldLabel as Record<keyof Customer, string>;
</script>

<template>
  <el-descriptions :column="2">
    <el-descriptions-item
      v-for="(value, key) in customer"
      :key="key"
      :label="labels[key]"
    >
      {{ value ?? "—" }}
    </el-descriptions-item>
  </el-descriptions>
</template>
