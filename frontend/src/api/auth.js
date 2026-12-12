import { http } from './client';

export const authApi = {
  me: () => http.get('/auth/me'),
  login: (email, password) => http.post('/auth/login', { email, password }),
  register: (form) => http.post('/auth/register', form),
  logout: () => http.post('/auth/logout'),
  forgot: (email) => http.post('/auth/forgot', { email }),
  reset: (token, password) => http.post('/auth/reset', { token, password }),
  updateProfile: (data) => http.put('/profile', data),
  changePassword: (data) => http.put('/profile/password', data),
};
