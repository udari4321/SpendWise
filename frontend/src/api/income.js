import { http } from './client';

export const incomeApi = {
  list: () => http.get('/income'),
  save: (i) => (i.id ? http.put('/income/' + i.id, i) : http.post('/income', i)),
  remove: (id) => http.del('/income/' + id),
};
