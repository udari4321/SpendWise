import { http, qs } from './client';

export const savingsApi = {
  goals: () => http.get('/savings/goals'),
  saveGoal: (g) => (g.id ? http.put('/savings/goals/' + g.id, g) : http.post('/savings/goals', g)),
  removeGoal: (id) => http.del('/savings/goals/' + id),
  contribute: (goalId, data) => http.post(`/savings/goals/${goalId}/contributions`, data),
  history: (goalId) => http.get('/savings/history' + qs({ goal_id: goalId })),
  removeContribution: (id) => http.del('/savings/contributions/' + id),
};
