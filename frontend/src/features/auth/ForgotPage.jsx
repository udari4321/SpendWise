import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '@/api/auth';
import { useSubmit } from '@/hooks/useSubmit';
import { Field, Notice } from '@/components/common';
import AuthShell from './AuthShell';

export default function ForgotPage() {
  const [email, setEmail] = useState('');
  const [result, setResult] = useState(null);
  const { submit, errors, message, busy } = useSubmit(async () => setResult(await authApi.forgot(email)));

  return (
    <AuthShell title="Reset your password" tagline="We will help you get back in.">
      <form onSubmit={submit} noValidate>
        <Notice>{message}</Notice>
        <Notice type="success">{result?.message}</Notice>
        {result?.reset_link && <p className="small">Development mode (no email server): <Link to={result.reset_link}>open your reset link</Link></p>}
        <Field label="Email address" error={errors.email}><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoFocus /></Field>
        <button className="btn primary block" disabled={busy}>Create reset link</button>
      </form>
      <p className="center"><Link to="/login">Back to log in</Link></p>
    </AuthShell>
  );
}
