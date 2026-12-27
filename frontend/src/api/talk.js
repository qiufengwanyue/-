import request from '@/utils/request'

export const talkApi = {
  select: cid => request.get('/talk/select/' + cid),
  selectByUid: uid => request.get('/talk/selectByUid/' + uid),
  add: data => request.post('/talk/add', data)
}
