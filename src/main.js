import {createApp} from "vue";
import App from "@/App.vue";
import index from "@/router/router.js";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import {createPinia} from 'pinia'

const app = createApp(App);
app.use(index);
app.use(ElementPlus);
app.use(createPinia())
app.mount("#app");
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
