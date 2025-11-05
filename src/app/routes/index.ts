import { createWebHistory, createRouter } from "vue-router";
import { loadLayoutMiddleware } from "@/app/routes/middleware";
import { AppLayoutsEnum } from "@/app/ui/layouts.types";

import { useAuth } from "@/shared/store/auth.store";

const requireAuth = (to: any, from: any, next: any) => {
  const { currentUser, isAuthReady } = useAuth();

  const waitForAuth = () => {
    if (isAuthReady.value) {
      currentUser.value ? next() : next("/sign-in");
    } else {
      setTimeout(waitForAuth, 50);
    }
  };

  waitForAuth();
};

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      name: "home",
      path: "/",
      component: () => import("@/pages/HomePage/HomePage.vue"),
      beforeEnter: requireAuth,
    },
    {
      name: "customers",
      path: "/customers",
      component: () => import("@/pages/CustomersPage/CustomersPage.vue"),
      beforeEnter: requireAuth,
      children: [
        {
          name: "customer_table",
          path: "",
          component: () =>
            import("@/pages/CustomersPage/CustomerTablePage.vue"),
        },
        {
          name: "customer_create",
          path: "create",
          component: () =>
            import("@/pages/CustomersPage/CustomerCreatePage.vue"),
        },
      ],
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
