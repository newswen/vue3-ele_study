import axios from 'axios'
import {ElMessage} from 'element-plus'

// 从环境变量中获取 baseURL
const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

// 创建 axios 实例
const http = axios.create({
    baseURL,
    timeout: 5000
})

// 请求拦截器
http.interceptors.request.use(
    config => {
        // 可以添加 token 等统一处理
        return config
    },
    error => {
        return Promise.reject(error)
    }
)

// 响应拦截器
http.interceptors.response.use(
    response => {
        const {code, data, message} = response.data

        // 统一处理状态码
        if (code === 200) {
            return data
        } else {
            ElMessage.error(message || '请求失败')
            return Promise.reject(new Error(message || '请求失败'))
        }
    },
    error => {
        // 统一处理网络错误
        ElMessage.error('网络异常，请稍后重试')
        return Promise.reject(error)
    }
)

export default http
