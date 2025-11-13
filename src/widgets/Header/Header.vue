<script setup lang="ts">
import { ElNotification } from "element-plus";

import { auth } from "@/shared/lib/firebase";
import { signOut } from "firebase/auth";

import { router } from "@/app/routes";

const signOutHandler = () => {
  signOut(auth)
    .then(() => {
      router.push({ name: "signIn" });
      ElNotification({
        title: "Успешно",
        message: "Вы успешно вышли",
        type: "success",
      });
    })
    .catch(() => {
      ElNotification({
        title: "Ошибка",
        message: "Произошла ошибка",
        type: "error",
      });
    });
};
</script>

<template>
  <div
    class="w-full h-14 px-2.5 flex items-center justify-between bg-blue-600 text-white"
  >
    <div class="flex items-center gap-2.5">
      <RouterLink :to="{ name: 'home' }">Главная</RouterLink>
      <RouterLink :to="{ name: 'customer_table' }">Клиенты</RouterLink>
    </div>
    <div class="flex items-center gap-2.5">
      <span class="cursor-pointer" @click="signOutHandler">Выход</span>
    </div>
  </div>
</template>
