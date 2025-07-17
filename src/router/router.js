import {createRouter, createWebHashHistory} from "vue-router";
import Index from "@/views/Index.vue";
import Main from "@/views/Main.vue";

// 制定路由规则
const routes = [
    {
        path: '/',
        name: 'Main',
        component: Main
    },
    {
        path: '/index',
        name: 'Index',
        component: Index,
    },
];

// 创建路由实例
const index = createRouter({
    history: createWebHashHistory(),
    routes,
});

// 导出路由实例 暴露出去
export default index;
