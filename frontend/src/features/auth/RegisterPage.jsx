import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useSubmit } from '@/hooks/useSubmit';
import { Field, Notice } from '@/components/common';
import AuthShell from './AuthShell';
import registerArt from '@/assets/register-illustration.svg';

export default function RegisterPage() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ full_name: '', email: '', password: '', confirm_password: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const { submit, errors, message, busy } = useSubmit(async () => { await register(f); nav('/dashboard'); });

  return (
    <AuthShell title="Create account" tagline="Create a smarter financial you." image={registerArt} imageAlt="A piggy bank saving coins">
      <form onSubmit={submit} noValidate>
        <Notice>{message}</Notice>
        <Field label="Full name" error={errors.full_name}><input value={f.full_name} onChange={set('full_name')} autoComplete="name" autoFocus /></Field>
        <Field label="Email address" error={errors.email}><input type="email" value={f.email} onChange={set('email')} autoComplete="email" /></Field>
        <Field label="Password" error={errors.password} hint="At least 8 characters with a letter and a number."><input type="password" value={f.password} onChange={set('password')} autoComplete="new-password" /></Field>
        <Field label="Confirm password" error={errors.confirm_password}><input type="password" value={f.confirm_password} onChange={set('confirm_password')} autoComplete="new-password" /></Field>
        <button className="btn primary block" disabled={busy}>{busy ? 'Creating…' : 'Sign up'}</button>
      </form>
      <p className="center">Already have an account? <Link to="/login">Log in</Link></p>
    </AuthShell>
  );
}
