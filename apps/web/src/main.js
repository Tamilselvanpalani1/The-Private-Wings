import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./App.vue";
import "./style.css";

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    {
      path: "/home",
      redirect: "/",
    },
    {
      path: "/:pathMatch(.*)*",
      component: () => import("./views/PageView.vue"),
    },
  ],
});

createApp(App).use(router).mount("#app");
