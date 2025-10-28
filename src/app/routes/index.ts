import { createMemoryHistory, createRouter } from "vue-router";
import { loadLayoutMiddleware } from "@/app/routes/middleware";

export const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: "/",
      component: () => import("@/pages/HomePage/HomePage.vue"),
    },
    {
      path: "/customers",
      component: () => import("@/pages/CustomersPage/CustomersPage.vue"),
    },
  ],
});

router.beforeEach(loadLayoutMiddleware);
