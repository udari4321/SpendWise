import { http } from './client';

export const notificationsApi = {
  list: () => http.get('/notifications'),
  readAll: () => http.post('/notifications/read-all'),
};
