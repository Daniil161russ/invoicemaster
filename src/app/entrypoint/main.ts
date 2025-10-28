import { createApp } from "vue";
import { router } from "@/app/routes";
import "@/app/styles/style.css";
import App from "@/app/entrypoint/App.vue";

createApp(App).use(router).mount("#app");
