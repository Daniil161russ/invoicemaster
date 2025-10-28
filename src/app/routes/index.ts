import { createMemoryHistory, createRouter } from "vue-router";

import HomePage from "@/pages/HomePage/HomePage.vue";
import CustomersPage from "@/pages/CustomersPage/CustomersPage.vue";

const routes = [
  { path: "/", component: HomePage },
  { path: "/customers", component: CustomersPage },
];

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
});
