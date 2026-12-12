import { http, qs } from './client';

export const expensesApi = {
  list: (filters) => http.get('/expenses' + qs(filters)),
  save: (e) => (e.id ? http.put('/expenses/' + e.id, e) : http.post('/expenses', e)),
  remove: (id) => http.del('/expenses/' + id),
};
