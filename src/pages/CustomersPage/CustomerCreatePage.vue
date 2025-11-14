<script setup lang="ts">
import { reactive, ref } from "vue";
import { collection, addDoc } from "firebase/firestore";

import { db } from "@/shared/lib/firebase";

import {
  ElForm,
  ElFormItem,
  ElInput,
  ElButton,
  ElNotification,
} from "element-plus";
import type { FormInstance, FormRules } from "element-plus";
import type { Customer } from "./customer.model";

const ruleFormRef = ref<FormInstance>();
const ruleForm = reactive<Customer>({
  name: "",
  email: "",
  phone: "",
  inn: null,
  ogrn: null,
  passport_series: null,
  passport_number: null,
  issued: "",
  issued_date: "",
  division_number: null,
  correspondent_account: null,
  payment_account: null,
  bank_name: "",
  bic: null,
  registration_address: "",
  legal_address: "",
  contract_number: null,
  contract_date: "",
});

const rules = reactive<FormRules<Customer>>({
  name: [
    {
      required: true,
      message: "Пожалуйста введите название организации",
      trigger: "blur",
    },
  ],
  email: [
    { required: true, message: "Пожалуйста введите email", trigger: "blur" },
    {
      type: "email",
      message: "Пожалуйста, введите правильный адрес электронной почты",
      trigger: "blur",
    },
  ],
  phone: [
    { required: true, message: "Пожалуйста введите телефон", trigger: "blur" },
    {
      pattern:
        /^(\+7|8)?[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/,
      message: "Введите корректный номер телефона",
      trigger: "blur",
    },
  ],
  inn: [
    { required: true, message: "Пожалуйста введите ИНН", trigger: "blur" },
    {
      pattern: /^\d{10}|\d{12}$/,
      message: "ИНН должен содержать 10 или 12 цифр",
      trigger: "blur",
    },
  ],
  ogrn: [
    { required: true, message: "Пожалуйста введите ОГРН", trigger: "blur" },
    {
      pattern: /^\d{15}$/,
      message: "ОГРН должен содержать 13 цифр",
      trigger: "blur",
    },
  ],
  passport_series: [
    {
      required: true,
      message: "Пожалуйста введите серию паспорта",
      trigger: "blur",
    },
    {
      pattern: /^\d{4}$/,
      message: "Серия паспорта должна содержать 4 цифры",
      trigger: "blur",
    },
  ],
  passport_number: [
    {
      required: true,
      message: "Пожалуйста введите номер паспорта",
      trigger: "blur",
    },
    {
      pattern: /^\d{6}$/,
      message: "Номер паспорта должен содержать 6 цифр",
      trigger: "blur",
    },
  ],
  issued: [
    {
      required: true,
      message: "Пожалуйста введите кеи выдан паспорт",
      trigger: "blur",
    },
  ],
  issued_date: [
    {
      required: true,
      message: "Пожалуйста введите дату выдачи паспорта",
      trigger: "blur",
    },
  ],
  division_number: [
    {
      required: true,
      message: "Пожалуйста введите код подразделения",
      trigger: "blur",
    },
    {
      pattern: /^\d{3}-\d{3}$/,
      message: "Код подразделения должен быть в формате 000-000",
      trigger: "blur",
    },
  ],
  correspondent_account: [
    {
      required: true,
      message: "Пожалуйста введите корреспондентский счёт",
      trigger: "blur",
    },
    {
      pattern: /^\d{20}$/,
      message: "Корреспондентский счёт должен содержать 20 цифр",
      trigger: "blur",
    },
  ],
  payment_account: [
    {
      required: true,
      message: "Пожалуйста введите расчётный счёт",
      trigger: "blur",
    },
    {
      pattern: /^\d{20}$/,
      message: "Расчётный счёт должен содержать 20 цифр",
      trigger: "blur",
    },
  ],
  bank_name: [
    {
      required: true,
      message: "Пожалуйста введите название банка",
      trigger: "blur",
    },
  ],
  bic: [
    { required: true, message: "Пожалуйста введите БИК", trigger: "blur" },
    {
      pattern: /^\d{9}$/,
      message: "БИК должен содержать 9 цифр",
      trigger: "blur",
    },
  ],
  registration_address: [
    { required: true, message: "Пожалуйста введите email", trigger: "blur" },
  ],
  legal_address: [
    { required: true, message: "Пожалуйста введите телефон", trigger: "blur" },
  ],
  contract_number: [
    { required: true, message: "Пожалуйста введите номер договора", trigger: "blur" },
  ],
  contract_date: [
    { required: true, message: "Пожалуйста введите дату составления договора", trigger: "blur" },
  ],
});

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      const newCustomer = await addDoc(collection(db, "customers"), ruleForm);
      ElNotification({
        title: "Успешно",
        message: `Вы успешно создали клиента ${newCustomer.id}`,
        type: "success",
      });
    } else {
      console.log("error submit!", fields);
    }
  });
};

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
};
</script>

