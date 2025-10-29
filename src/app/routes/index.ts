import { createMemoryHistory, createRouter } from "vue-router";
import { loadLayoutMiddleware } from "@/app/routes/middleware";
import { AppLayoutsEnum } from "@/app/ui/layouts.types";

export const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      name: "home",
      path: "/",
      component: () => import("@/pages/HomePage/HomePage.vue"),
    },
    {
      name: "customers",
      path: "/customers",
      component: () => import("@/pages/CustomersPage/CustomersPage.vue"),
    },
    {
      name: "signUp",
      path: "/sign-up",
      component: () => import("@/pages/RegisterPage/RegisterPage.vue"),
      meta: {
        layout: AppLayoutsEnum.login,
      },
    },
    {
      name: "signIn",
      path: "/sign-in",
      component: () => import("@/pages/LoginPage/LoginPage.vue"),
      meta: {
        layout: AppLayoutsEnum.login,
      },
    },
  ],
});

router.beforeEach(loadLayoutMiddleware);
