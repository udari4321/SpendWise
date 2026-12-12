import { useState } from 'react';
import { authApi } from '@/api/auth';
import { useAuth } from '@/context/AuthContext';
import { useSubmit } from '@/hooks/useSubmit';
import { Field, Notice } from '@/components/common';

export default function DetailsForm() {
  const { user, setUser } = useAuth();
  const [f, setF] = useState({ full_name: user.full_name, email: user.email });
  const [ok, setOk] = useState('');
  const { submit, errors, message } = useSubmit(async () => {
    setOk('');
    const r = await authApi.updateProfile({ ...f, notifications_enabled: user.notifications_enabled, dark_mode: user.dark_mode });
    setUser(r.user); setOk('Saved.');
  });

  return (
    <section className="card">
      <h2>Your details</h2>
      <form onSubmit={submit} noValidate>
        <Notice>{message}</Notice><Notice type="success">{ok}</Notice>
        <Field label="Full name" error={errors.full_name}><input value={f.full_name} onChange={(e) => setF({ ...f, full_name: e.target.value })} /></Field>
        <Field label="Email address" error={errors.email}><input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></Field>
        <Field label="Currency"><input value="LKR – Sri Lankan rupee" disabled /></Field>
        <button className="btn primary">Save profile</button>
      </form>
    </section>
  );
}
