import { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '@/api/auth';
import { setCsrf } from '@/api/client';

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    authApi.me().then((r) => { setCsrf(r.csrf); setUser(r.user); }).catch(() => setUser(null)).finally(() => setReady(true));
    // the session expired or the token was revoked: go back to the login page
    const onExpired = () => { setCsrf(''); setUser(null); };
    window.addEventListener('sw-unauthorized', onExpired);
    return () => window.removeEventListener('sw-unauthorized', onExpired);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = user?.dark_mode ? 'dark' : 'light';
  }, [user]);

  const accept = (r) => { setCsrf(r.csrf); setUser(r.user); };
  const login = async (email, password) => accept(await authApi.login(email, password));
  const register = async (form) => accept(await authApi.register(form));
  const logout = async () => { await authApi.logout().catch(() => {}); setCsrf(''); setUser(null); };

  return <AuthCtx.Provider value={{ user, setUser, ready, login, register, logout }}>{children}</AuthCtx.Provider>;
}
