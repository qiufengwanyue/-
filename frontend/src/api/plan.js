import request from '@/utils/request'

export const planApi = {
  timetableSelectByUserUid: data => request.post('/TimeTable/selectByUserUid', data),
  timetableUpdate: data => request.post('/TimeTable/update', data),
  timetableUpdateByUidAndChangeName: data => request.post('/TimeTable/updateByUidAndChangeName', data),
  dayplanSelect: data => request.post('/dayplan/selectdayplan', data),
  dayplanUpdate: data => request.post('/dayplan/updatedayplan', data),
  weekplanSelect: data => request.post('/weekplan/selectweekplan', data),
  weekplanUpdate: data => request.post('/weekplan/updateweekplan', data)
}
