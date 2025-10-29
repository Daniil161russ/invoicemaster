import { createApp } from "vue";
import { router } from "@/app/routes";

import App from "@/app/entrypoint/App.vue";

import "@/app/styles/style.css";

const app = createApp(App);
app.use(router);

app.mount("#app");
