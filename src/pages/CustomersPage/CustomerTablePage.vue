<script setup lang="ts">
import { ElTable, ElTableColumn, ElButton } from "element-plus";

import { router } from "@/app/routes";

const customersData = [
  {
    name: "ИП Иванов",
    inn: 111,
    orgn: 222,
    email: "test@test.ru",
    phone: "+79990002211",
    passport: {
      series: 9090,
      number: 123123123,
    },
    issued: "МВД туда сюда",
    issued_date: "29.10.2025",
    division_number: 213456,
    pf_number: 1234567,
    correspondent_account: 123213123,
    payment_account: 12321313123123,
    bank_name: "Bank 777",
    bic: 213123123,
    registration_address: "ewqeqeqw",
    legal_address: "legal address",
  },
  {
    name: "ИП Иванов",
    inn: 111,
    orgn: 222,
    email: "test@test.ru",
    phone: "+79990002211",
    passport: {
      series: 9090,
      number: 123123123,
    },
    issued: "МВД туда сюда",
    issued_date: "29.10.2025",
    division_number: 213456,
    pf_number: 1234567,
    correspondent_account: 123213123,
    payment_account: 12321313123123,
    bank_name: "Bank 777",
    bic: 213123123,
    registration_address: "ewqeqeqw",
    legal_address: "legal address",
  },
  {
    name: "ИП Иванов",
    inn: 111,
    orgn: 222,
    email: "test@test.ru",
    phone: "+79990002211",
    passport: {
      series: 9090,
      number: 123123123,
    },
    issued: "МВД туда сюда",
    issued_date: "29.10.2025",
    division_number: 213456,
    pf_number: 1234567,
    correspondent_account: 123213123,
    payment_account: 12321313123123,
    bank_name: "Bank 777",
    bic: 213123123,
    registration_address: "ewqeqeqw",
    legal_address: "legal address",
  },
];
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
      <el-table-column prop="orgn" label="ОГРН" />
    </el-table>
  </div>
</template>
