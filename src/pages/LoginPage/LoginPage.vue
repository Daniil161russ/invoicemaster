<script setup lang="ts">
import { reactive, ref } from "vue";

import {
  ElButton,
  ElFormItem,
  ElInput,
  ElForm,
  ElNotification,
} from "element-plus";
import type { FormInstance, FormRules } from "element-plus";

import { router } from "@/app/routes";
import { auth } from "@/shared/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

interface LoginForm {
  email: string;
  password: string;
}

const loginFormRef = ref<FormInstance>();
const loginForm = reactive<LoginForm>({
  email: "",
  password: "",
});

const rules = reactive<FormRules<LoginForm>>({
  email: [
    {
      required: true,
      message: "Please input email address",
      trigger: "blur",
    },
    {
      type: "email",
      message: "Please input correct email address",
      trigger: ["blur", "change"],
    },
  ],
  password: [
    { required: true, message: "Please input password", trigger: "blur" },
    { min: 5, max: 35, message: "Length should be 5 to 35", trigger: "blur" },
  ],
});

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      signInWithEmailAndPassword(auth, loginForm.email, loginForm.password)
        .then((userCredential) => {
          const user = userCredential.user;
          console.log("user", user);
          router.push({ name: "home" });

          ElNotification({
            title: "Успешно",
            message: "Вы успешно вышли",
            type: "success",
          });
        })
        .catch((error) => {
          ElNotification({
            title: "Ошибка",
            message: error.message,
            type: "error",
          });
        });
    } else {
      console.log("error submit!", fields);
    }
  });
};
</script>

<template>
  <div class="h-full flex items-center justify-center">
    <el-form
      ref="loginFormRef"
      style="max-width: 600px"
      :model="loginForm"
      :rules="rules"
      label-width="auto"
    >
      <el-form-item label="Email" prop="email">
        <el-input v-model="loginForm.email" />
      </el-form-item>

      <el-form-item label="Пароль" type="password" prop="password">
        <el-input v-model="loginForm.password" />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="submitForm(loginFormRef)">
          Вход
        </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
