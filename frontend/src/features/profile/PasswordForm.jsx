import { useState } from 'react';
import { authApi } from '@/api/auth';
import { setCsrf } from '@/api/client';
import { useSubmit } from '@/hooks/useSubmit';
import { Field, Notice } from '@/components/common';

export default function PasswordForm() {
  const [pw, setPw] = useState({ current_password: '', new_password: '' });
  const [ok, setOk] = useState('');
    const { submit, errors, message } = useSubmit(async () => {
    setOk('');
    const fields = {};
    if (!pw.current_password) fields.current_password = 'Current password is required.';
    if (!pw.new_password) fields.new_password = 'New password is required.';
    if (Object.keys(fields).length) {
      throw Object.assign(new Error('Please fill in the required fields.'), { fields });
    }
    const r = await authApi.changePassword(pw);
    
    setCsrf(r.csrf);   // other devices are signed out, this one gets a new token
    setOk('Password changed.');
    setPw({ current_password: '', new_password: '' });
  });

  return (
    <section className="card">
      <h2>Change password</h2>
      <form onSubmit={submit} noValidate>
        <Notice>{message}</Notice><Notice type="success">{ok}</Notice>
        <Field label="Current password" error={errors.current_password}>
          <input type="password" autoComplete="current-password" value={pw.current_password} onChange={(e) => setPw({ ...pw, current_password: e.target.value })} />
        </Field>
        <Field label="New password" error={errors.new_password} hint="At least 8 characters with a letter and a number.">
          <input type="password" autoComplete="new-password" value={pw.new_password} onChange={(e) => setPw({ ...pw, new_password: e.target.value })} />
        </Field>
        <button className="btn">Change password</button>
      </form>
    </section>
  );
}
