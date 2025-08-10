<script setup>
import {ref, onMounted, onBeforeUnmount} from 'vue'
import {ElMessage} from "element-plus";
import {getAllSchedules, getOrderList} from '@/api/home/home.js'
import * as echarts from 'echarts'

const getImageSrc = (name) => {
  return new URL(`../assets/images/${name}.png`, import.meta.url).href;
}

const tableLable = {
  className: '课程',
  name: '姓名',
  time: '时间',
  place: '地点',
}

const tableData = ref([])
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:1104'

const fetchClassSchedule = async () => {
  try {
    const classS = {}
    // const res = await axios.post(`${API_URL}/api/schedules`, {
    //   classS
    // })
    // console.log(res)
    // if (res.data.code === 200) {
    //   tableData.value = res.data.data
    // }
    tableData.value = await getAllSchedules(classS)
  } catch (error) {
    console.error('获取课程表失败:', error)
    ElMessage.error('获取课程表失败，请稍后再试。')
  }
}

const orderList = ref([])
const fetchOrderList = async () => {
  const userId = {
    userId: 'yw'
  }
  orderList.value = await getOrderList(userId)
}
// 今日支付、今日收藏、今日未支付图标
const iconMap = {
  '今日支付订单': ['Check', '#67C23A'],
  '今日收藏订单': ['Star', '#409EFF'],
  '今日未支付订单': ['ShoppingBag', '#E6A23C'],
  '今月支付订单': ['Check', '#67C23A'],
  '今月收藏订单': ['Star', '#409EFF'],
  '今月未支付订单': ['ShoppingBag', '#E6A23C']
}

let chartInstance = null

const initLineChart = () => {
  const chartDom = document.querySelector('.line-table')
  if (!chartDom) return

  // 防止重复初始化
  if (chartInstance) {
    chartInstance.dispose()
  }

  chartInstance = echarts.init(chartDom)

  const option = {
    title: {
      text: '近七天订单趋势',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '订单数',
        type: 'line',
        data: [120, 132, 101, 134, 90, 230, 210],
        smooth: true
      }
    ]
  }

  chartInstance.setOption(option)
}

// resize 适配
const resizeChart = () => {
  chartInstance && chartInstance.resize()
}


onMounted(() => {
  fetchClassSchedule()
  fetchOrderList()
  initLineChart()
  window.addEventListener('resize', resizeChart)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeChart)
  if (chartInstance) {
    chartInstance.dispose()
  }
})

</script>

<template>
  <el-row :gutter="20" class="home">
    <!--左侧部分-->
    <el-col :span="8">
      <!--  shadow="hover"鼠标上去有阴影    -->
      <el-card class="user-card" shadow="hover">
        <div class="user-content">
          <img :src="getImageSrc('yw')" class="user-img">
          <div class="user-info">
            <p class="user-info-name">Admin</p>
            <p class="user-info-role">超级管理员</p>
          </div>
        </div>
        <div class="time-place">
          <p>上次登录时间：<span>2019-05-05 10:10:10</span></p>
          <p>上次登录地点：<span>宁波</span></p>
        </div>
      </el-card>
      <el-card class="table-card" shadow="hover">
        <el-table :data="tableData">
          <!--for循环遍历表格标签数据-->
          <!--<el-table-column v-for="(val,key) in tableLable" :prop="key" :label="val" :key="key"/>-->
          <!--普通使用-->
          <el-table-column label="课程" prop="className"/>
          <el-table-column label="姓名" prop="name"/>
          <el-table-column label="时间" prop="time"/>
          <el-table-column label="地点" prop="place"/>
        </el-table>
      </el-card>
    </el-col>
    <!--右侧部分-->
    <el-col :span="16">
      <div class="orders">
        <el-card
            :body-style="{ display: 'flex',padding: '0'}"
            v-for="(item, index) in orderList"
            :key="index"
            shadow="hover">
          <el-icon :style="{ background: iconMap[item.name]?.[1] || '#000'}">
            <component :is="iconMap[item.name]?.[0] || 'Check'"/>
          </el-icon>
          <div class="order-content">
            <p class="order-name">¥ {{ item.value }}</p>
            <p class="order-value">{{ item.name }}</p>
          </div>
        </el-card>
      </div>
      <el-card class="echarts-table">
        <div class="line-table"></div>
      </el-card>
    </el-col>
  </el-row>
</template>

<style scoped>
.home {
  height: 100%;
  overflow: hidden;
}

.user-content {
  display: flex;
  border-bottom: 1px solid #b2b1b1;
  padding-bottom: 10px;

  .user-info {
    margin-left: 35px;

    .user-info-name {
      font-size: 15px;
      line-height: 20px;
    }

    .user-info-role {
      font-size: 15px;
      line-height: 20px;
      color: #b2b1b1;
    }
  }
}

.user-img {
  width: 100px;
  height: 100px;
  border-radius: 50%;
}

.time-place {
  margin-top: 10px;
  font-size: 15px;

  p {
    color: #999;

    span {
      margin-left: 30px;
      color: #666;
    }
  }
}

.table-card {
  margin-top: 20px;
}

.orders {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;

  .el-card {
    width: 32%;
    height: 100px;
    margin-bottom: 10px;

    .el-icon {
      width: 80px;
      height: 100px;
      font-size: 60px;
    }
  }

  .order-content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    height: 100px; /* 控制上下空间 */
  }

  .order-name {
    font-size: 30px;
    line-height: 1;
  }

  .order-value {
    font-size: 15px;
    color: #999;
    margin-top: -10px; /* 正常往下间距 */
  }
}

.echarts-table {
  margin-top: 1px;
  .line-table {
    width: 100%;
    height: 266px;
  }
}
</style>