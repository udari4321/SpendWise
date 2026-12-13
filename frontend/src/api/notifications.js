import { http } from './client';

export const notificationsApi = {
  list: () => http.get('/notifications'),
  readAll: () => http.post('/notifications/read-all'),
  read: (id) => http.post('/notifications/' + id + '/read'),
};