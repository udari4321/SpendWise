import { http } from './client';

export const categoriesApi = {
  list: () => http.get('/categories'),
  save: (c) => (c.id ? http.put('/categories/' + c.id, c) : http.post('/categories', c)),
  remove: (id) => http.del('/categories/' + id),
};
