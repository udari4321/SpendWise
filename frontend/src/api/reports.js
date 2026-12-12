import { http, qs } from './client';

export const reportsApi = {
  dashboard: () => http.get('/dashboard'),
  analytics: (period) => http.get('/analytics' + qs({ period })),
  insights: () => http.get('/insights'),
  report: (from, to) => http.get('/reports' + qs({ from, to })),
};
