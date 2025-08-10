import { createRouter, createWebHashHistory } from "vue-router";
import Main from "@/views/Main.vue";
import Home from "@/views/Home.vue";
import CoupleGame from "../views/CoupleGame.vue";

// 制定路由规则
const routes = [
  {
    path: "/",
    name: "Main",
    component: Main,
    redirect: "/home",
    children: [
      {
        path: "home",
        name: "Home",
        component: Home,
      },
    ],
  },
  {
    path: "/couple",
    name: "Couple",
    component: CoupleGame,
  },
];

// 创建路由实例
const index = createRouter({
  history: createWebHashHistory(),
  routes,
});

// 导出路由实例 暴露出去
export default index;
