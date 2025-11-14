<script setup lang="ts">
import { ref, onMounted } from "vue";
import {
  ElTable,
  ElTableColumn,
  ElButton,
  ElMessageBox,
  ElDialog,
} from "element-plus";
import { collection, getDocs } from "firebase/firestore";

import { router } from "@/app/routes";
import { db } from "@/shared/lib/firebase";
import type { Customer } from "./customer.model";
import CustomerCard from "@/widgets/Customer/CustomerCard.vue";

const customersData = ref();
const currentCustomer = ref();

const dialogVisible = ref(false);

async function getСustomers() {
  const customersCol = collection(db, "customers");
  const customersSnapshot = await getDocs(customersCol);
  const customersList = customersSnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
  return customersList;
}

onMounted(async () => {
  customersData.value = await getСustomers();
});

const showRow = (customer: Customer) => {
  currentCustomer.value = customer;
  dialogVisible.value = true;
};

const handleClose = () => {
  currentCustomer.value = undefined;
  dialogVisible.value = false;
};
</script>

<template>
  <div class="flex flex-col gap-2.5">
    <div class="flex items-center gap-2.5">
      <el-button
        type="primary"
        @click="router.push({ name: 'customer_create' })"
        >Создать</el-button
      >
    </div>
    <el-table :data="customersData" style="width: 100%">
      <el-table-column prop="name" label="Название" />
      <el-table-column prop="email" label="Email" />
      <el-table-column prop="phone" label="Телефон" />
      <el-table-column prop="inn" label="ИНН" />
      <el-table-column prop="ogrn" label="ОГРН" />
      <el-table-column fixed="right" label="Operations" min-width="120">
        <template #default="scope">
          <el-button
            link
            type="primary"
            size="small"
            @click.prevent="showRow(scope.row)"
          >
            Показать
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>

  <el-dialog
    v-model="dialogVisible"
    title="Клиент"
    width="900"
    :before-close="handleClose"
  >
    <CustomerCard :customer="currentCustomer" />
  </el-dialog>
</template>
