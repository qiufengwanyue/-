import request from '@/utils/request'

export const timeApi = {
  selectByCid: cid => request.get('/time/selectByCid/' + cid),
  selectByIid: iid => request.get('/time/selectByIid/' + iid)
}
