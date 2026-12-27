import request from '@/utils/request'

export const userApi = {
  login: data => request.post('/login', data),
  add: data => request.post('/user/add', data),
  search: data => request.post('/user/search', data),
  update: data => request.post('/user/update', data),
  up: data => request.post('/user/up', data),
  down: data => request.post('/user/down', data),
  putpower: () => request.post('/user/putpower')
}
