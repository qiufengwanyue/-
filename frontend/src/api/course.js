import request from '@/utils/request'

export const courseApi = {
  select: () => request.get('/course/select'),
  selectByMo: keyword => request.get('/course/selectByMo/' + keyword),
  selectByMoCid: cid => request.get('/course/selectByMoCid/' + cid),
  selectByMoUid: uid => request.get('/course/selectByMoUid/' + uid),
  selectByMoSchool: keyword => request.get('/course/selectByMoSchool/' + keyword),
  selectByMoTeacher: keyword => request.get('/course/selectByMoTeacher/' + keyword),
  update: data => request.post('/course/update', data),
  delete: data => request.post('/course/delete', data),
  deleteCourse: data => request.post('/course/deletecourse', data),
  updateLikenum: data => request.post('/course/updateLikenum', data),
  updatePernum: data => request.post('/course/updatePernum', data),
  upreport: data => request.post('/course/upreport', data),
  putreport: () => request.post('/course/putreport')
}