<template>
  <div class="flex flex-col gap-2.5">
    <span>Создание карточки клиента</span>
    <el-form
      ref="ruleFormRef"
      :model="ruleForm"
      :rules="rules"
      label-width="auto"
      label-position="top"
      class="flex flex-wrap gap-2 justify-between"
    >
      <el-form-item label="Название организации" prop="name" style="width: 48%">
        <el-input v-model="ruleForm.name" />
      </el-form-item>
      <el-form-item label="Email" prop="email" style="width: 48%">
        <el-input v-model="ruleForm.email" />
      </el-form-item>
      <el-form-item label="Телефон" prop="phone" style="width: 48%">
        <el-input v-model="ruleForm.phone" />
      </el-form-item>
      <el-form-item label="ИНН" prop="inn" style="width: 48%">
        <el-input v-model="ruleForm.inn" />
      </el-form-item>
      <el-form-item label="ОГРН" prop="ogrn" style="width: 48%">
        <el-input v-model="ruleForm.ogrn" />
      </el-form-item>
      <el-form-item
        label="Серия паспорта"
        prop="passport_series"
        style="width: 48%"
      >
        <el-input v-model="ruleForm.passport_series" />
      </el-form-item>
      <el-form-item
        label="Номер паспорта"
        prop="passport_number"
        style="width: 48%"
      >
        <el-input v-model="ruleForm.passport_number" />
      </el-form-item>
      <el-form-item label="Кем выдан(паспорт)" prop="issued" style="width: 48%">
        <el-input v-model="ruleForm.issued" />
      </el-form-item>
      <el-form-item
        label="Дата выдачи(паспорта)"
        prop="issued_date"
        style="width: 48%"
      >
        <el-input v-model="ruleForm.issued_date" />
      </el-form-item>
      <el-form-item
        label="Номер подразделения"
        prop="division_number"
        style="width: 48%"
      >
        <el-input v-model="ruleForm.division_number" />
      </el-form-item>
      <el-form-item label="К/С" prop="correspondent_account" style="width: 48%">
        <el-input v-model="ruleForm.correspondent_account" />
      </el-form-item>
      <el-form-item label="Р/С" prop="payment_account" style="width: 48%">
        <el-input v-model="ruleForm.payment_account" />
      </el-form-item>
      <el-form-item label="Банк" prop="bank_name" style="width: 48%">
        <el-input v-model="ruleForm.bank_name" />
      </el-form-item>
      <el-form-item label="БИК" prop="bic" style="width: 48%">
        <el-input v-model="ruleForm.bic" />
      </el-form-item>
      <el-form-item
        label="Адрес регистрации"
        prop="registration_address"
        style="width: 48%"
      >
        <el-input v-model="ruleForm.registration_address" />
      </el-form-item>
      <el-form-item label="Юр. адрес" prop="legal_address" style="width: 48%">
        <el-input v-model="ruleForm.legal_address" />
      </el-form-item>

      <el-form-item label="Номер договора" prop="contract_number" style="width: 48%">
        <el-input v-model="ruleForm.contract_number" />
      </el-form-item>
      <el-form-item label="Дата договора" prop="contract_date" style="width: 48%">
        <el-input v-model="ruleForm.contract_date" />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="submitForm(ruleFormRef)">
          Сохранить
        </el-button>
        <el-button @click="resetForm(ruleFormRef)">Сбросить</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
