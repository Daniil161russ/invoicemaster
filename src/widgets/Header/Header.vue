<script setup lang="ts"></script>

<template>
  <div
    class="w-full h-14 px-2.5 flex items-center justify-between bg-blue-600 text-white"
  >
    <div class="flex items-center gap-2.5">
      <RouterLink :to="{ name: 'home' }">Home</RouterLink>
      <RouterLink :to="{ name: 'customers' }">Customers</RouterLink>
      <RouterLink :to="{ name: 'signUp' }">Sign Up</RouterLink>
      <RouterLink :to="{ name: 'signIn' }">Sign In</RouterLink>
    </div>
    <div class="flex items-center gap-2.5">
      <span>Выход</span>
    </div>
  </div>
</template>
