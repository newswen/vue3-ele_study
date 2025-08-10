<script setup>
import {ref, computed} from "vue";
// 导入pinia中共享的状态
import {allCounterStore} from "@/stores"

const getImageSrc = (name) => {
  return new URL(`../assets/images/${name}.png`, import.meta.url).href;
}
const store = allCounterStore()
const toggleAside = () => {
  store.state.isAsideCollapse = !store.state.isAsideCollapse;
}

</script>

<template>
  <div class="header">
    <!-- 左侧页面菜单选项-->
    <div class="l-content">
      <!-- 菜单按钮-->
      <el-button class="menu-btn" size="small" @click="toggleAside()">
        <el-icon>
          <Menu/>
        </el-icon>
      </el-button>
      <!--面包屑-->
      <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/or' }">商品</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <!--右侧个人中心 头像等选项-->
    <div class="r-content">
      <el-dropdown>
        <!-- 头像显示-->
        <span class="el-dropdown-link">
          <img :src="getImageSrc('yw')" class="user-img">
        </span>
        <!-- 下拉菜单-->
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>个人中心</el-dropdown-item>
            <el-dropdown-item>退出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<style scoped>
.header {
  /*弹性布局*/
  display: flex;
  width: 100%;
  height: 100%;
  /**内容两边对齐中间平分*/
  justify-content: space-between;
  /**垂直平分*/
  align-items: center;
  background-color: #333;
}

.l-content {
  display: flex;
  align-items: center;
  justify-content: center;

  .menu-btn {
    margin-right: 10px;
  }
}

/** 对面包屑部分设置颜色、鼠标样式*/
:deep(.breadcrumb span) {
  color: #fff !important;
  cursor: pointer !important;
}

.r-content {
  .user-img {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    /** 去除图片的边框*/
    outline: none;
  }
}

</style>