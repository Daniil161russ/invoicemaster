<script setup lang="ts">
import AppLayout from "@/app/ui/AppLayout.vue";
</script>

<template>
  <AppLayout>
    <RouterView v-slot="{ Component }">
      <component :is="Component" />
    </RouterView>
  </AppLayout>
</template>
