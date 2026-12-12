import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { authApi } from '@/api/auth';
import { useSubmit } from '@/hooks/useSubmit';
import { Field, Notice } from '@/components/common';
import AuthShell from './AuthShell';

export default function ResetPage() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const [f, setF] = useState({ password: '', confirm: '' });
  const { submit, errors, message, busy } = useSubmit(async () => {
    if (f.password !== f.confirm) throw Object.assign(new Error('Passwords do not match.'), { fields: { password: 'Passwords do not match.' } });
    await authApi.reset(params.get('token') || '', f.password);
    nav('/login');
  });

  return (
    <AuthShell title="Choose a new password" tagline="Pick something only you know.">
      <form onSubmit={submit} noValidate>
        <Notice>{message}</Notice>
        <Field label="New password" error={errors.password} hint="At least 8 characters with a letter and a number.">
          <input type="password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} autoFocus />
        </Field>
        <Field label="Confirm new password"><input type="password" value={f.confirm} onChange={(e) => setF({ ...f, confirm: e.target.value })} /></Field>
        <button className="btn primary block" disabled={busy}>Save new password</button>
      </form>
    </AuthShell>
  );
}
