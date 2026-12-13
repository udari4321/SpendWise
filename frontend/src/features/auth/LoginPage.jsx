import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useSubmit } from '@/hooks/useSubmit';
import { Field, Notice } from '@/components/common';
import AuthShell from './AuthShell';
import loginArt from '@/assets/login-illustration.svg';

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ email: '', password: '' });
 const { submit, errors, message, busy } = useSubmit(async () => {
  const fields = {};
  if (!f.email.trim()) fields.email = 'Email is required.';
  if (!f.password) fields.password = 'Password is required.';
  if (Object.keys(fields).length) {
    throw Object.assign(new Error('Please fill in the required fields.'), { fields });
  }
  await login(f.email, f.password);
  nav('/dashboard');
});

  return (
    <AuthShell title="Log in" tagline="Welcome back! Log in to continue." image={loginArt} imageAlt="A secure wallet with a shield">
      <form onSubmit={submit} noValidate>
        <Notice>{message}</Notice>
        <Field label="Email address" error={errors.email}>
          <input type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoFocus />
        </Field>
        <Field label="Password"error={errors.password}>
          <input type="password" autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
        </Field>
        <div className="right"><Link to="/forgot" className="small">Forgot password?</Link></div>
        <button className="btn primary block" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
      </form>
      <p className="muted small center">Continue with Google is not enabled in this version.</p>
      <p className="center">New here? <Link to="/register">Create an account</Link></p>
    </AuthShell>
  );
}
