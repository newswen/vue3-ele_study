<script setup>

import CommonAside from "@/components/CommonAside.vue";
import CommonHeader from "@/components/CommonHeader.vue";
</script>

<template>
  <div class="app-layout">
    <!-- Element 的布局容器 -->
    <el-container class="layout-container">
      <!-- 左侧菜单栏 使用子组件进行封装 -->
      <common-aside/>

      <el-container class="layout-main">
        <!-- 顶部导航栏 -->
        <el-header class="layout-header">
          <common-header/>
        </el-header>
        <!-- 页面主内容 -->
        <el-main class="layout-content">
          <router-view/>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>


<style scoped>
/*设置整体页面高度为整个页面*/
.app-layout, .layout-container {
  height: 100%;
}

.layout-header {
  background: #333;
}

</style>