<script setup>
import {ref, computed} from "vue";
// 导入pinia中共享的状态
import {allCounterStore} from "@/stores"
// 定义侧边栏数据来源
const list = ref([{
  path: '/home',
  name: 'home',
  lable: '首页',
  icon: 'house',
  url: 'Home'
}, {
  path: '/mall',
  name: 'mall',
  lable: '商品管理',
  icon: 'video-play',
  url: 'Mall'
}, {
  path: '/user',
  name: 'user',
  lable: '用户管理',
  icon: 'user',
  url: 'User'
}, {
  path: 'other',
  name: 'other',
  lable: '其他管理',
  icon: 'location',
  children: [{
    path: '/other/user',
    name: 'other-user',
    lable: '用户管理',
    icon: 'user',
    url: 'OtherUser'
  }, {
    path: '/other/role',
    name: 'other-role',
    lable: '角色管理',
    icon: 'user',
    url: 'OtherRole'
  }, {
    path: '/other/permission',
    name: 'other-permission',
    lable: '权限管理',
    icon: 'user',
  }]
}])

//过滤出没有子菜单的
const noChildren = computed(() => list.value.filter(item => !item.children));
//过滤出有子菜单的
const hasChildren = computed(() => list.value.filter(item => item.children));


const handleOpen = (key, keyPath) => {
  console.log(key, keyPath)
}
const handleClose = (key, keyPath) => {
  console.log(key, keyPath)
}
const store = allCounterStore()
// 动态计算侧边栏的宽度
const asideWidth = computed(() => {
  return store.state.isAsideCollapse ? '60px' : '160px'
})
</script>

<template>
  <el-aside class="tac" :width="asideWidth">
    <el-menu
        background-color="#545c64"
        class="el-menu"
        text-color="#fff"
        :collapse="store.state.isAsideCollapse"
        :collapse-transition="false"
        @open="handleOpen"
        @close="handleClose"
    >
      <h3>{{ store.state.isAsideCollapse ? '后台' : '通用后台管理系统' }}</h3>
      <!--这里使用无子菜单的集合数据noChildren进行填充-->
      <el-menu-item v-for="item in noChildren" :index="item.path" :key="item.path">
        <el-icon>
          <component class="icon" :is="item.icon"></component>
        </el-icon>
        <span>{{ item.lable }}</span>
      </el-menu-item>
      <!--这里使用有子菜单的集合数据hasChildren进行填充-->
      <el-sub-menu v-for="item in hasChildren" :index="item.path" :key="item.path">
        <template #title>
          <el-icon>
            <component class="icon" :is="item.icon"></component>
          </el-icon>
          <span>{{ item.lable }}</span>
        </template>
        <el-menu-item v-for="child in item.children" :index="child.path" :key="child.path">
          <el-icon>
            <component class="icon" :is="child.icon"></component>
          </el-icon>
          <span>{{ child.lable }}</span>
        </el-menu-item>
      </el-sub-menu>
    </el-menu>
  </el-aside>
</template>

<style scoped>

.tac {
  height: 100vh;
  text-align: center;
  background: #545c64;
}

.el-menu {
  border-right: none;
}

.el-menu h3 {
  font-size: 17px;
  line-height: 30px;
  text-align: center;
  color: #fff;
}

</style>
