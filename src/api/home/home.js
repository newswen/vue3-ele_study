import {get, post, put, del} from '../api.js'

export function getAllSchedules(data) {
    return post('/api/schedules', data)
}

//获取该用户订单数据
export function getOrderList(data) {
    return get('/api/orders', data)
}
