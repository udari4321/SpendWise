import { http } from './client';

export const budgetsApi = {
  get: () => http.get('/budgets'),
  save: (data) => http.put('/budgets', data),
  remove: (period) => http.del('/budgets/' + period),
};
