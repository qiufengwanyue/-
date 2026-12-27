import axios from 'axios'

export const API_BASE_URL = process.env.VUE_APP_API_BASE_URL || 'http://localhost:8080'

const request = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000
})

request.interceptors.request.use(config => {
  config.headers['Content-Type'] = 'application/json;charset=utf-8'
  return config
}, error => {
  console.error('request error:' + error)
  return Promise.reject(error)
})

request.interceptors.response.use(
  response => {
    let res = response.data
    if (typeof res === 'string') {
      res = res ? JSON.parse(res) : res
    }
    return res
  },
  error => {
    console.error('response error:' + error)
    return Promise.reject(error)
  }
)

export default request
