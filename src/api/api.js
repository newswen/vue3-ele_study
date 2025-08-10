import http from './http'

/**
 * 封装 GET 请求
 * @param {string} url - 请求地址
 * @param {object} params - 请求参数
 * @returns {Promise}
 */
export function get(url, params = {}) {
    return http({
        method: 'get',
        url,
        params
    })
}

/**
 * 封装 POST 请求
 * @param {string} url - 请求地址
 * @param {object} data - 请求数据
 * @returns {Promise}
 */
export function post(url, data = {}) {
    return http({
        method: 'post',
        url,
        data, // 使用 data 而不是 params
        headers: {
            'Content-Type': 'application/json'
        }
    })
}

/**
 * 封装 PUT 请求
 * @param {string} url - 请求地址
 * @param {object} data - 请求数据
 * @returns {Promise}
 */
export function put(url, data = {}) {
    return http({
        method: 'put',
        url,
        data,
        headers: {
            'Content-Type': 'application/json'
        }
    })
}

/**
 * 封装 DELETE 请求
 * @param {string} url - 请求地址
 * @returns {Promise}
 */
export function del(url) {
    return http({
        method: 'delete',
        url
    })
}

// 默认导出所有方法
export default {
    get,
    post,
    put,
    del
}
